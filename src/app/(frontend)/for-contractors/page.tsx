import type { Metadata } from 'next';
import { getAvailableContracts } from '@/lib/cms';
import { ContractInquiryForm } from '@/components/ContractInquiryForm';

export const metadata: Metadata = {
  title: 'For Contractors',
  description:
    'Pre-qualified masonry contracts available for other masonry companies to purchase from All Seasons Masonry.',
};

export default async function ForContractorsPage() {
  const contracts = await getAvailableContracts();

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-brand-charcoal mb-4">
          Get Pre-Qualified Masonry Contracts in Your Area
        </h1>
        <p className="text-brand-charcoal-light text-lg mb-10">
          All Seasons Masonry sources more work than we can always take on. We sell select overflow contracts to other
          trusted masonry companies. Browse what&apos;s currently available below and inquire on any that fit your crew.
        </p>

        {!contracts.length ? (
          <p className="bg-brand-stone rounded-xl p-6 mb-10">
            No contracts are listed for sale right now — check back soon.
          </p>
        ) : (
          <div className="space-y-6 mb-12">
            {contracts.map((c) => (
              <div key={c.id} className="border border-brand-stone rounded-xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <h2 className="text-xl font-bold text-brand-charcoal">{c.title}</h2>
                  {c.askingPrice != null ? (
                    <span className="text-brand-brick font-semibold">${c.askingPrice.toLocaleString()}</span>
                  ) : null}
                </div>
                {c.location ? <p className="text-sm text-brand-charcoal-light mb-4">{c.location}</p> : null}
                <ContractInquiryForm contractId={c.id} contractTitle={c.title} />
              </div>
            ))}
          </div>
        )}

        <div>
          <h2 className="text-2xl font-bold text-brand-charcoal mb-3">How It Works</h2>
          <p className="text-brand-charcoal-light leading-relaxed">
            Submit an inquiry on a contract you&apos;re interested in and All Seasons Masonry will reach out directly to
            discuss details and arrange the transfer. There&apos;s no online payment — everything is handled by phone or
            email.
          </p>
        </div>
      </div>
    </div>
  );
}
