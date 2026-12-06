import type { Metadata } from 'next';
import { getAboutPage, getSiteSettings, serviceAreaNames } from '@/lib/cms';
import { RichText } from '@/components/RichText';
import { PageHero } from '@/components/PageHero';
import { CtaBand } from '@/components/CtaBand';

export const metadata: Metadata = { title: 'About' };

export default async function AboutPage() {
  const [about, settings] = await Promise.all([getAboutPage(), getSiteSettings()]);
  const areas = serviceAreaNames(settings);
  const businessName = settings?.businessName || 'All Seasons Masonry & Concrete';
  const title = about?.title?.startsWith('About') ? about.title : `About ${businessName}`;
  const subtitle =
    about?.intro ||
    'Family-owned masonry and concrete craftsmanship for Southeast Michigan homes and businesses.';

  return (
    <div>
      <PageHero title={title} subtitle={subtitle} />
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-xl mx-auto prose prose-stone">
          {about?.body ? <RichText data={about.body} /> : null}
        </div>
      </div>
      {areas.length ? (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-brand-stone">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-brand-charcoal mb-6">Where We Work</h2>
            <p className="text-brand-charcoal-light leading-relaxed">{areas.join(' · ')}</p>
          </div>
        </section>
      ) : null}
      <CtaBand />
    </div>
  );
}
