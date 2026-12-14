import Link from 'next/link';
import type { SiteSetting } from '@/payload-types';

const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader({ settings }: { settings: SiteSetting | null }) {
  const name = settings?.businessName || 'All Seasons Masonry & Concrete';
  const tagline = settings?.tagline || '';

  return (
    <header className="bg-brand-charcoal shadow-md border-b-4 border-brand-brick sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center gap-4">
          <Link href="/" className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-white truncate">{name}</h1>
            {tagline ? (
              <p className="text-sm text-gray-300 mt-1 hidden sm:block line-clamp-2">{tagline}</p>
            ) : null}
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-white hover:text-brand-brick font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/for-contractors"
              className="bg-brand-brick text-white px-4 py-2 rounded-lg hover:bg-brand-brick-dark font-semibold transition-colors shadow-md"
            >
              For Contractors
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
