import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getServiceBySlug, getServices } from '@/lib/cms';
import { mediaAlt, mediaUrl } from '@/lib/media';
import { pageSocialMetadata } from '@/lib/seo';
import { RichText } from '@/components/RichText';
import { CtaBand } from '@/components/CtaBand';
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
  const title = service.seo?.title || service.title;
  const description = service.seo?.description || service.summary || undefined;
  return {
    title,
    description,
    ...pageSocialMetadata({
      title,
      description,
      image: service.seo?.image,
      fallbackImage: service.heroImage,
    }),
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
      <section className="bg-brand-charcoal py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link href="/services" className="text-brand-brick text-sm font-semibold">
            ← All Services
          </Link>
          <h1 className="text-4xl font-bold text-white mt-4">{service.title}</h1>
          {service.summary ? <p className="text-gray-300 mt-4 text-lg">{service.summary}</p> : null}
        </div>
      </section>
      {url ? (
        <div className="relative w-full h-[230px] bg-brand-stone">
          <Image
            src={url}
            alt={mediaAlt(typeof img === 'object' ? img : null, service.title)}
            fill
            sizes="(max-width: 768px) 100vw, 100vw"
            className="object-cover"
            priority
          />
        </div>
      ) : null}
      <div className="w-full bg-white">
        <div className="max-w-3xl mx-auto px-4 py-12">
          <RichText data={service.body} />
        </div>
      </div>
      <CtaBand title={`Ready to Start Your ${service.title} Project?`} />
    </article>
  );
}
