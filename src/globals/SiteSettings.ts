import type { GlobalConfig } from 'payload';
import { anyone, isAdmin } from '@/access';

/** Sanity type: siteSettings (singleton). Legacy `companyInfo` folds into address/phone/email here. */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  access: {
    read: anyone,
    update: isAdmin,
  },
  fields: [
    {
      name: 'businessName',
      type: 'text',
      required: true,
      defaultValue: 'All Seasons Masonry',
    },
    {
      name: 'tagline',
      type: 'text',
      admin: { description: 'Short line shown under the business name in the header and hero' },
    },
    { name: 'phone', type: 'text' },
    { name: 'email', type: 'email' },
    {
      name: 'address',
      type: 'group',
      fields: [
        { name: 'street', type: 'text' },
        { name: 'city', type: 'text' },
        { name: 'state', type: 'text' },
        { name: 'zip', type: 'text' },
      ],
    },
    {
      name: 'serviceAreas',
      type: 'array',
      labels: { singular: 'Area', plural: 'Service Areas' },
      admin: {
        description: 'Cities/regions served, used in local SEO copy and structured data',
      },
      fields: [{ name: 'name', type: 'text', required: true }],
      defaultValue: [
        { name: 'Ann Arbor' },
        { name: 'Ypsilanti' },
        { name: 'Westland' },
        { name: 'Belleville' },
        { name: 'Plymouth' },
        { name: 'Saline' },
        { name: 'Taylor' },
      ],
    },
    { name: 'yearsInBusiness', type: 'number' },
    {
      name: 'sisterCompanyBlurb',
      label: 'Sister Company / Reputation Blurb',
      type: 'richText',
      admin: {
        description:
          'Trust copy referencing the established reputation via Concrete Brick and Construction LLC',
      },
    },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      name: 'defaultSeo',
      label: 'Default SEO',
      type: 'group',
      admin: { description: 'Fallback SEO used site-wide when a page has no SEO override' },
      fields: [
        {
          name: 'title',
          label: 'SEO Title',
          type: 'text',
          admin: { description: 'Overrides the page title in search results if provided' },
        },
        {
          name: 'description',
          label: 'SEO Description',
          type: 'textarea',
          maxLength: 200,
        },
        {
          name: 'image',
          label: 'Social Share Image',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
};
