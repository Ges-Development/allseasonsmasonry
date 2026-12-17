import type { Metadata } from 'next';
import { getServices, getSiteSettings, serviceAreaNames } from '@/lib/cms';
import { ContactForm } from '@/components/ContactForm';
import { PageHero } from '@/components/PageHero';
import { companyPhone } from '@/lib/brand';
import { formatAddress, formatPhoneDisplay, phoneHref } from '@/lib/format';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get a free quote from All Seasons Masonry for your next masonry or concrete project.',
};

export default async function ContactPage() {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()]);
  const areas = serviceAreaNames(settings);
  const phone = formatPhoneDisplay(companyPhone);
  const tel = phoneHref(companyPhone);
  const email = settings?.email?.trim();
  const address = formatAddress(settings?.address);

  return (
    <div>
      <PageHero
        title="Get a Free Quote"
        subtitle="Tell us about your project and we'll get back to you shortly."
      />
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ContactForm services={services} />
          <aside className="space-y-8">
            <div>
              <h2 className="text-xl font-bold text-brand-charcoal mb-3">Contact Information</h2>
              <ul className="space-y-2 text-brand-charcoal-light">
                {phone ? (
                  <li>
                    <span className="font-semibold text-brand-charcoal">Phone:</span>{' '}
                    <a className="text-brand-charcoal-light hover:text-brand-brick" href={tel}>
                      {phone}
                    </a>
                  </li>
                ) : null}
                {email ? (
                  <li>
                    <span className="font-semibold text-brand-charcoal">Email:</span>{' '}
                    <a className="text-brand-charcoal-light hover:text-brand-brick" href={`mailto:${email}`}>
                      {email}
                    </a>
                  </li>
                ) : null}
                {address ? (
                  <li>
                    <span className="font-semibold text-brand-charcoal">Address:</span> {address}
                  </li>
                ) : null}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold text-brand-charcoal mb-3">Service Areas</h2>
              <p className="text-brand-charcoal-light">{areas.join(', ') || 'Southeast Michigan'}</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
