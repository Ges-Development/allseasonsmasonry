import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getPosts } from '@/lib/cms';
import { mediaAlt, mediaUrl } from '@/lib/media';
import { PageHero } from '@/components/PageHero';
import type { Media } from '@/payload-types';

export const metadata: Metadata = { title: 'Blog' };

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <div>
      <PageHero title="Blog" subtitle="Tips, guides, and news from our crew." />
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => {
              const img = post.coverImage as Media | number | null | undefined;
              const url = mediaUrl(typeof img === 'object' ? img : null);
              const date = post.publishedAt
                ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    timeZone: 'America/New_York',
                  })
                : null;
              return (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="block bg-white rounded-xl shadow-sm border border-brand-stone overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-48 bg-brand-stone">
                    {url ? (
                      <Image
                        src={url}
                        alt={mediaAlt(typeof img === 'object' ? img : null, post.title)}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="p-6">
                    {date ? <p className="text-xs text-brand-charcoal-light mb-2">{date}</p> : null}
                    <h3 className="text-lg font-bold mb-2">{post.title}</h3>
                    {post.excerpt ? <p className="text-sm text-brand-charcoal-light">{post.excerpt}</p> : null}
                    <span className="inline-block mt-4 text-brand-brick font-semibold text-sm">Read more →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
