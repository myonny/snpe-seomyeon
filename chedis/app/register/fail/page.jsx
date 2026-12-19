import DocPage from '../../DocPage';

export const metadata = { title: '결제 실패 | 체디스 아카데미' };

export default function Fail({ searchParams }) {
  const canceled = searchParams.code === 'PAY_PROCESS_CANCELED' || searchParams.code === 'USER_CANCEL';
  return (
    <DocPage title={canceled ? '결제를 취소했어요' : '결제가 완료되지 않았어요'}>
      <p className="lead">{canceled ? '결제 창을 닫아 결제가 진행되지 않았어요.' : searchParams.message || '잠시 후 다시 시도해 주세요.'}</p>
      <p>금액은 청구되지 않았습니다.</p>
      <p><a className="btn" href="/register">다시 시도하기</a></p>
    </DocPage>
  );
}
