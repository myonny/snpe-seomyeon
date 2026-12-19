// 관리자: 등록 상태 바꾸기 (환불 처리 후 '취소·환불'로 표시하면 자리가 다시 열립니다)
import { NextResponse } from 'next/server';
import { isAdmin } from '../../../../lib/auth';
import { db, TABLE } from '../../../../lib/db';

const ALLOWED = ['paid', 'canceled'];

export async function POST(req) {
  if (!isAdmin()) return new Response('로그인이 필요합니다.', { status: 401 });
  const form = await req.formData();
  const id = String(form.get('id') || '');
  const status = String(form.get('status') || '');
  if (id && ALLOWED.includes(status)) {
    await db().from(TABLE).update({ status }).eq('id', id);
  }
  return NextResponse.redirect(new URL(req.headers.get('referer') || '/admin', req.url), 303);
}
