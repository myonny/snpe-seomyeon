import Footer from './Footer';

export default function DocPage({ title, children }) {
  return (
    <>
      <main className="doc">
        <div className="in">
          <a className="back" href="/">← 체디스 아카데미 1기</a>
          <h1>{title}</h1>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
