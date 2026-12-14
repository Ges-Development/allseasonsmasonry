import type { CollectionConfig } from 'payload';
import { isAdmin } from '@/access';

/** Sanity type: lead — contact form submissions */
export const Leads: CollectionConfig = {
  slug: 'leads',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'phone', 'status', 'submittedAt'],
  },
  access: {
    read: isAdmin,
    create: isAdmin, // public forms use /api/leads with overrideAccess
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email' },
    { name: 'phone', type: 'text' },
    { name: 'message', type: 'textarea' },
    {
      name: 'interestedService',
      type: 'relationship',
      relationTo: 'services',
    },
    {
      name: 'sourcePage',
      type: 'text',
      admin: { description: 'Path the lead was submitted from, e.g. /contact', readOnly: true },
    },
    {
      name: 'submittedAt',
      type: 'date',
      admin: { date: { pickerAppearance: 'dayAndTime' }, readOnly: true },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Quoted', value: 'quoted' },
        { label: 'Closed', value: 'closed' },
      ],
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
