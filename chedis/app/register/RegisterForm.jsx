'use client';

import { useEffect, useRef, useState } from 'react';
import { EARLYBIRD_FORM_URL, PRICE, manwon, won } from '../../lib/info';

const FIELDS = ['SNPE', '필라테스', '요가', '바레', 'PT·웨이트', '기타'];
const WORKPLACES = ['센터 소속', '개인 스튜디오 운영', '프리랜서', '기타'];
const SDK_URL = 'https://js.tosspayments.com/v2/standard';

function loadSdk() {
  if (window.TossPayments) return Promise.resolve(window.TossPayments);
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SDK_URL;
    s.onload = () => resolve(window.TossPayments);
    s.onerror = () => reject(new Error('결제창을 불러오지 못했어요.'));
    document.head.appendChild(s);
  });
}

export default function RegisterForm() {
  const [offer, setOffer] = useState(null);
  const [params, setParams] = useState({});
  const [form, setForm] = useState({ name: '', phone: '', email: '', field: '', workplace: '', agreeRefund: false, agreePrivacy: false });
  const [widgetReady, setWidgetReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const widgets = useRef(null);

  // 1. 지금 등록할 수 있는지, 금액은 얼마인지 서버에 물어봅니다.
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const p = { code: sp.get('code') || '', date: sp.get('date') || '' };
    setParams(p);
    const q = new URLSearchParams(Object.entries(p).filter(([, v]) => v));
    fetch('/api/register/status?' + q)
      .then((r) => r.json())
      .then(setOffer)
      .catch(() => setOffer({ ok: false, message: '잠시 후 다시 시도해 주세요.' }));
  }, []);

  // 2. 등록할 수 있으면 결제 수단 선택 화면을 띄웁니다.
  useEffect(() => {
    if (!offer?.ok) return;
    let cancelled = false;
    (async () => {
      try {
        const TossPayments = await loadSdk();
        const tp = TossPayments(process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY);
        const w = tp.widgets({ customerKey: TossPayments.ANONYMOUS });
        await w.setAmount({ currency: 'KRW', value: offer.amount });
        await Promise.all([
          w.renderPaymentMethods({ selector: '#payment-method', variantKey: 'DEFAULT' }),
          w.renderAgreement({ selector: '#agreement', variantKey: 'AGREEMENT' }),
        ]);
        if (!cancelled) {
          widgets.current = w;
          setWidgetReady(true);
        }
      } catch (e) {
        if (!cancelled) setError(e.message || '결제창을 불러오지 못했어요.');
      }
    })();
    return () => { cancelled = true; };
  }, [offer]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (!widgets.current) return;
    setBusy(true);
    try {
      const res = await fetch('/api/register/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, ...params }),
      });
      const o = await res.json();
      if (!o.ok) throw new Error(o.message);
      await widgets.current.requestPayment({
        orderId: o.orderId,
        orderName: o.orderName,
        successUrl: window.location.origin + '/register/success',
        failUrl: window.location.origin + '/register/fail',
        customerName: o.customer.name,
        customerEmail: o.customer.email,
        customerMobilePhone: o.customer.phone,
      });
    } catch (err) {
      // 결제창을 닫은 경우도 여기로 옵니다.
      setError(err?.message || '결제가 진행되지 않았어요.');
      setBusy(false);
    }
  }

  if (!offer) return <p>불러오는 중…</p>;

  if (!offer.ok) {
    return (
      <div>
        <p className="lead">{offer.message}</p>
        {offer.phase === 'before' && (
          <a className="btn" href={EARLYBIRD_FORM_URL} target="_blank" rel="noopener noreferrer">얼리버드 신청하기</a>
        )}
        <p style={{ marginTop: 24 }}><a href="/">← 상세페이지로</a></p>
      </div>
    );
  }

  const testMode = (process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || '').startsWith('test_');

  return (
    <form onSubmit={submit} className="reg">
      {testMode && <p className="test-banner">테스트 모드: 실제로 돈이 빠져나가지 않습니다.</p>}

      <div className="price-box light-box">
        <p className="label">{offer.priceType === 'earlybird' ? '얼리버드 등록' : '1기 등록 (정가)'}</p>
        <p className="big">
          {offer.priceType === 'earlybird' && <span className="was">{manwon(PRICE.regular)}</span>}
          {won(offer.amount)}
        </p>
        <p className="small" style={{ margin: '6px 0 0' }}>부가세 포함 · 자료비 {manwon(PRICE.materials)} 포함</p>
        {offer.seatsLeft != null && <p className="small" style={{ margin: '6px 0 0' }}>남은 자리 <strong>{offer.seatsLeft}</strong> / 10</p>}
      </div>

      <h2>등록하는 분</h2>
      <label>이름<input required value={form.name} onChange={set('name')} autoComplete="name" /></label>
      <label>휴대폰 번호<input required inputMode="numeric" placeholder="01012345678" value={form.phone} onChange={set('phone')} autoComplete="tel" /></label>
      <label>이메일<input required type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
      <label>활동 분야
        <select required value={form.field} onChange={set('field')}>
          <option value="">고르기</option>
          {FIELDS.map((f) => <option key={f}>{f}</option>)}
        </select>
      </label>
      <label>근무 형태
        <select value={form.workplace} onChange={set('workplace')}>
          <option value="">고르기 (선택)</option>
          {WORKPLACES.map((f) => <option key={f}>{f}</option>)}
        </select>
      </label>

      <h2>결제 수단</h2>
      <div id="payment-method" />
      <div id="agreement" />

      <label className="check">
        <input type="checkbox" checked={form.agreeRefund} onChange={set('agreeRefund')} />
        <span><a href="/refund" target="_blank">환불 규정</a>을 읽었고 동의합니다. (자료비 20만 원은 자료를 받은 뒤 환불되지 않아요)</span>
      </label>
      <label className="check">
        <input type="checkbox" checked={form.agreePrivacy} onChange={set('agreePrivacy')} />
        <span><a href="/privacy" target="_blank">개인정보 수집·이용</a>에 동의합니다.</span>
      </label>

      {error && <p className="error">{error}</p>}

      <button className="btn" type="submit" disabled={!widgetReady || busy} style={{ width: '100%', marginTop: 12 }}>
        {busy ? '결제창 여는 중…' : `${won(offer.amount)} 결제하기`}
      </button>
    </form>
  );
}
