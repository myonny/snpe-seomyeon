import Cta from './Cta';
import Footer from './Footer';
import { COHORT_ROWS, PRICE, manwon } from '../lib/info';
import { seatsLeft as getSeatsLeft } from '../lib/register';

// 남은 자리를 들어올 때마다 새로 확인합니다.
export const dynamic = 'force-dynamic';

// [대괄호] = 아직 확인되지 않은 내용. 묘니쌤 확인 후 채웁니다.
const T = ({ children }) => <span className="todo">[{children}]</span>;

const QUESTIONS = [
  '내 운동 방식이, 내 몸을 바꿨는가',
  '내 티칭 방식이, 회원의 몸을 바꿨는가',
  '내가 아는 것이, 정확한 정보인가',
];

const FAQ = [
  ['수업은 언제, 어떻게 진행되나요?', '2월 20일(토)부터 3월 13일까지 매주 주말, 총 32시간입니다. 토·일 4시간씩 할지 하루 8시간으로 할지는 얼리버드 신청 폼의 의견을 모아 1월 11일에 확정해 알려드립니다.'],
  ['수업 장소는 어디인가요?', 'SNPE 부산서면센터(부산 서면)입니다. [자세한 주소와 주차 안내]'],
  ['준비물이 있나요?', '따로 준비하실 것은 없습니다. 자세한 안내는 개강 전에 따로 보내드립니다.'],
  ['수료증이 나오나요?', '[수료증 발급 여부]'],
  ['얼리버드 가격은 어떻게 받나요?', '얼리버드 신청 폼을 남긴 분께 1월 18일에 전용 등록 링크를 보내드립니다. 1월 24일까지 그 링크로 등록하면 139만 원이 적용됩니다. 1월 25일부터는 정가 169만 원입니다.'],
  ['환불은 어떻게 되나요?', '개강 전, 자료를 받기 전에는 전액 환불됩니다. 그 뒤에는 진행된 수업 시간에 따라 환불 금액이 달라집니다. 아래 환불 규정에서 자세히 볼 수 있어요.'],
];

function Todoify({ text }) {
  // 문장 안의 [ ] 부분을 자리표시 모양으로 보여줍니다.
  const parts = text.split(/(\[[^\]]+\])/g);
  return parts.map((p, i) =>
    p.startsWith('[') ? <T key={i}>{p.slice(1, -1)}</T> : <span key={i}>{p}</span>
  );
}

