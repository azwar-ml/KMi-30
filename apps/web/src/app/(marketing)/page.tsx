import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, BarChart3, CirclePlay, Fingerprint, Layers3, Network, ScanLine } from 'lucide-react';
import { VideoBackground } from '@/components/public-site/video-background';
import { Showcase } from '@/components/public-site/showcase';

export const metadata={alternates:{canonical:'/'}};

const capabilities = [
  { icon: BarChart3, title: 'Market research', text: 'Explore PSX company listings, KMI-30 coverage and stored historical observations.', status: 'Available in the terminal' },
  { icon: ScanLine, title: 'Shariah screening', text: 'Understand the published criteria, the assessment result and the evidence still missing.', status: 'Available in the terminal' },
  { icon: BookOpen, title: 'Fundamentals & valuation', text: 'Explore how business performance and valuation assumptions can shape a research view.', status: 'Illustrative tools available' },
  { icon: Network, title: 'Neuro-symbolic intelligence', text: 'A research direction combining learned patterns, structured financial evidence and explicit rules.', status: 'Planned' },
  { icon: Layers3, title: 'Portfolio context', text: 'A preview of how holdings, benchmarks and risk could inform company-level research.', status: 'Planned' },
  { icon: Fingerprint, title: 'Evidence & provenance', text: 'Separate source-backed observations, stored records and clearly labeled demonstration data.', status: 'Product principle' },
];

export default function Homepage() {
 return <>
  <section className="site-hero">
    <VideoBackground src="/videos/psx-research-motion.mp4" poster="/images/psx-research.webp"/>
    <div className="site-width hero-content"><div className="hero-copy">
      <div className="hero-kicker"><span/>PAKISTAN EQUITY RESEARCH</div>
      <h1>Research Pakistan’s <em>equity markets.</em></h1>
      <p>Start with PSX company data, investigate Shariah screening results, and follow the evidence behind the numbers.</p>
      <div className="hero-actions">
        <Link className="site-button" href="/register">Get started <ArrowUpRight size={19}/></Link>
        <a className="site-button secondary" href="#platform"><CirclePlay size={19}/> Try the preview</a>
      </div>
    </div></div>
  </section>
  <div className="market-strip"><div className="site-width strip-row"><div className="strip-lead"><span/> MARKET COVERAGE</div>{['KSE-100','KMI-30','KSE-30','USD / PKR'].map(name => <div className="strip-item" key={name}><strong>{name}</strong><span>No verified live feed</span></div>)}</div></div>
  <section className="site-width home-section" id="platform">
    <header className="section-intro"><span className="section-label">THE PLATFORM</span><h2>Clarity at every step<br className="desktop-break"/> of your research.</h2><p>Start with the market, examine the underlying evidence, and understand the assumptions behind a financial view.</p></header>
    <Showcase/>
  </section>
  <section className="site-width home-section feature-section">
    <header className="section-intro"><span className="section-label">FINANCIAL INTELLIGENCE</span><h2>Built for deeper research.</h2></header>
    <div className="feature-grid">{capabilities.map(({icon:Icon,title,text,status}) => <article className="feature-card" key={title}><span className="feature-icon"><Icon size={22}/></span><h3>{title}</h3><p>{text}</p><span className="card-status">{status}</span></article>)}</div>
  </section>
  <section className="site-width home-section"><div className="site-callout"><div><span className="section-label">RESEARCH WITH CONTEXT</span><h2>See what’s available today.</h2><p>Try an illustrative walkthrough or create an account to explore the research terminal.</p></div><Link className="site-button" href="/product">Explore the platform <ArrowRight size={18}/></Link></div></section>
 </>;
}
