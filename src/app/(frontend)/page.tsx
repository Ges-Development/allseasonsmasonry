import Image from 'next/image';
import Link from 'next/link';
import {
  getFeaturedFaqs,
  getFeaturedTestimonials,
  getProjects,
  getServices,
  getSiteSettings,
  serviceAreaNames,
} from '@/lib/cms';
import { mediaAlt, mediaUrl } from '@/lib/media';
import { FaqAccordion } from '@/components/FaqAccordion';
import type { Media, Service } from '@/payload-types';

export default async function HomePage() {
  const [settings, services, projects, testimonials, faqs] = await Promise.all([
    getSiteSettings(),
    getServices({ featured: true }),
    getProjects(),
    getFeaturedTestimonials(),
    getFeaturedFaqs(),
  ]);

  const featuredServices = services.length ? services : await getServices();
  const recentProjects = projects.slice(0, 3);
  const name = settings?.businessName || 'All Seasons Masonry & Concrete';
  const years = settings?.yearsInBusiness ?? 40;
  const areas = serviceAreaNames(settings);

  return (
    <div>
      <section className="bg-gradient-to-b from-brand-charcoal to-brand-charcoal-light py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            Masonry & Concrete Built to Last — {name}
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            {settings?.tagline ||
              'Brick, block, concrete, and repair work for homes and businesses across Southeast Michigan.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-brand-brick text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-brick-dark transition-colors shadow-md"
            >
              Get a Free Quote
            </Link>
            <Link
              href="/projects"
              className="bg-white text-brand-charcoal px-8 py-3 rounded-lg font-semibold hover:bg-brand-stone transition-colors shadow-md"
            >
              See Our Work
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-brand-charcoal">Our Services</h2>
            <Link href="/services" className="text-brand-brick hover:text-brand-brick-dark font-semibold">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
            {!featuredServices.length ? (
              <p className="text-brand-charcoal-light col-span-full">
                Services will appear here once content is loaded into Payload.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-brand-charcoal">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Why Homeowners Trust Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-gray-300">
            <div>
              <p className="text-4xl font-bold text-brand-brick mb-1">{years}+</p>
              <p>Years of combined experience</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-brand-brick mb-1">{Math.max(areas.length, 6)}+</p>
              <p>Communities served across Southeast Michigan</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-brand-brick mb-1">Local</p>
              <p>Backed by the reputation of Concrete Brick and Construction LLC</p>
            </div>
          </div>
        </div>
      </section>

      {testimonials.length ? (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-brand-stone">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-brand-charcoal text-center mb-12">What Our Customers Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t.id} className="bg-white rounded-xl shadow-sm p-6">
                  <div className="text-brand-brick mb-3" aria-label={`${t.rating || 5} out of 5 stars`}>
                    {'★'.repeat(t.rating || 5)}
                  </div>
                  <p className="text-brand-charcoal-light italic mb-4 leading-relaxed">“{t.quote}”</p>
                  <p className="text-brand-charcoal font-semibold">{t.authorName}</p>
                  {t.location ? <p className="text-sm text-brand-charcoal-light">{t.location}</p> : null}
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-brand-charcoal">Recent Projects</h2>
            <Link href="/projects" className="text-brand-brick hover:text-brand-brick-dark font-semibold">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentProjects.map((project) => {
              const first = project.images?.[0]?.image;
              const img = typeof first === 'object' ? first : null;
              const url = mediaUrl(img);
              const related = typeof project.service === 'object' ? project.service : null;
              return (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="block bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden border border-brand-stone"
                >
                  <div className="relative h-48 w-full bg-brand-stone">
                    {url ? (
                      <Image src={url} alt={mediaAlt(img, project.title)} fill className="object-cover" />
                    ) : null}
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-brand-charcoal mb-1">{project.title}</h3>
                    {project.location ? (
                      <p className="text-sm text-brand-charcoal-light">{project.location}</p>
                    ) : null}
                    {related ? (
                      <span className="inline-block mt-3 text-xs font-semibold text-brand-brick uppercase tracking-wide">
                        {related.title}
                      </span>
                    ) : null}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {faqs.length ? (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-brand-charcoal text-center mb-8">Frequently Asked Questions</h2>
            <FaqAccordion faqs={faqs} />
          </div>
        </section>
      ) : null}

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-brand-charcoal">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Project?</h2>
          <p className="text-gray-300 mb-8">Get a free, no-obligation quote from All Seasons Masonry.</p>
          <Link
            href="/contact"
            className="inline-block bg-brand-brick text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-brick-dark transition-colors shadow-md"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const img = service.heroImage as Media | number | null | undefined;
  const url = mediaUrl(typeof img === 'object' ? img : null);
  return (
    <Link
      href={`/services/${service.slug}`}
      className="block bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden border border-brand-stone"
    >
      <div className="relative h-48 w-full bg-brand-stone">
        {url ? (
          <Image src={url} alt={mediaAlt(typeof img === 'object' ? img : null, service.title)} fill className="object-cover" />
        ) : null}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-brand-charcoal mb-2">{service.title}</h3>
        {service.summary ? (
          <p className="text-brand-charcoal-light text-sm leading-relaxed">{service.summary}</p>
        ) : null}
        <span className="inline-block mt-4 text-brand-brick font-semibold text-sm">Learn more →</span>
      </div>
    </Link>
  );
}
