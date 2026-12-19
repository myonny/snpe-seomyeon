// 체디스 1기 기본 정보. 날짜·금액·문구를 바꿀 때는 이 파일만 고치면 됩니다.

export const EARLYBIRD_FORM_URL = 'https://forms.gle/nSVRVtSTAHzzF25s6';
export const INSTAGRAM_URL = 'https://www.instagram.com/chedis_academy/';

export const CAPACITY = 10;

// 날짜는 모두 한국 시간(KST) 기준
export const DATES = {
  earlybirdStart: '2027-01-18', // 얼리버드 등록 시작 (신청자 전용)
  openStart: '2027-01-25', // 일반 모집 시작 (정가)
  closeAfter: '2027-02-03', // 이 날까지 모집, 다음 날부터 마감
};

export const PRICE = {
  regular: 1690000,
  earlybird: 1390000,
  materials: 200000,
};

export const won = (n) => n.toLocaleString('ko-KR') + '원';
export const manwon = (n) => n / 10000 + '만 원';

export const COHORT_ROWS = [
  ['대상', '현직 운동강사 (SNPE, 필라테스, 요가, 바레, PT·웨이트)'],
  ['정원', '10명, 선착순'],
  ['일정', '2027년 2월 20일(토) 개강, 3월 13일까지 매주 주말 · 총 32시간'],
  ['수업 방식', '토·일 4시간씩 또는 하루 8시간 (1월 11일 확정 후 공지)'],
  ['장소', 'SNPE 부산서면센터 (부산 서면)'],
  ['얼리버드 등록', '2027년 1월 18일(월) ~ 1월 24일(일), 얼리버드 신청자만'],
  ['일반 모집', '2027년 1월 25일(월)부터, 정가'],
  ['모집 마감', '2027년 2월 3일(수) 또는 정원이 차면 마감'],
];

// 환불 규정 (초안: 게시 전 세무사·관할 교육청 확인 필요)
export const REFUND_ROWS = [
  ['개강 전, 자료 받기 전', '전액', '1,390,000원', '1,690,000원'],
  ['수업 10시간 40분이 지나기 전', '(수강료 − 자료비)의 2/3', '793,330원', '993,330원'],
  ['그 뒤 ~ 셋째 주 수업 시작 전', '(수강료 − 자료비)의 1/2', '595,000원', '745,000원'],
  ['셋째 주 수업 시작 뒤', '환불 없음', '0원', '0원'],
];

// 문의 연락처 (나중에 카카오톡 채널로 바꿀 예정)
export const CONTACT_PHONE = '010-4494-0602';
