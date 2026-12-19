import DocPage from '../../DocPage';
import { confirmPayment } from '../../../lib/confirm';
import { won } from '../../../lib/info';

export const dynamic = 'force-dynamic';
export const metadata = { title: '등록 완료 | 체디스 아카데미' };

export default async function Success({ searchParams }) {
  let result;
  try {
    result = await confirmPayment({
      paymentKey: searchParams.paymentKey,
      orderId: searchParams.orderId,
      amount: searchParams.amount,
    });
  } catch (e) {
    console.error(e);
    result = { ok: false, message: '확인 중 문제가 생겼어요. 결제가 되었는지 확인 후 연락드릴게요.' };
  }

  if (!result.ok) {
    return (
      <DocPage title="등록이 완료되지 않았어요">
        <p className="lead">{result.message}</p>
        <p>궁금한 점은 인스타그램 <a href="https://www.instagram.com/chedis_academy/">@chedis_academy</a> 로 보내 주세요.</p>
        <p><a className="btn" href="/register">다시 시도하기</a></p>
      </DocPage>
    );
  }

  const r = result.row;
  return (
    <DocPage title="1기 등록이 완료되었어요">
      <p className="lead">{r.name}님, 체디스 아카데미 1기에 오신 것을 환영합니다.</p>
      <div className="done-box">
        <dl className="rows">
          <div className="row"><dt>개강</dt><dd>2027년 2월 20일(토)</dd></div>
          <div className="row"><dt>일정</dt><dd>3월 13일까지 매주 주말, 총 32시간 (수업 방식은 1월 11일 공지)</dd></div>
          <div className="row"><dt>장소</dt><dd>SNPE 부산서면센터 (부산 서면)</dd></div>
          <div className="row"><dt>결제 금액</dt><dd>{won(r.amount)} (부가세 포함)</dd></div>
          <div className="row"><dt>주문번호</dt><dd className="small">{r.order_id}</dd></div>
        </dl>
      </div>
      <p>준비물과 자세한 안내는 개강 전에 {r.phone.replace(/(\d{3})(\d{3,4})(\d{4})/, '$1-$2-$3')} 번호로 보내드릴게요.</p>
      <p className="small">환불이 필요하면 <a href="/refund">환불 규정</a>을 확인해 주세요.</p>
    </DocPage>
  );
}
