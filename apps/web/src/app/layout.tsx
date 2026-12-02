import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { QueryProvider } from '@/lib/query-provider';
import { AuthProvider } from '@/context/AuthContext';

export const metadata: Metadata = {
  title: {default:'NS-AFIA | Pakistan Equity Research',template:'%s | NS-AFIA'},
  description:'Financial research and investment decision support for the Pakistan Stock Exchange.',
  ...(process.env.NEXT_PUBLIC_SITE_URL && {metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL)}),
  ...(process.env.NEXT_PUBLIC_SITE_URL && {openGraph:{images:['/images/psx-research.webp']}}),
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
      suppressHydrationWarning
    >
      <body className="bg-gradient-bloomberg text-slate-100">
        <QueryProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
