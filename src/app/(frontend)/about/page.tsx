import type { Metadata } from 'next';
import { getSiteSettings, serviceAreaNames } from '@/lib/cms';
import { RichText } from '@/components/RichText';
import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { SISTER_COMPANY_NAME } from '@/lib/brand';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'All Seasons Masonry is a local masonry and concrete contractor serving Ann Arbor and the surrounding area.',
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const name = settings?.businessName || 'All Seasons Masonry & Concrete';
  const areas = serviceAreaNames(settings);

  return (
    <div>
      <PageHero title={`About ${name}`} subtitle={settings?.tagline} />
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-xl mx-auto text-left prose prose-stone">
          {settings?.sisterCompanyBlurb ? (
            <RichText data={settings.sisterCompanyBlurb} />
          ) : (
            <p className="leading-relaxed text-brand-charcoal">
              This company is owned and managed by {SISTER_COMPANY_NAME}, a five-star reputable expert
              masonry company for all of southeast Michigan.
            </p>
          )}
        </div>
      </div>
      {areas.length ? (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-brand-stone">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-brand-charcoal mb-6">Where We Work</h2>
            <p className="text-brand-charcoal-light leading-relaxed">{areas.join(', ')}</p>
          </div>
        </section>
      ) : null}
      <CtaBand />
    </div>
  );
}
