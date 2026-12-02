'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { Activity, BarChart3, Cpu, Layers3 } from 'lucide-react';

const panels = [
  { label: 'Markets', title: 'Market overview', icon: Activity, points: 'M0 171 L25 161 L46 166 L69 145 L91 152 L113 130 L134 139 L154 111 L175 117 L196 94 L216 101 L236 79 L259 86 L280 66 L301 75 L323 49 L343 55 L365 35 L388 42 L414 19 L440 27', metric: 'Trading sessions', note: 'Explore company listings and stored historical observations where available.' },
  { label: 'Company research', title: 'Company research', icon: BarChart3, points: 'M0 161 L30 155 L65 157 L105 133 L140 140 L175 108 L212 113 L251 91 L285 95 L321 62 L360 63 L395 42 L440 33', metric: 'Illustrative reporting periods', note: 'Compare financial evidence and understand where it is incomplete before drawing conclusions.' },
  { label: 'Portfolio', title: 'Portfolio concept', icon: Layers3, points: 'M0 169 L32 153 L65 147 L104 152 L138 123 L174 130 L209 105 L243 113 L280 83 L316 82 L350 62 L392 71 L440 40', metric: 'Illustrative time series', note: 'Planned portfolio allocation, benchmark comparison and risk review. Accounting is not connected.' },
  { label: 'AI research', title: 'Research memo preview', icon: Cpu, points: 'M0 175 L40 167 L80 140 L120 151 L160 125 L200 110 L240 90 L280 107 L320 73 L360 50 L400 55 L440 25', metric: 'Illustrative evidence coverage', note: 'The terminal can display research memos. Integrated neural and symbolic reasoning is planned.' },
];

const evidence = [
  ['Research scope', 'Historical coverage depends on the security and the available trading sessions.', 'Verify the observation date and source before comparing securities.'],
  ['Financial evidence', 'Compare filings for the same reporting period and check the currency and units.', 'A missing filing leaves the comparison incomplete.'],
  ['Benchmark methodology', 'Compare portfolio and benchmark returns over matching periods.', 'This preview excludes cash flows, fees and actual holdings.'],
  ['Memo review', 'Check which statements can be traced to a filing or another source.', 'Treat unsupported claims as open questions for further research.'],
];

export function Showcase() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(0);
  const gradient = useId();
  const panel = panels[active];
  const details = ['Overview', 'What to check', 'Limitations'];
  return <div className="showcase">
    <div className="preview-tabs" aria-label="Choose a product preview">{panels.map(({label,icon:Icon}, index) =>
      <button type="button" aria-pressed={index === active} onClick={() => { setActive(index); setSelected(0); }} key={label}><Icon size={17}/>{label}</button>
    )}</div>
    <div className="preview-frame">
      <div className="preview-header"><div><span className="section-label">PRODUCT PREVIEW</span><h3>{panel.title}</h3></div><span className="preview-tag">Illustrative data</span></div>
      <div className="preview-chart"><span>{panel.metric}</span><svg viewBox="0 0 440 185" preserveAspectRatio="none" role="img" aria-label={panel.metric + ', an illustration and not live market data'}>
        <defs><linearGradient id={gradient} x2="0" y2="1"><stop stopColor="#52efac" stopOpacity=".28"/><stop offset="1" stopColor="#52efac" stopOpacity="0"/></linearGradient></defs>
        {[30,70,110,150,184].map(y=><path key={y} d={'M0 '+y+'H440'} stroke="#334843" strokeWidth=".6" strokeDasharray="4 4"/>)}
        <path d={panel.points + ' L440 185 L0 185 Z'} fill={`url(#${gradient})`}/><path d={panel.points} fill="none" stroke="#55eeb1" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
      </svg></div>
      <div className="preview-observations" role="group" aria-label="Research details">
        {details.map((detail, index) => <button key={detail} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>{detail}</button>)}
      </div>
      <div className="preview-evidence" aria-live="polite">
        <strong>{selected === 0 ? evidence[active][0] : details[selected]}</strong>
        <p>{selected === 0 ? panel.note : evidence[active][selected]}</p>
      </div>
      {panel.label === 'Portfolio' && <Link className="site-button secondary mt-4" href="/portfolio">Open your workspace</Link>}
    </div>
  </div>;
}