export default async function Home() {
  let seatsLeft = null;
  try {
    seatsLeft = await getSeatsLeft();
  } catch (e) {
    console.error(e);
  }

  return (
    <main>
      {/* 1. 첫 화면 */}
      <section className="sec green hero">
        <div className="in">
          <p className="eyebrow">CHEDIS ACADEMY 1기</p>
          <h1>
            교육은 많이 들었는데,
            <br />
            몸은 그대로인가요?
          </h1>
          <p className="lead">회원의 체형을 실제로 바꾸는 강사가 되는 4주</p>
          <Cta seatsLeft={seatsLeft} />
        </div>
      </section>

      {/* 2. 세 가지 질문 */}
      <section className="sec light">
        <div className="in">
          <p className="eyebrow">THREE QUESTIONS</p>
          <h2>
            가르치기 전에,
            <br />
            스스로에게 묻는 세 가지
          </h2>
          <div className="cards">
            {QUESTIONS.map((q, i) => (
              <div className="card" key={q}>
                <span className="num">{i + 1}</span>
                <p>{q}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 문제 */}
      <section className="sec green">
        <div className="in">
          <p className="eyebrow">WHY</p>
          <h2>
            회원은 운동을 배우러
            <br />
            온 게 아니라,
            <br />
            달라진 몸을 보러 옵니다.
          </h2>
          <ul className="points">
            <li>강사는 수많은 교육을 듣지만, 그 교육이 자신과 회원의 몸을 실제로 바꾸지 못합니다.</li>
            <li>강사가 아는 지식의 대부분은 누군가에게 전해 들은 것이고, 맞는지 스스로 검증해 본 적이 없습니다.</li>
            <li>눈에 보이는 변화가 없으면, 재등록도 멈춥니다.</li>
          </ul>
        </div>
      </section>

      {/* 4. 체디스의 답 */}
      <section className="sec light">
        <div className="in">
          <p className="eyebrow">CHEDIS</p>
          <h2>그래서 만들었습니다.</h2>
          <p className="hl-block">체디스 = 체형을 디자인하다.</p>
          <div style={{ height: 28 }} />
          <p className="lead">
            묘니쌤 자신의 몸과 회원의 몸을 실제로 바꾼 방법,
            <br />
            원리로 검증된 지식만 전합니다.
          </p>
          <p className="lead">
            <strong>주말에 배워 수업에 바로 쓰는 교육.</strong>
          </p>
        </div>
      </section>

      {/* 5. 증거 */}
      <section className="sec green">
        <div className="in">
          <p className="eyebrow">PROOF</p>
          <h2>말보다 사진으로 보여드립니다.</h2>
          <div className="photos">
            <div className="photo">[묘니쌤 체형 변화 사진 · 전]</div>
            <div className="photo">[묘니쌤 체형 변화 사진 · 후]</div>
            <div className="photo">[회원 비포 · 동의 받은 사진]</div>
            <div className="photo">[회원 애프터 · 기간 표기]</div>
          </div>
          <p className="small muted" style={{ marginTop: 14 }}>
            모든 사진은 본인 동의를 받았으며, 촬영 기간을 사실대로 표기합니다.
          </p>
        </div>
      </section>

      {/* 6. 만든 사람 */}
      <section className="sec light">
        <div className="in">
          <p className="eyebrow">FOUNDER</p>
          <h2>체디스를 만든 사람, 묘니쌤</h2>
          <div className="photos" style={{ marginBottom: 24 }}>
            <div className="photo wide">[묘니쌤 사진]</div>
          </div>
          <div className="cards">
            <div className="card"><p>체형 디자이너 경력 8년</p></div>
            <div className="card"><p>부산 서면 1:1 체형교정 스튜디오 운영</p></div>
            <div className="card"><p>유튜브 · 온라인 클래스 &lsquo;묘니온클&rsquo; 운영</p></div>
          </div>
          <p className="hl-block">
            회원이 원하는 몸의 변화를 정확히 만들어 주는 강사,
            <br />
            제가 걸어온 방법 그대로 전하고 싶었습니다.
          </p>
        </div>
      </section>

      {/* 7. 4주 과정 */}
      <section className="sec green">
        <div className="in">
          <p className="eyebrow">CURRICULUM</p>
          <h2>4주 과정</h2>
          {[1, 2, 3, 4].map((w) => (
            <div className="week" key={w}>
              <p className="tag">{w}주차</p>
              <h3><T>{w}주차 주제 · 커리큘럼 확정 후 채움</T></h3>
            </div>
          ))}
        </div>
      </section>

      {/* 8. 1기 안내 */}
      <section className="sec light">
        <div className="in">
          <p className="eyebrow">1기 안내</p>
          <h2>체디스 아카데미 1기</h2>
          <dl className="rows">
            {COHORT_ROWS.map(([k, v]) => (
              <div className="row" key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 9. 수강료 */}
      <section className="sec green" id="price">
        <div className="in">
          <p className="eyebrow">PRICE</p>
          <h2>
            회원 2명이 한 번 더 등록하면,
            <br />
            수강료는 돌아옵니다.
          </h2>
          <div className="price-box">
            <p className="label">얼리버드 (1월 18일~24일 등록, 얼리버드 신청자)</p>
            <p className="big">
              <span className="was">{manwon(PRICE.regular)}</span>
              {manwon(PRICE.earlybird)}
            </p>
            <span className="hl" style={{ fontSize: 14 }}>30만 원 할인</span>
            <hr />
            <p className="label">정가 (1월 25일부터)</p>
            <p className="big" style={{ fontSize: 26 }}>{manwon(PRICE.regular)}</p>
            <hr />
            <p className="small" style={{ margin: 0 }}>
              두 금액 모두 부가세 포함, 자료비 {manwon(PRICE.materials)} 포함
            </p>
          </div>
          <p>
            이 교육은 강의 시간을 파는 것이 아니라, 회원의 재등록이 멈추는 문제를 해결하기 위한 것입니다.
          </p>
          <div className="calc">
            1:1 레슨 1회 7~8만 원 × 10회권 = 70~80만 원
            <br />
            회원 2명이 재등록하면 140~160만 원
            <br />
            <span className="muted">(1회 6만 원이라면 3명)</span>
          </div>
          <p className="small" style={{ marginTop: 18, color: 'var(--sky)' }}>
            센터 소속 강사라면, 재등록률이 오르면 담당 회원이 늘어납니다.
          </p>
        </div>
      </section>

      {/* 10. 자주 묻는 질문 */}
      <section className="sec light">
        <div className="in">
          <p className="eyebrow">FAQ</p>
          <h2>자주 묻는 질문</h2>
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>
                <Todoify text={a} />
                {q.startsWith('환불') && (
                  <>
                    {' '}
                    <a href="/refund">환불 규정 보기 →</a>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* 11. 마지막 등록 버튼 */}
      <section className="sec green" style={{ textAlign: 'center' }}>
        <div className="in">
          <h2>
            체형을 디자인하는 강사,
            <br />
            1기 10명과 시작합니다.
          </h2>
          <Cta showSeats seatsLeft={seatsLeft} />
        </div>
      </section>

      <Footer />

      {/* 휴대폰 아래 고정 버튼 */}
      <div className="sticky">
        <Cta compact showNote={false} seatsLeft={seatsLeft} />
      </div>
    </main>
  );
}
