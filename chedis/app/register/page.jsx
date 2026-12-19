import DocPage from '../DocPage';

export const metadata = { title: '1기 등록 | 체디스 아카데미' };

export default function Register() {
  return (
    <DocPage title="1기 등록">
      <p>결제 화면은 준비 중입니다. 결제대행사 연결 후 이곳에서 등록과 결제를 할 수 있어요.</p>
      <p className="small">수강료에는 부가세와 자료비 20만 원이 포함되어 있습니다. <a href="/refund">환불 규정 보기</a></p>
    </DocPage>
  );
}
