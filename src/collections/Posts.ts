import type { CollectionConfig } from 'payload';
import { isAdmin, publishedOrLoggedIn } from '@/access';
import { seoField } from '@/fields/seo';
import { slugField } from './fields/slug';
import { revalidateOnChange } from './hooks/revalidate';

/** Sanity type: post (Blog Post). Legacy `blogPost` docs map here. */
export const Posts: CollectionConfig = {
  slug: 'posts',
    admin: {
      useAsTitle: 'title',
      defaultColumns: ['title', 'published', 'category', 'publishedAt', 'updatedAt'],
    },
    access: {
      read: publishedOrLoggedIn,
      create: isAdmin,
      update: isAdmin,
      delete: isAdmin,
    },
    hooks: revalidateOnChange((doc) =>
      doc.slug ? ['/', '/blog', `/blog/${doc.slug}`] : ['/', '/blog'],
    ),
    fields: [
      { name: 'title', type: 'text', required: true },
      slugField('title'),
      {
        name: 'excerpt',
        type: 'textarea',
        maxLength: 200,
        admin: { description: 'Keep under 200 characters' },
      },
      { name: 'body', type: 'richText' },
      { name: 'coverImage', type: 'upload', relationTo: 'media' },
      { name: 'category', type: 'text', admin: { position: 'sidebar' } },
      {
        name: 'published',
        type: 'checkbox',
        defaultValue: true,
        admin: {
          position: 'sidebar',
          description: 'Uncheck to hide this post from the public blog',
        },
      },
      {
        name: 'publishedAt',
        type: 'date',
        required: true,
        admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
        defaultValue: () => new Date().toISOString(),
      },
      seoField,
    {
      name: 'legacySanityId',
      type: 'text',
      admin: { position: 'sidebar', readOnly: true },
      index: true,
    },
  ],
};
