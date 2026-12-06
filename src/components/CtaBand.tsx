import Link from 'next/link';

type CtaBandProps = {
  title?: string;
  body?: string;
};

/** Full-width charcoal CTA band matching the OLD Sanity site. */
export function CtaBand({
  title = 'Ready to Start Your Project?',
  body = 'Get a free, no-obligation quote from All Seasons Masonry.',
}: CtaBandProps) {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-brand-charcoal">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-white mb-4">{title}</h2>
        <p className="text-gray-300 mb-8">{body}</p>
        <Link
          href="/contact"
          className="inline-block bg-brand-brick text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-brick-dark transition-colors shadow-md"
        >
          Get a Free Quote
        </Link>
      </div>
    </section>
  );
}
