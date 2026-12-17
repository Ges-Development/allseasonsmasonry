import Image from 'next/image';
import Link from 'next/link';
import type { Media, SiteSetting } from '@/payload-types';
import { companyLogo } from '@/lib/brand';
import { serviceAreaNames } from '@/lib/cms';
import { mediaAlt, mediaUrl } from '@/lib/media';
import { formatAddress, formatPhoneDisplay, phoneHref } from '@/lib/format';

export function SiteFooter({ settings }: { settings: SiteSetting | null }) {
  const name = settings?.businessName || 'All Seasons Masonry & Concrete';
  const areas = serviceAreaNames(settings);
  const tel = phoneHref(settings?.phone);
  const address = formatAddress(settings?.address);
  const logo = typeof settings?.logo === 'object' ? (settings.logo as Media) : null;
  const logoUrl = mediaUrl(logo);

  return (
    <footer className="bg-brand-charcoal text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <Image
            src={logoUrl || companyLogo.src}
            alt={logo ? mediaAlt(logo, name) : name}
            width={logo?.width || companyLogo.width}
            height={logo?.height || companyLogo.height}
            className="mb-4 h-28 w-auto rounded-lg"
          />
          <h2 className="text-white font-bold text-lg mb-3">{name}</h2>
          {settings?.tagline ? <p className="text-sm mb-4">{settings.tagline}</p> : null}
          <ul className="text-sm space-y-1">
            {tel ? (
              <li>
                <a href={tel} className="hover:text-brand-brick transition-colors">
                  {formatPhoneDisplay(settings?.phone)}
                </a>
              </li>
            ) : null}
            {settings?.email ? (
              <li>
                <a href={`mailto:${settings.email}`} className="hover:text-brand-brick transition-colors">
                  {settings.email}
                </a>
              </li>
            ) : null}
            {address ? <li>{address}</li> : null}
          </ul>
        </div>
        <div>
          <h2 className="text-white font-bold text-lg mb-3">Quick Links</h2>
          <ul className="text-sm space-y-2">
            {[
              ['/services', 'Services'],
              ['/projects', 'Projects'],
              ['/blog', 'Blog'],
              ['/about', 'About'],
              ['/contact', 'Contact'],
              ['/for-contractors', 'For Contractors'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-brand-brick transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-white font-bold text-lg mb-3">Service Areas</h2>
          <p className="text-sm leading-relaxed">{areas.join(', ') || 'Southeast Michigan'}</p>
        </div>
      </div>
      <div className="border-t border-brand-charcoal-light">
        <p className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-gray-500">
          © {new Date().getFullYear()} {name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
