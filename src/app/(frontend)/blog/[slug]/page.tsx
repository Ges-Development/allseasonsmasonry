import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostBySlug, getPosts } from '@/lib/cms';
import { mediaAlt, mediaUrl } from '@/lib/media';
import { RichText } from '@/components/RichText';
import type { Media } from '@/payload-types';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.seo?.title || post.title,
    description: post.seo?.description || post.excerpt || undefined,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  const img = post.coverImage as Media | number | null | undefined;
  const url = mediaUrl(typeof img === 'object' ? img : null);

  return (
    <article className="py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <Link href="/blog" className="text-brand-brick text-sm font-semibold">
          ← Blog
        </Link>
        {post.category ? (
          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-brand-brick">{post.category}</p>
        ) : null}
        <h1 className="text-4xl font-bold text-brand-charcoal mt-2 mb-4">{post.title}</h1>
        {post.publishedAt ? (
          <p className="text-sm text-brand-charcoal-light mb-8">
            {new Date(post.publishedAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              timeZone: 'America/New_York',
            })}
          </p>
        ) : null}
        {url ? (
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-10 bg-brand-stone">
            <Image
              src={url}
              alt={mediaAlt(typeof img === 'object' ? img : null, post.title)}
              fill
              className="object-cover"
            />
          </div>
        ) : null}
        <RichText data={post.body} />
      </div>
    </article>
  );
}
