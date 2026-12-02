'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Brand } from './brand';
import { useAuth } from '@/context/AuthContext';

const navigation = [['Product','/product'], ['Solutions','/solutions'], ['Markets','/markets'], ['Technology','/technology'], ['Pricing','/pricing'], ['Resources','/resources']];
const groups = [
  ['Platform', ['Product','/product'], ['Features','/features'], ['Pricing','/pricing'], ['Demo','/demo']],
  ['Solutions', ['Investors','/solutions/investors'], ['Analysts','/solutions/analysts'], ['Institutions','/solutions/institutions'], ['Researchers','/solutions/researchers']],
  ['Company', ['About','/about'], ['Resources','/resources'], ['FAQ','/faq'], ['Contact','/contact']],
  ['Legal', ['Privacy','/privacy'], ['Terms','/terms'], ['Risk disclosure','/risk-disclosure']],
];

export function SiteHeader() {
  const path = usePathname();
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem('nsafia-site-theme');
    if (saved === 'light') { setLight(true); document.documentElement.dataset.siteTheme = saved; }
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById('site-menu-toggle')?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return <header className={'site-header' + (scrolled ? ' is-scrolled' : '')}>
    <div className="site-width site-nav">
      <Brand />
      <nav id="site-navigation" aria-label="Main navigation" className={open ? 'nav-links open' : 'nav-links'}>
        {navigation.map(([label, href]) => <Link aria-current={path === href ? 'page' : undefined} key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link href="/portfolio" onClick={() => setOpen(false)}>Portfolio</Link>
        <Link className="nav-mobile-signin" href="/login" onClick={() => setOpen(false)}>Sign in</Link>
      </nav>
      <div className="nav-actions">
        <button className="icon-action theme-action" aria-label={light ? 'Use dark theme' : 'Use light theme'} onClick={() => { const theme = light ? 'dark' : 'light'; localStorage.setItem('nsafia-site-theme',theme); document.documentElement.dataset.siteTheme=theme; setLight(!light); }}>{light ? <Moon size={17}/> : <Sun size={17}/>}</button>
        <Link className="sign-in-link" href="/login">Sign in</Link>
        <Link className="site-button nav-cta" href={isAuthenticated ? '/portfolio' : '/register'}>{isAuthenticated ? 'Workspace' : 'Get started'} <ArrowUpRight size={15}/></Link>
        <button id="site-menu-toggle" className="icon-action menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </div>
  </header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="site-width">
    <div className="footer-grid"><div><Brand/><p>Financial research for a clearer view of Pakistan’s equity markets.</p></div>
    {groups.map(([title, ...links]) => <div key={title as string}><h2>{title}</h2>{links.map(([label,href]) => <Link key={href} href={href}>{label}</Link>)}</div>)}</div>
    <div className="footer-end"><span>© NS-AFIA</span><span>Research and decision support. No trade execution.</span></div>
  </div></footer>;
}
