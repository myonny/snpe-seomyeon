-- 체디스 아카데미 등록자 표
-- Supabase 대시보드 > SQL Editor 에 통째로 붙여넣고 Run 을 누르면 됩니다. (한 번만)

create table if not exists chedis_registrations (
  id            uuid primary key default gen_random_uuid(),
  order_id      text unique not null,          -- 주문번호 (결제대행사에 넘기는 번호)
  cohort        int  not null default 1,       -- 기수
  name          text not null,
  phone         text not null,                 -- 숫자만 (01012345678)
  email         text,
  field         text,                          -- 활동 분야 (필라테스, PT 등)
  workplace     text,                          -- 근무 형태 (센터 소속 / 개인 운영 등)
  price_type    text not null,                 -- earlybird / regular
  amount        int  not null,                 -- 결제 금액 (원)
  status        text not null default 'pending', -- pending(결제 전) / paid(결제 완료) / failed / canceled(환불·취소)
  payment_key   text,
  method        text,                          -- 카드, 계좌이체 등
  paid_at       timestamptz,
  memo          text,
  created_at    timestamptz not null default now()
);

create index if not exists chedis_reg_status_idx on chedis_registrations (cohort, status);

-- 바깥에서 직접 읽거나 쓰지 못하게 잠급니다. (사이트 서버만 service_role 키로 접근)
alter table chedis_registrations enable row level security;
