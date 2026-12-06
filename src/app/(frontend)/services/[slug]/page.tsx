import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getServiceBySlug, getServices } from '@/lib/cms';
import { mediaAlt, mediaUrl } from '@/lib/media';
import { RichText } from '@/components/RichText';
import type { Media } from '@/payload-types';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.seo?.title || service.title,
    description: service.seo?.description || service.summary || undefined,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();
  const img = service.heroImage as Media | number | null | undefined;
  const url = mediaUrl(typeof img === 'object' ? img : null);

  return (
    <article>
      <section className="bg-brand-charcoal py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/services" className="text-brand-brick text-sm font-semibold">
            ← All Services
          </Link>
          <h1 className="text-4xl font-bold text-white mt-4">{service.title}</h1>
          {service.summary ? <p className="text-gray-300 mt-4 text-lg">{service.summary}</p> : null}
        </div>
      </section>
      {url ? (
        <div className="relative max-w-5xl mx-auto -mt-8 px-4 h-72 sm:h-96">
          <Image
            src={url}
            alt={mediaAlt(typeof img === 'object' ? img : null, service.title)}
            fill
            className="object-cover rounded-xl shadow-lg"
          />
        </div>
      ) : null}
      <div className="max-w-3xl mx-auto px-4 py-12">
        <RichText data={service.body} />
        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-block bg-brand-brick text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-brick-dark"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </article>
  );
}
