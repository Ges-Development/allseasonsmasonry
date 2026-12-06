import type { Metadata } from 'next';
import { getServices, getSiteSettings, serviceAreaNames } from '@/lib/cms';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get a free quote from All Seasons Masonry for your next masonry or concrete project.',
};

export default async function ContactPage() {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()]);
  const areas = serviceAreaNames(settings);

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h1 className="text-4xl font-bold text-brand-charcoal mb-3">Get a Free Quote</h1>
          <p className="text-brand-charcoal-light mb-8">Tell us about your project and we&apos;ll get back to you shortly.</p>
          <ContactForm services={services} />
        </div>
        <aside className="space-y-8">
          <div>
            <h2 className="text-xl font-bold text-brand-charcoal mb-3">Contact Information</h2>
            <ul className="space-y-2 text-brand-charcoal-light">
              {settings?.phone ? (
                <li>
                  Phone:{' '}
                  <a className="text-brand-brick font-medium" href={`tel:${settings.phone.replace(/\D/g, '')}`}>
                    {settings.phone}
                  </a>
                </li>
              ) : null}
              <li>Email: {settings?.email || 'coming soon'}</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-charcoal mb-3">Service Areas</h2>
            <p className="text-brand-charcoal-light">{areas.join(', ') || 'Southeast Michigan'}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
