import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getPosts } from '@/lib/cms';
import { mediaAlt, mediaUrl } from '@/lib/media';
import type { Media } from '@/payload-types';

export const metadata: Metadata = { title: 'Blog' };

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-brand-charcoal mb-4">Blog</h1>
        <p className="text-brand-charcoal-light mb-10 max-w-2xl">
          Tips and insights on masonry and concrete work in Southeast Michigan.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => {
            const img = post.coverImage as Media | number | null | undefined;
            const url = mediaUrl(typeof img === 'object' ? img : null);
            return (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="block rounded-xl border border-brand-stone overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative h-52 bg-brand-stone">
                  {url ? (
                    <Image
                      src={url}
                      alt={mediaAlt(typeof img === 'object' ? img : null, post.title)}
                      fill
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="p-6">
                  {post.category ? (
                    <span className="text-xs font-semibold uppercase tracking-wide text-brand-brick">{post.category}</span>
                  ) : null}
                  <h2 className="text-xl font-bold mt-2 mb-2">{post.title}</h2>
                  {post.excerpt ? <p className="text-sm text-brand-charcoal-light">{post.excerpt}</p> : null}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
