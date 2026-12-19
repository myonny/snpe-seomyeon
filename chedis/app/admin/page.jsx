// 묘니쌤 전용: 등록자 명단과 결제 상태
import { isAdmin } from '../../lib/auth';
import { db, dbReady, TABLE } from '../../lib/db';
import { CAPACITY, won } from '../../lib/info';

export const dynamic = 'force-dynamic';
export const metadata = { title: '관리자 | 체디스', robots: { index: false } };

const STATUS = { paid: '결제 완료', pending: '결제 전', failed: '실패', canceled: '취소·환불' };
const kst = (t) => (t ? new Date(t).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '');

export default async function Admin({ searchParams }) {
  if (!isAdmin()) {
    return (
      <main className="admin"><div className="in" style={{ maxWidth: 360 }}>
        <h1>체디스 관리자</h1>
        <form method="post" action="/api/admin/login" className="reg">
          <label>비밀번호<input type="password" name="password" required autoFocus /></label>
          {searchParams.error && <p className="error">비밀번호가 틀렸어요.</p>}
          <button className="btn" type="submit" style={{ width: '100%' }}>들어가기</button>
        </form>
      </div></main>
    );
  }

  if (!dbReady()) {
    return <main className="admin"><div className="in"><h1>체디스 관리자</h1><p>Supabase 설정이 아직 안 되어 있어요. 설명서를 따라 키를 넣어 주세요.</p></div></main>;
  }

  const show = searchParams.all ? null : 'paid';
  let q = db().from(TABLE).select('*').order('created_at', { ascending: false });
  if (show) q = q.eq('status', show);
  const { data: rows = [], error } = await q;
  const { data: paid = [] } = await db().from(TABLE).select('amount, price_type').eq('status', 'paid');

  const total = paid.reduce((s, r) => s + r.amount, 0);
  const eb = paid.filter((r) => r.price_type === 'earlybird').length;

  return (
    <main className="admin"><div className="in">
      <h1>체디스 아카데미 1기 등록자</h1>
      <div className="stats">
        <div className="stat">결제 완료<b>{paid.length}명</b></div>
        <div className="stat">남은 자리<b>{Math.max(0, CAPACITY - paid.length)}자리</b></div>
        <div className="stat">얼리버드 / 정가<b>{eb} / {paid.length - eb}</b></div>
        <div className="stat">결제 합계<b style={{ fontSize: 20 }}>{won(total)}</b></div>
      </div>
      <div className="tools">
        <a className="btn-sm" href={show ? '/admin?all=1' : '/admin'}>{show ? '결제 전·실패까지 모두 보기' : '결제 완료만 보기'}</a>
        <a className="btn-sm" href="/api/admin/export">엑셀(CSV)로 받기</a>
        <form className="inline" method="post" action="/api/admin/logout"><button className="btn-sm">로그아웃</button></form>
      </div>
      {error && <p className="error">불러오기에 실패했어요.</p>}
      <div className="table-wrap">
        <table>
          <thead><tr><th>상태</th><th>이름</th><th>휴대폰</th><th>이메일</th><th>분야</th><th>근무 형태</th><th>가격</th><th>금액</th><th>결제 수단</th><th>결제 시각</th><th>메모</th><th></th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={12}>아직 없어요.</td></tr>}
            {rows.map((r) => (
              <tr key={r.id}>
                <td><span className={'badge ' + r.status}>{STATUS[r.status] || r.status}</span></td>
                <td>{r.name}</td><td>{r.phone}</td><td>{r.email}</td><td>{r.field}</td><td>{r.workplace}</td>
                <td>{r.price_type === 'earlybird' ? '얼리버드' : '정가'}</td><td>{won(r.amount)}</td>
                <td>{r.method}</td><td>{kst(r.paid_at || r.created_at)}</td><td className="small">{r.memo}</td>
                <td>
                  {(r.status === 'paid' || r.status === 'canceled') && (
                    <form className="inline" method="post" action="/api/admin/status">
                      <input type="hidden" name="id" value={r.id} />
                      <input type="hidden" name="status" value={r.status === 'paid' ? 'canceled' : 'paid'} />
                      <button className="btn-sm" style={{ whiteSpace: 'nowrap' }}>{r.status === 'paid' ? '환불 처리됨으로 표시' : '결제 완료로 되돌리기'}</button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small" style={{ marginTop: 16 }}>환불·취소는 토스페이먼츠 상점관리자에서 처리해 주세요. 처리한 뒤 여기서 '환불 처리됨으로 표시'를 누르면 자리가 다시 열려요.</p>
    </div></main>
  );
}
