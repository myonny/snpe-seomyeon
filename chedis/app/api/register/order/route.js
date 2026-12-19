// 결제창을 열기 직전에 등록 정보를 "결제 전" 상태로 저장하고 주문번호를 만듭니다.
import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { db, dbReady, TABLE } from '../../../../lib/db';
import { getOffer, canHoldSeat, COHORT, ORDER_NAME } from '../../../../lib/register';

export const dynamic = 'force-dynamic';

const bad = (message, status = 400) => NextResponse.json({ ok: false, message }, { status });

export async function POST(req) {
  if (!dbReady()) return bad('결제 화면은 준비 중입니다.', 503);

  let b;
  try { b = await req.json(); } catch { return bad('잘못된 요청입니다.'); }

  const name = String(b.name || '').trim().slice(0, 40);
  const phone = String(b.phone || '').replace(/\D/g, '');
  const email = String(b.email || '').trim().slice(0, 120);
  const field = String(b.field || '').trim().slice(0, 40);
  const workplace = String(b.workplace || '').trim().slice(0, 40);

  if (!name) return bad('이름을 적어 주세요.');
  if (!/^01\d{8,9}$/.test(phone)) return bad('휴대폰 번호를 확인해 주세요.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad('이메일을 확인해 주세요.');
  if (!field) return bad('활동 분야를 골라 주세요.');
  if (!b.agreeRefund || !b.agreePrivacy) return bad('환불 규정과 개인정보 수집에 동의해 주세요.');

  try {
    const offer = await getOffer({ code: b.code, date: b.date });
    if (!offer.ok) return bad(offer.message, 409);

    // 같은 번호로 이미 등록(결제 완료)했는지
    const { data: dup } = await db()
      .from(TABLE).select('id').eq('cohort', COHORT).eq('phone', phone).eq('status', 'paid').limit(1);
    if (dup && dup.length) return bad('이 번호로 이미 등록이 완료되어 있어요. 문의는 인스타그램 @chedis_academy 로 주세요.', 409);

    if (!(await canHoldSeat())) {
      return bad('지금 남은 자리가 모두 결제 진행 중이에요. 15분 뒤에 다시 확인해 주세요.', 409);
    }

    const orderId = 'CHEDIS1-' + Date.now().toString(36).toUpperCase() + '-' + crypto.randomBytes(4).toString('hex').toUpperCase();
    const { error } = await db().from(TABLE).insert({
      order_id: orderId,
      cohort: COHORT,
      name, phone, email, field, workplace,
      price_type: offer.priceType,
      amount: offer.amount,
      status: 'pending',
    });
    if (error) throw error;

    return NextResponse.json({
      ok: true,
      orderId,
      amount: offer.amount,
      orderName: ORDER_NAME[offer.priceType],
      customer: { name, phone, email },
    });
  } catch (e) {
    console.error(e);
    return bad('잠시 후 다시 시도해 주세요.', 500);
  }
}
