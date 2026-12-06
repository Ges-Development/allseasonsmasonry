import Link from 'next/link';
import type { Metadata } from 'next';
import { getSiteSettings, serviceAreaNames } from '@/lib/cms';
import { RichText } from '@/components/RichText';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'All Seasons Masonry is a local masonry and concrete contractor serving Ann Arbor and the surrounding area.',
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const name = settings?.businessName || 'All Seasons Masonry & Concrete';
  const areas = serviceAreaNames(settings);

  return (
    <div>
      <section className="bg-brand-charcoal py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">About {name}</h1>
          {settings?.tagline ? <p className="text-gray-300 text-lg">{settings.tagline}</p> : null}
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-10">
        {settings?.sisterCompanyBlurb ? <RichText data={settings.sisterCompanyBlurb} /> : (
          <p className="leading-relaxed">
            This company is owned and managed by Brick and Concrete Construction LLC, a five-star reputable expert
            masonry company for all of southeast Michigan.
          </p>
        )}
        <div>
          <h2 className="text-2xl font-bold text-brand-charcoal mb-3">Where We Work</h2>
          <p className="text-brand-charcoal-light">{areas.join(', ') || 'Southeast Michigan'}</p>
        </div>
        <div className="bg-brand-charcoal rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to Start Your Project?</h2>
          <p className="text-gray-300 mb-6">Get a free, no-obligation quote from All Seasons Masonry.</p>
          <Link
            href="/contact"
            className="inline-block bg-brand-brick text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-brick-dark"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
