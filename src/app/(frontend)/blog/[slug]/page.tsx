import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostBySlug, getPosts } from '@/lib/cms';
import { mediaAlt, mediaUrl } from '@/lib/media';
import { pageSocialMetadata } from '@/lib/seo';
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
  const title = post.seo?.title || post.title;
  const description = post.seo?.description || post.excerpt || undefined;
  return {
    title,
    description,
    ...pageSocialMetadata({
      title,
      description,
      image: post.seo?.image,
      fallbackImage: post.coverImage,
    }),
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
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
    <article>
      <section className="bg-brand-charcoal py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link href="/blog" className="text-brand-brick text-sm font-semibold">
            ← Blog
          </Link>
          <h1 className="text-4xl font-bold text-white mt-4">{post.title}</h1>
          {date ? <p className="text-gray-400 mt-3 text-sm">{date}</p> : null}
          {post.excerpt ? <p className="text-gray-300 mt-4 text-lg">{post.excerpt}</p> : null}
        </div>
      </section>
      {url ? (
        <div className="relative w-full h-[280px] bg-brand-stone">
          <Image
            src={url}
            alt={mediaAlt(typeof img === 'object' ? img : null, post.title)}
            fill
            sizes="(max-width: 768px) 100vw, 100vw"
            className="object-cover"
            priority
          />
        </div>
      ) : null}
      <div className="w-full bg-white">
        <div className="max-w-3xl mx-auto px-4 py-12">
          <RichText data={post.body} />
        </div>
      </div>
    </article>
  );
}
