import { INSTAGRAM_URL } from '../lib/info';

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
          <p>상호 <T>상호명</T> · 대표 <T>대표자명</T></p>
          <p>사업자등록번호 <T>000-00-00000</T> · 통신판매업 신고 <T>신고번호</T></p>
          <p>주소 <T>사업장 주소</T> · 문의 <T>연락처</T></p>
        </div>
      </footer>
    </>
  );
}
