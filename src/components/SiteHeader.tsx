import Image from 'next/image';
import Link from 'next/link';
import type { Media, SiteSetting } from '@/payload-types';
import { companyLogo, companyPhone } from '@/lib/brand';
import { formatPhoneDisplay, phoneHref } from '@/lib/format';
import { mediaUrl } from '@/lib/media';
import { MobileNav } from './MobileNav';

const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/for-contractors', label: 'For Contractors', accent: true },
];

export function SiteHeader({ settings }: { settings: SiteSetting | null }) {
  const name = settings?.businessName || 'All Seasons Masonry & Concrete';
  const tagline = settings?.tagline || '';
  const logo = typeof settings?.logo === 'object' ? (settings.logo as Media) : null;
  const logoUrl = mediaUrl(logo);

  return (
    <header className="relative bg-brand-charcoal shadow-md border-b-4 border-brand-brick sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-evenly border-[#e7e7e7] bg-[#060509]/50 px-4 py-3 sm:px-6 lg:px-8">
        <div className="contents">
          <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-0.5">
            <Link href="/" className="col-span-2 grid grid-cols-subgrid items-center gap-x-3">
              <Image
                src={logoUrl || companyLogo.src}
                alt=""
                width={logo?.width || companyLogo.width}
                height={logo?.height || companyLogo.height}
                priority
                className="h-16 w-auto shrink-0 rounded-lg sm:h-20"
              />
              <span className="min-w-0 text-sm font-bold leading-tight text-white sm:text-lg lg:text-xl">
                {name}
              </span>
            </Link>
            <a
              href={phoneHref(companyPhone)}
              className="col-start-2 whitespace-nowrap text-sm font-semibold text-white hover:text-brand-brick sm:text-base"
            >
              {formatPhoneDisplay(companyPhone)}
            </a>
            {tagline ? (
              <p className="col-start-2 mt-1 hidden text-sm text-gray-300 line-clamp-2 xl:block">{tagline}</p>
            ) : null}
          </div>
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Primary">
            {nav.map((item) =>
              item.accent ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="bg-brand-brick text-white px-4 py-2 rounded-lg hover:bg-brand-brick-dark font-semibold transition-colors shadow-md"
                >
                  {item.label}
                </Link>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-white hover:text-brand-brick font-medium transition-colors"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <MobileNav items={nav} />
        </div>
      </div>
    </header>
  );
}
