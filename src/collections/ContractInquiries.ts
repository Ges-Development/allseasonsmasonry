import type { CollectionConfig } from 'payload';
import { isAdmin } from '@/access';

/** Sanity type: contractInquiry */
export const ContractInquiries: CollectionConfig = {
  slug: 'contract-inquiries',
  labels: { singular: 'Contract Inquiry', plural: 'Contract Inquiries' },
  admin: {
    useAsTitle: 'companyName',
    defaultColumns: ['companyName', 'email', 'status', 'submittedAt'],
    description: 'Inquiries from other masonry companies wanting to buy a listed contract',
  },
  access: {
    read: isAdmin,
    create: isAdmin, // public forms use /api/contract-inquiries with overrideAccess
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'contract',
      type: 'relationship',
      relationTo: 'contracts',
      required: true,
    },
    { name: 'companyName', type: 'text', required: true },
    { name: 'contactName', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'phone', type: 'text' },
    { name: 'message', type: 'textarea' },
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
