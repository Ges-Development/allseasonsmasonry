import type { CollectionConfig } from 'payload';
import { anyone, isAdmin, isLoggedIn } from '@/access';

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: anyone,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isAdmin,
  },
  fields: [
    { name: 'alt', type: 'text' },
    { name: 'caption', type: 'text' },
    {
      name: 'legacySanityId',
      type: 'text',
      admin: {
        position: 'sidebar',
        description: 'Original Sanity asset _id (for migration / dedupe)',
        readOnly: true,
      },
      index: true,
    },
  ],
  upload: {
    mimeTypes: ['image/*', 'video/*'],
  },
};
