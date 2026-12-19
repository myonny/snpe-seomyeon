import DocPage from '../DocPage';
import { REFUND_ROWS } from '../../lib/info';

export const metadata = { title: '환불 규정 | 체디스 아카데미' };

export default function Refund() {
  return (
    <DocPage title="환불 규정">
      <p className="small"><span className="todo">[게시 전 세무사·관할 교육청 확인 필요]</span></p>
      <p>평생교육법 시행령의 학습비 반환기준과 같은 구조를 따릅니다. 총 32시간 기준으로 1/3은 10시간 40분, 1/2은 16시간입니다.</p>

      <h2>자료비</h2>
      <ul>
        <li>수강료에는 자료비 20만 원이 포함되어 있습니다. 제본된 교재 없이 자료로 드립니다.</li>
        <li>자료는 개강일에 드리며, 받은 뒤에는 자료비를 환불하지 않습니다. 받은 자료는 수강생이 그대로 가집니다.</li>
        <li>자료 목록: <span className="todo">[자료 완성 후 기재]</span></li>
      </ul>

      <h2>시점별 환불 금액</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>환불을 요청한 시점</th><th>환불 기준</th><th>얼리버드 139만 원</th><th>정가 169만 원</th></tr>
          </thead>
          <tbody>
            {REFUND_ROWS.map((r) => (
              <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>기타</h2>
      <ul>
        <li>환불은 요청한 날을 기준으로, 출석 여부와 관계없이 그날까지 진행된 수업 시간으로 계산합니다.</li>
        <li>요청일부터 5일 이내에 결제한 수단으로 환불합니다.</li>
        <li>환불 요청 방법: <span className="todo">[요청 방법]</span></li>
        <li>체디스의 사정으로 수업을 할 수 없게 되면 남은 수업 시간에 해당하는 금액을 전액 환불합니다.</li>
        <li>최소 개강 인원, 양도 및 다음 기수 이월: <span className="todo">[확정 후 기재]</span></li>
      </ul>
    </DocPage>
  );
}
