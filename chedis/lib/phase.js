import { DATES } from './info';

// 지금이 모집의 어느 단계인지 알려줍니다.
//  before    : 1월 18일 전  → "얼리버드 신청하기" (구글 폼)
//  earlybird : 1월 18~24일 → 얼리버드 신청자에게 보낸 전용 링크로만 등록
//  open      : 1월 25일 ~ 2월 3일 → 누구나 정가로 등록
//  closed    : 모집 마감 또는 정원 마감
// 미리보기: 주소 끝에 ?date=2027-01-20 처럼 붙이면 그 날짜 화면을 볼 수 있습니다.

function kstToday() {
  const now = new Date(Date.now() + 9 * 60 * 60 * 1000);
  return now.toISOString().slice(0, 10);
}

export function getPhase({ date, full = false } = {}) {
  const today = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : kstToday();
  if (full) return 'closed';
  if (today < DATES.earlybirdStart) return 'before';
  if (today < DATES.openStart) return 'earlybird';
  if (today <= DATES.closeAfter) return 'open';
  return 'closed';
}
