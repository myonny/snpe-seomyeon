import { INSTAGRAM_URL, CONTACT_PHONE } from '../lib/info';

const T = ({ children }) => <span className="todo">[{children}]</span>;

export default function Footer() {
  return (
    <>
      <div className="band">체형을 디자인하다.</div>
      <footer>
        <div className="in">
          <p className="logo" style={{ opacity: 1, marginBottom: 12 }}>CHEDIS ACADEMY</p>
          <nav>
            <a href="/terms">이용약관</a>
            <a href="/privacy">개인정보처리방침</a>
            <a href="/refund">환불 규정</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">인스타그램 @chedis_academy</a>
          </nav>
          <p>상호 체디스(CHEDIS) · 대표 이미연</p>
          <p>사업자등록번호 838-10-01382 · 통신판매업 신고 2026-부산진-0615</p>
          <p>주소 부산광역시 부산진구 가야대로 450, 103동 34층 1호 · 문의 <a href={`tel:${CONTACT_PHONE.replace(/-/g, '')}`}>{CONTACT_PHONE}</a></p>
        </div>
      </footer>
    </>
  );
}
