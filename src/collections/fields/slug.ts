import type { Field } from 'payload';

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s-]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function slugField(from: string): Field {
  return {
    name: 'slug',
    type: 'text',
    required: true,
    unique: true,
    index: true,
    admin: { position: 'sidebar', description: `Leave blank to generate from ${from}` },
    hooks: {
      beforeValidate: [
        ({ value, data }) => (value ? slugify(value) : data?.[from] ? slugify(data[from]) : value),
      ],
    },
  };
}
