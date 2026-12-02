import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
 const base = process.env.NEXT_PUBLIC_SITE_URL;
 return { rules:{ userAgent:'*', ...(base ? { allow:'/', disallow:['/admin','/dashboard','/terminal','/onboarding','/account','/settings','/login','/register','/verify-email','/forgot-password','/reset-password','/passwordless','/market-overview','/news','/shariah','/health','/support','/ai-committee','/oauth-complete'] } : { disallow:'/' }) }, ...(base&&{sitemap:new URL('/sitemap.xml',base).href}) };
}
