import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectBySlug, getProjects } from '@/lib/cms';
import { mediaAlt, mediaUrl } from '@/lib/media';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.description || undefined };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  const related = typeof project.service === 'object' ? project.service : null;

  return (
    <article className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/projects" className="text-brand-brick text-sm font-semibold">
          ← All Projects
        </Link>
        <h1 className="text-4xl font-bold text-brand-charcoal mt-4 mb-2">{project.title}</h1>
        {project.location ? <p className="text-brand-charcoal-light mb-6">{project.location}</p> : null}
        {related ? (
          <Link href={`/services/${related.slug}`} className="text-brand-brick font-semibold text-sm">
            {related.title}
          </Link>
        ) : null}
        {project.description ? <p className="mt-6 text-lg leading-relaxed">{project.description}</p> : null}
        <div className="mt-10 grid gap-6">
          {(project.images || []).map((row, i) => {
            const img = typeof row.image === 'object' ? row.image : null;
            const url = mediaUrl(img);
            if (!url) return null;
            return (
              <div key={row.id || i} className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-brand-stone">
                <Image src={url} alt={mediaAlt(img, project.title)} fill className="object-cover" />
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
