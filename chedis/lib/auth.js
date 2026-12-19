// 관리자 로그인: 비밀번호가 맞으면 쿠키를 심습니다. 쿠키에는 비밀번호 대신 그 지문(해시)을 넣습니다.
import { cookies } from 'next/headers';
import crypto from 'crypto';

const COOKIE = 'chedis_admin';
const token = () => crypto.createHash('sha256').update('chedis:' + (process.env.ADMIN_PASSWORD || '')).digest('hex');

export function passwordOk(pw) {
  const real = process.env.ADMIN_PASSWORD || '';
  if (!real || !pw) return false;
  const a = Buffer.from(String(pw)), b = Buffer.from(real);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function setAdminCookie() {
  cookies().set(COOKIE, token(), {
    httpOnly: true, sameSite: 'lax', path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 12,
  });
}

export function clearAdminCookie() {
  cookies().set(COOKIE, '', { path: '/', maxAge: 0 });
}

export function isAdmin() {
  return !!process.env.ADMIN_PASSWORD && cookies().get(COOKIE)?.value === token();
}
