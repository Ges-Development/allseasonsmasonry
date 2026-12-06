import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getServices } from '@/lib/cms';
import { mediaAlt, mediaUrl } from '@/lib/media';
import type { Media } from '@/payload-types';

export const metadata: Metadata = { title: 'Services' };

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-brand-charcoal mb-4">Our Services</h1>
        <p className="text-brand-charcoal-light mb-10 max-w-2xl">
          Masonry and concrete services for homes and businesses across Southeast Michigan.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const img = service.heroImage as Media | number | null | undefined;
            const url = mediaUrl(typeof img === 'object' ? img : null);
            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="block rounded-xl border border-brand-stone overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48 bg-brand-stone">
                  {url ? (
                    <Image
                      src={url}
                      alt={mediaAlt(typeof img === 'object' ? img : null, service.title)}
                      fill
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-2">{service.title}</h2>
                  {service.summary ? <p className="text-sm text-brand-charcoal-light">{service.summary}</p> : null}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
