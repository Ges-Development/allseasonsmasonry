import React from 'react';

/** Minimal Lexical JSON renderer for public pages. */
export function RichText({ data }: { data: unknown }) {
  if (!data || typeof data !== 'object') return null;
  const root = (data as { root?: { children?: LexNode[] } }).root;
  if (!root?.children?.length) return null;
  return <div className="prose prose-brand max-w-none space-y-3">{root.children.map((n, i) => renderNode(n, i))}</div>;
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
  };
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

function renderNode(node: LexNode, key: number): React.ReactNode {
  if (node.type === 'text') {
    let el: React.ReactNode = node.text || '';
    const format = typeof node.format === 'number' ? node.format : 0;
    if (format & 1) el = <strong key={key}>{el}</strong>;
    if (format & 2) el = <em key={key}>{el}</em>;
    if (format & 8) el = <u key={key}>{el}</u>;
    return <React.Fragment key={key}>{el}</React.Fragment>;
  }
  const kids = (node.children || []).map((c, i) => renderNode(c, i));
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
    const href = node.fields?.url ? safeHref(node.fields.url) : null;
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
