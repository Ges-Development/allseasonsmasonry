import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectBySlug, getProjects } from '@/lib/cms';
import { mediaAlt, mediaUrl } from '@/lib/media';
import { pageSocialMetadata } from '@/lib/seo';
import { CtaBand } from '@/components/CtaBand';
import type { Media } from '@/payload-types';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  const title = project.title;
  const description = project.description || undefined;
  const shareImage = project.images?.find((row) => typeof row.image === 'object')?.image;
  return {
    title,
    description,
    ...pageSocialMetadata({
      title,
      description,
      image: shareImage,
    }),
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  const related = typeof project.service === 'object' ? project.service : null;
  const gallery = (project.images || [])
    .map((row) => (typeof row.image === 'object' ? (row.image as Media) : null))
    .filter(Boolean) as Media[];
  const heroUrl = mediaUrl(gallery[0]);

  return (
    <article>
      <section className="bg-brand-charcoal py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link href="/projects" className="text-brand-brick text-sm font-semibold">
            ← All Projects
          </Link>
          <h1 className="text-4xl font-bold text-white mt-4">{project.title}</h1>
          <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-300">
            {project.location ? <span>{project.location}</span> : null}
            {related ? (
              <Link href={`/services/${related.slug}`} className="text-brand-brick font-semibold">
                {related.title}
              </Link>
            ) : null}
          </div>
          {project.description ? <p className="text-gray-300 mt-4 text-lg">{project.description}</p> : null}
        </div>
      </section>
      {heroUrl ? (
        <div className="relative w-full h-[280px] bg-brand-stone">
          <Image
            src={heroUrl}
            alt={mediaAlt(gallery[0], project.title)}
            fill
            sizes="(max-width: 768px) 100vw, 100vw"
            className="object-cover"
            priority
          />
        </div>
      ) : null}
      <div className="w-full bg-white">
        {gallery.length > 1 ? (
          <div className="max-w-3xl mx-auto px-4 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {gallery.slice(1).map((img) => {
                const url = mediaUrl(img);
                if (!url) return null;
                return (
                  <div key={img.id} className="relative h-56 rounded-xl overflow-hidden bg-brand-stone">
                    <Image src={url} alt={mediaAlt(img, project.title)} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" />
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="py-8" />
        )}
      </div>
      <CtaBand />
    </article>
  );
}
