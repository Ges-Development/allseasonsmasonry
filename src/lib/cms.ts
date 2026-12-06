import 'server-only';
import { getCms } from './payload';
import type {
  Contract,
  Faq,
  Post,
  Project,
  Service,
  SiteSetting,
  Testimonial,
} from '@/payload-types';

const depth = 2;

export async function getSiteSettings(): Promise<SiteSetting | null> {
  const payload = await getCms();
  if (!payload) return null;
  return (await payload.findGlobal({ slug: 'site-settings', depth })) as SiteSetting;
}

export async function getServices(opts?: { featured?: boolean }): Promise<Service[]> {
  const payload = await getCms();
  if (!payload) return [];
  const where = opts?.featured ? { featured: { equals: true } } : undefined;
  const { docs } = await payload.find({
    collection: 'services',
    where,
    sort: 'order',
    limit: 100,
    depth,
  });
  return docs as Service[];
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const payload = await getCms();
  if (!payload) return null;
  const { docs } = await payload.find({
    collection: 'services',
    where: { slug: { equals: slug } },
    limit: 1,
    depth,
  });
  return (docs[0] as Service | undefined) ?? null;
}

export async function getProjects(): Promise<Project[]> {
  const payload = await getCms();
  if (!payload) return [];
  const { docs } = await payload.find({
    collection: 'projects',
    // Match OLD Sanity frontend order (import/createdAt ascending: Ramp, Chimney, Townhouse…)
    sort: 'createdAt',
    limit: 100,
    depth,
  });
  return docs as Project[];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const payload = await getCms();
  if (!payload) return null;
  const { docs } = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug } },
    limit: 1,
    depth,
  });
  return (docs[0] as Project | undefined) ?? null;
}

export async function getPosts(): Promise<Post[]> {
  const payload = await getCms();
  if (!payload) return [];
  const { docs } = await payload.find({
    collection: 'posts',
    where: { published: { equals: true } },
    sort: '-publishedAt',
    limit: 100,
    depth,
  });
  return docs as Post[];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const payload = await getCms();
  if (!payload) return null;
  const { docs } = await payload.find({
    collection: 'posts',
    where: {
      and: [{ slug: { equals: slug } }, { published: { equals: true } }],
    },
    limit: 1,
    depth,
  });
  return (docs[0] as Post | undefined) ?? null;
}

export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  const payload = await getCms();
  if (!payload) return [];
  const { docs } = await payload.find({
    collection: 'testimonials',
    where: { featured: { equals: true } },
    limit: 12,
    depth,
  });
  return docs as Testimonial[];
}

export async function getFeaturedFaqs(): Promise<Faq[]> {
  const payload = await getCms();
  if (!payload) return [];
  const { docs } = await payload.find({
    collection: 'faqs',
    where: { featured: { equals: true } },
    sort: 'order',
    limit: 20,
    depth,
  });
  return docs as Faq[];
}

export async function getAvailableContracts(): Promise<Contract[]> {
  const payload = await getCms();
  if (!payload) return [];
  const { docs } = await payload.find({
    collection: 'contracts',
    where: { status: { equals: 'available' } },
    sort: '-listedDate',
    limit: 50,
    depth,
  });
  return docs as Contract[];
}

export function serviceAreaNames(settings: SiteSetting | null): string[] {
  return (settings?.serviceAreas || []).map((a) => a.name).filter(Boolean);
}
