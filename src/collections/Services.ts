import type { CollectionConfig } from 'payload';
import { anyone, isAdmin } from '@/access';
import { seoField } from '@/fields/seo';
import { slugField } from './fields/slug';
import { revalidateOnChange } from './hooks/revalidate';

/** Sanity type: service */
export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'order', 'featured', 'updatedAt'],
  },
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: revalidateOnChange((doc) =>
    doc.slug ? ['/', '/services', `/services/${doc.slug}`] : ['/', '/services'],
  ),
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    {
      name: 'summary',
      type: 'textarea',
      maxLength: 200,
      admin: { description: 'Short description shown on service cards and grids' },
    },
    { name: 'body', type: 'richText' },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    { name: 'order', type: 'number', admin: { position: 'sidebar' } },
    {
      name: 'featured',
      label: 'Featured on Homepage',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    seoField,
    {
      name: 'legacySanityId',
      type: 'text',
      admin: { position: 'sidebar', readOnly: true, description: 'Sanity _id' },
      index: true,
    },
  ],
};
