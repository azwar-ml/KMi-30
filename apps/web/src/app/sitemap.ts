import type { MetadataRoute } from 'next';
import { publicContent } from '@/components/public-site/content';

export default function sitemap(): MetadataRoute.Sitemap {
 const base = process.env.NEXT_PUBLIC_SITE_URL;
 return base ? ['',...Object.keys(publicContent)].map(path=>({url:new URL('/'+path,base).href})) : [];
}
