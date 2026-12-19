// 등록 가능 여부와 금액을 서버에서 정합니다. 금액은 절대 화면(브라우저)에서 받은 값을 믿지 않습니다.
import { db, dbReady, TABLE } from './db';
import { getPhase } from './phase';
import { CAPACITY, PRICE } from './info';

export const COHORT = 1;
const HOLD_MINUTES = 15; // 결제창을 연 사람의 자리를 잠깐 잡아두는 시간

// 미리보기용 날짜(?date=)는 ALLOW_DATE_PREVIEW=1 일 때만 서버에서 받아들입니다.
export function previewDate(date) {
  return process.env.ALLOW_DATE_PREVIEW === '1' ? date : undefined;
}

export function earlybirdCodeOk(code) {
  const real = (process.env.EARLYBIRD_CODE || '').trim();
  return !!real && !!code && code.trim() === real;
}

// 결제 완료된 인원
export async function paidCount() {
  if (!dbReady()) return null;
  const { count, error } = await db()
    .from(TABLE)
    .select('id', { count: 'exact', head: true })
    .eq('cohort', COHORT)
    .eq('status', 'paid');
  if (error) throw error;
  return count ?? 0;
}

// 결제 완료 + 최근 결제창을 연 사람
async function heldCount() {
  const since = new Date(Date.now() - HOLD_MINUTES * 60 * 1000).toISOString();
  const paid = await paidCount();
  const { count, error } = await db()
    .from(TABLE)
    .select('id', { count: 'exact', head: true })
    .eq('cohort', COHORT)
    .eq('status', 'pending')
    .gte('created_at', since);
  if (error) throw error;
  return paid + (count ?? 0);
}

export async function seatsLeft() {
  const paid = await paidCount();
  return paid === null ? null : Math.max(0, CAPACITY - paid);
}

// 지금 이 사람이 등록할 수 있는지, 얼마인지
export async function getOffer({ code, date } = {}) {
  const left = await seatsLeft();
  const full = left === 0;
  const phase = getPhase({ date: previewDate(date), full });
  const base = { phase, seatsLeft: left };

  if (phase === 'before')
    return { ...base, ok: false, message: '1기 등록은 2027년 1월 18일부터 열립니다. 지금은 얼리버드 신청을 받고 있어요.' };
  if (phase === 'closed')
    return { ...base, ok: false, message: '1기 모집이 마감되었습니다.' };
  if (phase === 'earlybird') {
    if (!earlybirdCodeOk(code))
      return { ...base, ok: false, message: '지금은 얼리버드 등록 기간이에요(1월 24일까지). 얼리버드 신청자에게 보낸 전용 링크로 들어와 주세요. 일반 등록은 1월 25일에 열립니다.' };
    return { ...base, ok: true, priceType: 'earlybird', amount: PRICE.earlybird };
  }
  return { ...base, ok: true, priceType: 'regular', amount: PRICE.regular };
}

export async function canHoldSeat() {
  return (await heldCount()) < CAPACITY;
}

export const ORDER_NAME = {
  earlybird: '체디스 아카데미 1기 (얼리버드)',
  regular: '체디스 아카데미 1기',
};
