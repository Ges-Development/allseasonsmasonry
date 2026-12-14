import type { Field } from 'payload';

/** Matches Sanity `seo` object: title, description, image */
export const seoField: Field = {
  name: 'seo',
  type: 'group',
  label: 'SEO',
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
      admin: { description: 'Keep under 200 characters for best SEO' },
    },
    {
      name: 'image',
      label: 'Social Share Image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Open Graph / social sharing (1200x630 recommended)' },
    },
  ],
};
