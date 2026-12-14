import type { CollectionConfig } from 'payload';
import { anyone, isAdmin } from '@/access';
import { slugField } from './fields/slug';
import { revalidateOnChange } from './hooks/revalidate';

/** Sanity type: project */
export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'location', 'service', 'updatedAt'],
  },
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: revalidateOnChange((doc) =>
    doc.slug ? ['/', '/projects', `/projects/${doc.slug}`] : ['/', '/projects'],
  ),
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    {
      name: 'service',
      type: 'relationship',
      relationTo: 'services',
      admin: { position: 'sidebar' },
    },
    {
      name: 'images',
      type: 'array',
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    {
      name: 'location',
      type: 'text',
      admin: { description: 'City/area where the project was completed' },
    },
    { name: 'description', type: 'textarea' },
    {
      name: 'completedDate',
      type: 'date',
      admin: { position: 'sidebar' },
    },
    {
      name: 'legacySanityId',
      type: 'text',
      admin: { position: 'sidebar', readOnly: true },
      index: true,
    },
  ],
};
