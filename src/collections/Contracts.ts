import type { CollectionConfig } from 'payload';
import { availableContractOrLoggedIn, isAdmin } from '@/access';
import { revalidateOnChange } from './hooks/revalidate';

/** Sanity type: contract — overflow contracts for other masonry companies */
export const Contracts: CollectionConfig = {
  slug: 'contracts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'location', 'status', 'askingPrice', 'listedDate'],
    description: 'Overflow contracts/leads All Seasons Masonry lists for other masonry companies to buy',
  },
  access: {
    read: availableContractOrLoggedIn,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: revalidateOnChange(() => ['/for-contractors']),
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: { description: 'e.g. "Residential Chimney Repair – Ypsilanti, MI"' },
    },
    {
      name: 'description',
      type: 'richText',
      admin: { description: 'Scope of work for the prospective buyer' },
    },
    {
      name: 'serviceType',
      type: 'relationship',
      relationTo: 'services',
    },
    { name: 'location', type: 'text' },
    { name: 'estimatedValue', label: 'Estimated Job Value ($)', type: 'number' },
    {
      name: 'askingPrice',
      label: 'Asking Price ($)',
      type: 'number',
      admin: { description: 'What All Seasons Masonry is charging to transfer this contract' },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'available',
      options: [
        { label: 'Available', value: 'available' },
        { label: 'Pending', value: 'pending' },
        { label: 'Sold', value: 'sold' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'dateNeeded', type: 'date' },
    {
      name: 'photos',
      type: 'array',
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    {
      name: 'listedDate',
      type: 'date',
      defaultValue: () => new Date().toISOString().split('T')[0],
      admin: { position: 'sidebar' },
    },
    {
      name: 'featured',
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
