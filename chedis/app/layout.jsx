import './globals.css';

export const metadata = {
  title: '체디스 아카데미 1기 | 체형을 디자인하다',
  description: '회원의 체형을 실제로 바꾸는 강사가 되는 4주. 현직 운동강사를 위한 체디스 아카데미 1기.',
  openGraph: {
    title: '체디스 아카데미 1기',
    description: '회원의 체형을 실제로 바꾸는 강사가 되는 4주',
    locale: 'ko_KR',
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#213D30',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
