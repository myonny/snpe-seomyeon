import { NextResponse } from 'next/server';
import { dbReady } from '../../../../lib/db';
import { getOffer } from '../../../../lib/register';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const sp = new URL(req.url).searchParams;
  const ready = dbReady() && !!process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY && !!process.env.TOSS_SECRET_KEY;
  if (!ready) {
    return NextResponse.json({ ok: false, setup: false, message: '결제 화면은 준비 중입니다.' });
  }
  try {
    const offer = await getOffer({ code: sp.get('code'), date: sp.get('date') });
    return NextResponse.json({ ...offer, setup: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false, setup: true, message: '잠시 후 다시 시도해 주세요.' }, { status: 500 });
  }
}
