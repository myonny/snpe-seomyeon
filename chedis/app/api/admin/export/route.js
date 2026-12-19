// 등록자 명단 엑셀(CSV) 내려받기
import { isAdmin } from '../../../../lib/auth';
import { db, TABLE } from '../../../../lib/db';

export const dynamic = 'force-dynamic';

const STATUS = { paid: '결제 완료', pending: '결제 전', failed: '실패', canceled: '취소·환불' };
const PRICE = { earlybird: '얼리버드', regular: '정가' };

export async function GET() {
  if (!isAdmin()) return new Response('로그인이 필요합니다.', { status: 401 });
  const { data, error } = await db().from(TABLE).select('*').order('created_at', { ascending: true });
  if (error) return new Response('불러오기 실패', { status: 500 });

  const head = ['신청 시각', '상태', '이름', '휴대폰', '이메일', '활동 분야', '근무 형태', '가격', '금액', '결제 수단', '결제 시각', '주문번호', '메모'];
  const esc = (v) => {
    let s = v == null ? '' : String(v);
    if (/^[=+\-@]/.test(s)) s = "'" + s; // 엑셀 수식 실행 막기
    return '"' + s.replace(/"/g, '""') + '"';
  };
  const kst = (t) => (t ? new Date(t).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' }) : '');
  const lines = [head.map(esc).join(',')].concat(
    data.map((r) => [kst(r.created_at), STATUS[r.status] || r.status, r.name, r.phone, r.email, r.field, r.workplace,
      PRICE[r.price_type] || r.price_type, r.amount, r.method, kst(r.paid_at), r.order_id, r.memo].map(esc).join(','))
  );
  return new Response('\uFEFF' + lines.join('\r\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="chedis-1-registrations.csv"`,
    },
  });
}
