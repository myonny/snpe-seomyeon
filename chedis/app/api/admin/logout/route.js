import { NextResponse } from 'next/server';
import { clearAdminCookie } from '../../../../lib/auth';

export async function POST(req) {
  clearAdminCookie();
  return NextResponse.redirect(new URL('/admin', req.url), 303);
}
