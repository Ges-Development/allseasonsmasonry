import { revalidatePath } from 'next/cache';
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload';

function revalidate(paths: string[]) {
  for (const path of paths) {
    try {
      revalidatePath(path);
    } catch {
      // Keep going so a single path does not skip the sitemap.
    }
  }
}

type Doc = { id: number | string; slug?: string };

export function revalidateOnChange(pathsFor: (doc: Pick<Doc, 'slug'>) => string[]) {
  const afterChange: CollectionAfterChangeHook<Doc> = ({ doc, previousDoc, context }) => {
    if (!context.disableRevalidate) {
      revalidate([
        ...pathsFor(doc),
        ...(previousDoc?.slug !== doc.slug ? pathsFor(previousDoc ?? doc) : []),
        '/sitemap.xml',
      ]);
    }
    return doc;
  };
  const afterDelete: CollectionAfterDeleteHook<Doc> = ({ doc, context }) => {
    if (!context.disableRevalidate) revalidate([...pathsFor(doc), '/sitemap.xml']);
    return doc;
  };
  return { afterChange: [afterChange], afterDelete: [afterDelete] };
}
