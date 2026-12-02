import Link from 'next/link';

export function Brand() {
  return <Link className="brand-lockup" href="/" aria-label="NS-AFIA home">
    <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 36 36" fill="none"><path d="M7 25V11l11 14V11l11 14V11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M8 26 28 10" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.4"/></svg></span>
    <span>NS<span className="brand-dash">–</span>AFIA</span>
  </Link>;
}
