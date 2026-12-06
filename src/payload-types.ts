/* Stubs until `npm run generate:types` runs against a database. */
export interface Media {
  id: number;
  alt?: string | null;
  caption?: string | null;
  url?: string | null;
  filename?: string | null;
  mimeType?: string | null;
  width?: number | null;
  height?: number | null;
  legacySanityId?: string | null;
  updatedAt: string;
  createdAt: string;
}

export interface Seo {
  title?: string | null;
  description?: string | null;
  image?: (number | null) | Media;
}

export interface Service {
  id: number;
  title: string;
  slug: string;
  summary?: string | null;
  body?: unknown;
  heroImage?: (number | null) | Media;
  order?: number | null;
  featured?: boolean | null;
  seo?: Seo;
  legacySanityId?: string | null;
  updatedAt: string;
  createdAt: string;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  service?: (number | null) | Service;
  images?: { id?: string; image: number | Media }[] | null;
  location?: string | null;
  description?: string | null;
  completedDate?: string | null;
  legacySanityId?: string | null;
  updatedAt: string;
  createdAt: string;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt?: string | null;
  body?: unknown;
  coverImage?: (number | null) | Media;
  category?: string | null;
  publishedAt: string;
  seo?: Seo;
  legacySanityId?: string | null;
  updatedAt: string;
  createdAt: string;
}

export interface Testimonial {
  id: number;
  authorName: string;
  location?: string | null;
  rating?: number | null;
  quote: string;
  relatedService?: (number | null) | Service;
  featured?: boolean | null;
  legacySanityId?: string | null;
  updatedAt: string;
  createdAt: string;
}

export interface Faq {
  id: number;
  question: string;
  answer: string;
  order?: number | null;
  featured?: boolean | null;
  legacySanityId?: string | null;
  updatedAt: string;
  createdAt: string;
}

export interface Contract {
  id: number;
  title: string;
  description?: unknown;
  serviceType?: (number | null) | Service;
  location?: string | null;
  estimatedValue?: number | null;
  askingPrice?: number | null;
  status?: ('available' | 'pending' | 'sold') | null;
  dateNeeded?: string | null;
  photos?: { id?: string; image: number | Media }[] | null;
  listedDate?: string | null;
  featured?: boolean | null;
  legacySanityId?: string | null;
  updatedAt: string;
  createdAt: string;
}

export interface SiteSetting {
  id: number;
  businessName: string;
  tagline?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: {
    street?: string | null;
    city?: string | null;
    state?: string | null;
    zip?: string | null;
  };
  serviceAreas?: { id?: string; name: string }[] | null;
  yearsInBusiness?: number | null;
  sisterCompanyBlurb?: unknown;
  logo?: (number | null) | Media;
  defaultSeo?: Seo;
  updatedAt: string;
  createdAt: string;
}

export interface Config {
  collections: {
    services: Service;
    projects: Project;
    posts: Post;
    testimonials: Testimonial;
    faqs: Faq;
    contracts: Contract;
    media: Media;
  };
  globals: {
    'site-settings': SiteSetting;
  };
}
