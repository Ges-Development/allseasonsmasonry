import Image from 'next/image';
import Link from 'next/link';
import type { Media, SiteSetting } from '@/payload-types';
import { companyLogo } from '@/lib/brand';
import { mediaAlt, mediaUrl } from '@/lib/media';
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex justify-between items-center gap-4">
          <Link href="/" className="min-w-0 flex items-center gap-3">
            <Image
              src={logoUrl || companyLogo.src}
              alt={logo ? mediaAlt(logo, name) : name}
              width={logo?.width || companyLogo.width}
              height={logo?.height || companyLogo.height}
              priority
              className="h-16 w-auto shrink-0 rounded-lg sm:h-20"
            />
            <span className="min-w-0 hidden lg:block">
              <span className="block text-xl font-bold text-white truncate">{name}</span>
              {tagline ? (
                <p className="text-sm text-gray-300 mt-1 hidden sm:block line-clamp-2">{tagline}</p>
              ) : null}
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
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
