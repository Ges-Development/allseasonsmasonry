import type { CollectionConfig } from 'payload';
import { anyone, isAdmin } from '@/access';
import { revalidateOnChange } from './hooks/revalidate';

/** Sanity type: testimonial */
export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: {
    useAsTitle: 'authorName',
    defaultColumns: ['authorName', 'location', 'rating', 'featured'],
  },
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: revalidateOnChange(() => ['/']),
  fields: [
    { name: 'authorName', type: 'text', required: true },
    {
      name: 'location',
      type: 'text',
      admin: { description: 'City/area the customer is from' },
    },
    {
      name: 'rating',
      type: 'number',
      min: 1,
      max: 5,
      admin: { position: 'sidebar' },
    },
    { name: 'quote', type: 'textarea', required: true },
    {
      name: 'relatedService',
      type: 'relationship',
      relationTo: 'services',
      admin: { position: 'sidebar' },
    },
    {
      name: 'featured',
      label: 'Featured on Homepage',
      type: 'checkbox',
      defaultValue: false,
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
