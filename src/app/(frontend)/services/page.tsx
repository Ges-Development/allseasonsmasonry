import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getServices } from '@/lib/cms';
import { mediaAlt, mediaUrl } from '@/lib/media';
import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import type { Media } from '@/payload-types';

export const metadata: Metadata = { title: 'Services' };

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <div>
      <PageHero
        title="Our Services"
        subtitle="Masonry and concrete work for residential and commercial properties."
      />
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const img = service.heroImage as Media | number | null | undefined;
              const url = mediaUrl(typeof img === 'object' ? img : null);
              return (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="block bg-white rounded-xl shadow-sm border border-brand-stone overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-48 bg-brand-stone">
                    {url ? (
                      <Image
                        src={url}
                        alt={mediaAlt(typeof img === 'object' ? img : null, service.title)}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-bold mb-2">{service.title}</h2>
                    {service.summary ? <p className="text-sm text-brand-charcoal-light">{service.summary}</p> : null}
                    <span className="inline-block mt-4 text-brand-brick font-semibold text-sm">Learn more →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      <CtaBand />
    </div>
  );
}
