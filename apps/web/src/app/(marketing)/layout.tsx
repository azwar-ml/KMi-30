import { SiteFooter, SiteHeader } from '@/components/public-site/chrome';
import '@/styles/public-site.css';

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return <div className="public-site"><a href="#main-content" className="skip-main">Skip to content</a><SiteHeader/><main id="main-content">{children}</main><SiteFooter/></div>;
}
