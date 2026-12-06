import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getProjects } from '@/lib/cms';
import { mediaAlt, mediaUrl } from '@/lib/media';

export const metadata: Metadata = { title: 'Projects' };

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-brand-charcoal mb-4">Recent Projects</h1>
        <p className="text-brand-charcoal-light mb-10 max-w-2xl">
          A selection of masonry and concrete work completed across Southeast Michigan.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const first = project.images?.[0]?.image;
            const img = typeof first === 'object' ? first : null;
            const url = mediaUrl(img);
            const related = typeof project.service === 'object' ? project.service : null;
            return (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="block rounded-xl border border-brand-stone overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48 bg-brand-stone">
                  {url ? (
                    <Image src={url} alt={mediaAlt(img, project.title)} fill className="object-cover" />
                  ) : null}
                </div>
                <div className="p-6">
                  <h2 className="text-lg font-bold mb-1">{project.title}</h2>
                  {project.location ? <p className="text-sm text-brand-charcoal-light">{project.location}</p> : null}
                  {related ? (
                    <span className="inline-block mt-3 text-xs font-semibold text-brand-brick uppercase tracking-wide">
                      {related.title}
                    </span>
                  ) : null}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
