import React from 'react';
import type { CollectionSlug } from 'payload';
import { getCms } from '@/lib/payload';

/** Minimal Lexical JSON renderer for public pages. */
export async function RichText({ data }: { data: unknown }) {
  if (!data || typeof data !== 'object') return null;
  const root = (data as { root?: { children?: LexNode[] } }).root;
  if (!root?.children?.length) return null;
  const internalHrefs = await resolveInternalHrefs(root.children);
  return (
    <div className="prose prose-brand max-w-none space-y-3">
      {root.children.map((n, i) => renderNode(n, i, internalHrefs))}
    </div>
  );
}

type LexNode = {
  type: string;
  tag?: string;
  listType?: string;
  format?: number | string;
  text?: string;
  children?: LexNode[];
  fields?: {
    url?: string;
    newTab?: boolean;
    linkType?: 'custom' | 'internal';
    doc?: {
      relationTo?: string;
      value?: number | string | { id?: number | string; slug?: string | null };
    } | null;
  };
};

const publicPaths: Partial<Record<CollectionSlug, (slug: string) => string>> = {
  posts: (slug) => `/blog/${slug}`,
  services: (slug) => `/services/${slug}`,
  projects: (slug) => `/projects/${slug}`,
};

function safeHref(url: string): string | null {
  const trimmed = url.trim();
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:' || parsed.protocol === 'tel:') {
      return trimmed;
    }
  } catch {
    return null;
  }
  return null;
}

function walk(nodes: LexNode[] | undefined, visit: (node: LexNode) => void) {
  for (const node of nodes || []) {
    visit(node);
    walk(node.children, visit);
  }
}

async function resolveInternalHrefs(nodes: LexNode[]): Promise<Map<string, string>> {
  const hrefs = new Map<string, string>();
  const missing = new Map<CollectionSlug, Set<number | string>>();

  walk(nodes, (node) => {
    if (node.type !== 'link' || node.fields?.linkType !== 'internal') return;
    const relationTo = node.fields.doc?.relationTo;
    const value = node.fields.doc?.value;
    if (!relationTo || !(relationTo in publicPaths)) return;
    const collection = relationTo as CollectionSlug;
    const id = value && typeof value === 'object' ? value.id : value;
    // Always look the document up. A populated slug can belong to an unpublished post,
    // and local API reads bypass access control unless this query enforces it.
    if (typeof id === 'number' || typeof id === 'string') {
      const ids = missing.get(collection) || new Set();
      ids.add(id);
      missing.set(collection, ids);
    }
  });

  if (!missing.size) return hrefs;
  const payload = await getCms();
  if (!payload) return hrefs;

  await Promise.all(
    [...missing.entries()].map(async ([collection, ids]) => {
      const idFilter = { id: { in: [...ids] } };
      const { docs } = await payload.find({
        collection,
        where: collection === 'posts' ? { and: [idFilter, { published: { equals: true } }] } : idFilter,
        depth: 0,
        limit: ids.size,
        overrideAccess: false,
      });
      for (const doc of docs) {
        if (doc && typeof doc === 'object' && 'slug' in doc && typeof doc.slug === 'string' && 'id' in doc) {
          hrefs.set(`${collection}:${String(doc.id)}`, publicPaths[collection]!(doc.slug));
        }
      }
    }),
  );

  return hrefs;
}

function linkHref(node: LexNode, internalHrefs: Map<string, string>): string | null {
  if (node.fields?.linkType === 'internal') {
    const relationTo = node.fields.doc?.relationTo;
    const value = node.fields.doc?.value;
    const id = value && typeof value === 'object' ? value.id : value;
    if (relationTo && id != null) {
      const href = internalHrefs.get(`${relationTo}:${id}`) || internalHrefs.get(`${relationTo}:${String(id)}`);
      if (href) return href;
    }
  }
  return node.fields?.url ? safeHref(node.fields.url) : null;
}

function renderNode(node: LexNode, key: number, internalHrefs: Map<string, string>): React.ReactNode {
  if (node.type === 'text') {
    let el: React.ReactNode = node.text || '';
    const format = typeof node.format === 'number' ? node.format : 0;
    if (format & 1) el = <strong key={key}>{el}</strong>;
    if (format & 2) el = <em key={key}>{el}</em>;
    if (format & 8) el = <u key={key}>{el}</u>;
    return <React.Fragment key={key}>{el}</React.Fragment>;
  }
  const kids = (node.children || []).map((c, i) => renderNode(c, i, internalHrefs));
  if (node.type === 'paragraph') return <p key={key}>{kids}</p>;
  if (node.type === 'heading') {
    const level = String(node.tag || '2').replace(/[^0-9]/g, '') || '2';
    const Tag = (`h${level}` as unknown) as keyof React.JSX.IntrinsicElements;
    return <Tag key={key} className="font-bold text-brand-charcoal">{kids}</Tag>;
  }
  if (node.type === 'list') {
    const numbered = node.listType === 'number';
    const Tag = numbered ? 'ol' : 'ul';
    return (
      <Tag key={key} className={numbered ? 'list-decimal pl-5 space-y-1' : 'list-disc pl-5 space-y-1'}>
        {kids}
      </Tag>
    );
  }
  if (node.type === 'listitem') return <li key={key}>{kids}</li>;
  if (node.type === 'quote') return <blockquote key={key}>{kids}</blockquote>;
  if (node.type === 'link' || node.type === 'autolink') {
    const href = linkHref(node, internalHrefs);
    if (!href) return <span key={key}>{kids}</span>;
    const newTab = Boolean(node.fields?.newTab);
    return (
      <a
        key={key}
        href={href}
        className="text-brand-brick underline"
        {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {kids}
      </a>
    );
  }
  return <div key={key}>{kids}</div>;
}
