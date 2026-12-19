'use client';

import { useEffect, useState } from 'react';
import { getPhase } from '../lib/phase';
import { EARLYBIRD_FORM_URL, CAPACITY } from '../lib/info';

// 날짜에 따라 바뀌는 버튼. 서버가 아니라 방문자 화면에서 날짜를 계산합니다.
function usePhase(full) {
  const [phase, setPhase] = useState(null);
  useEffect(() => {
    const date = new URLSearchParams(window.location.search).get('date');
    setPhase(getPhase({ date, full }));
  }, [full]);
  return phase;
}

const CONTENT = {
  before: {
    label: '얼리버드 신청하기',
    href: EARLYBIRD_FORM_URL,
    external: true,
    note: '얼리버드 신청을 남기면 1월 18일에 139만 원 등록 안내를 보내드립니다.',
  },
  earlybird: {
    label: '얼리버드 등록 기간 (1/18~1/24)',
    href: null,
    note: '지금은 얼리버드 등록 기간입니다(1월 24일까지). 얼리버드 신청자에게 보낸 전용 링크에서 등록할 수 있어요. 일반 모집은 1월 25일에 열립니다.',
  },
  open: {
    label: '1기 등록하기',
    href: '/register',
    note: '정원 10명, 선착순으로 마감됩니다.',
  },
  closed: {
    label: '1기 모집 마감',
    href: null,
    note: '1기 모집이 마감되었습니다. 다음 기수 소식은 인스타그램 @chedis_academy 에서 알려드려요.',
  },
};

export default function Cta({ showNote = true, showSeats = false, compact = false, seatsLeft = null }) {
  const phase = usePhase(seatsLeft === 0);
  if (!phase) return <div className="cta-placeholder" aria-hidden="true" />;
  const c = CONTENT[phase];

  const button = c.href ? (
    <a
      className={'btn' + (compact ? ' btn-compact' : '')}
      href={c.href}
      {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {c.label}
    </a>
  ) : (
    <span className={'btn btn-disabled' + (compact ? ' btn-compact' : '')} aria-disabled="true">
      {c.label}
    </span>
  );

  return (
    <div className="cta">
      {button}
      {showSeats && phase !== 'before' && (
        <p className="seats">
          남은 자리 <strong>{seatsLeft ?? CAPACITY}</strong> / {CAPACITY}
        </p>
      )}
      {showNote && <p className="cta-note">{c.note}</p>}
    </div>
  );
}
