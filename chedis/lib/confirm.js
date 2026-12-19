// 결제 승인: 결제대행사(토스페이먼츠)에서 돌아온 뒤 서버에서 최종 확인하고 승인합니다.
// 승인하기 전에는 돈이 빠져나가지 않습니다.
import { db, TABLE } from './db';
import { paidCount } from './register';
import { CAPACITY } from './info';

export async function confirmPayment({ paymentKey, orderId, amount }) {
  if (!paymentKey || !orderId || !amount) return { ok: false, message: '결제 정보가 올바르지 않아요.' };

  const { data: row, error } = await db().from(TABLE).select('*').eq('order_id', orderId).maybeSingle();
  if (error) throw error;
  if (!row) return { ok: false, message: '주문을 찾을 수 없어요.' };

  // 새로고침 등으로 다시 들어온 경우
  if (row.status === 'paid') {
    return row.payment_key === paymentKey ? { ok: true, row } : { ok: false, message: '이미 처리된 주문이에요.' };
  }

  // 금액이 서버에 저장한 금액과 다르면 승인하지 않습니다.
  if (Number(amount) !== row.amount) {
    await db().from(TABLE).update({ status: 'failed', memo: '금액 불일치' }).eq('id', row.id);
    return { ok: false, message: '결제 금액이 맞지 않아 결제를 진행하지 않았어요.' };
  }

  // 그 사이 정원이 찼으면 승인하지 않습니다. (돈은 빠져나가지 않아요)
  if ((await paidCount()) >= CAPACITY) {
    await db().from(TABLE).update({ status: 'failed', memo: '정원 마감' }).eq('id', row.id);
    return { ok: false, message: '결제 진행 중에 정원 10명이 모두 찼어요. 결제는 승인되지 않았고 금액은 청구되지 않습니다.' };
  }

  const secret = process.env.TOSS_SECRET_KEY || '';
  const base = process.env.TOSS_API_BASE || 'https://api.tosspayments.com'; // 시험용으로만 바꿉니다
  const res = await fetch(base + '/v1/payments/confirm', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(secret + ':').toString('base64'),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ paymentKey, orderId, amount: row.amount }),
    cache: 'no-store',
  });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    await db().from(TABLE).update({ status: 'failed', memo: `${data.code || res.status}: ${data.message || ''}`.slice(0, 300) }).eq('id', row.id);
    return { ok: false, message: data.message || '결제 승인에 실패했어요.' };
  }

  const update = {
    status: 'paid',
    payment_key: paymentKey,
    method: data.method || null,
    paid_at: data.approvedAt || new Date().toISOString(),
  };
  await db().from(TABLE).update(update).eq('id', row.id);
  return { ok: true, row: { ...row, ...update } };
}
