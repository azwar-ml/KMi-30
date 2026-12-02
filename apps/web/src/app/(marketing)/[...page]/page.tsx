import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { publicContent, questions } from '@/components/public-site/content';
import { Pricing } from '@/components/public-site/pricing';
import { Contact } from '@/components/public-site/contact';
import { Showcase } from '@/components/public-site/showcase';

type Props = { params: { page: string[] }; searchParams: { type?: string } };
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(publicContent).map(page => ({ page: page.split('/') })); }
export function generateMetadata({params}: Props): Metadata {
 const slug=params.page.join('/'), page=publicContent[slug];
 if (!page) return {};
 return { title:page.title, description:page.intro, alternates:{canonical:'/'+slug}, ...(process.env.NEXT_PUBLIC_SITE_URL && {openGraph:{title:page.title,description:page.intro,url:'/'+slug,images:['/images/psx-research.webp']}}) };
}

export default function PublicPage({params,searchParams}:Props) {
 const slug=params.page.join('/'), page=publicContent[slug];
 if(!page) notFound();
 return <section className="site-width inner-page"><span className="section-label">{slug.replace(/\//g,' / ').replace(/-/g,' ').toUpperCase()}</span><h1 className="inner-title">{page.title}</h1><p className="inner-lead">{page.intro}</p>
  {slug==='pricing'&&<Pricing/>}{slug==='contact'&&<Contact initialType={searchParams.type}/>}
  {slug==='faq'&&questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
  {slug==='demo'&&<Showcase/>}
  {page.cards&&<div className="inner-grid mt-8">{page.cards.map(([title,text,href])=><article className="inner-card" key={title}><h2>{title}</h2><p>{text}</p>{href&&<Link href={href}>Explore {title.toLowerCase()} →</Link>}</article>)}</div>}
 </section>;
}
