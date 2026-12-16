import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CookieConsent } from '@/components/CookieConsent';
import { siteUrl } from '@/lib/brand';
import { getSiteSettings } from '@/lib/cms';
import { pageSocialMetadata } from '@/lib/seo';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = settings?.defaultSeo?.title || settings?.businessName || 'All Seasons Masonry';
  const description =
    settings?.defaultSeo?.description ||
    'All Seasons Masonry specializes in masonry and concrete work across Southeast Michigan. All major credit cards accepted. Financing available.';
  return {
    title: { default: title, template: `%s | ${settings?.businessName || 'All Seasons Masonry'}` },
    description,
    metadataBase: new URL(siteUrl),
    ...pageSocialMetadata({
      title,
      description,
      image: settings?.defaultSeo?.image,
    }),
  };
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  return (
    <html lang="en" className={`h-full antialiased ${geistSans.variable}`}>
      <body className={`${geistSans.className} min-h-full flex flex-col bg-brand-cream text-brand-charcoal`}>
        <SiteHeader settings={settings} />
        <main className="flex-1">{children}</main>
        <SiteFooter settings={settings} />
        <CookieConsent />
      </body>
    </html>
  );
}
