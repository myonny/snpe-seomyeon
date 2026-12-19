// 서버 전용 Supabase 연결. 브라우저 쪽 코드에서 import 하면 안 됩니다.
import { createClient } from '@supabase/supabase-js';

export const TABLE = 'chedis_registrations';

let client = null;

export function dbReady() {
  return !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function db() {
  if (!dbReady()) throw new Error('SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY 환경변수가 없습니다.');
  if (!client) {
    let url = process.env.SUPABASE_URL.trim();
    try { url = new URL(url).origin; } catch {}
    client = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY.trim(), {
      auth: { persistSession: false },
      // 남은 자리 같은 값이 옛날 값으로 남지 않도록 매번 새로 읽습니다.
      global: { fetch: (url, opts = {}) => fetch(url, { ...opts, cache: 'no-store' }) },
    });
  }
  return client;
}
