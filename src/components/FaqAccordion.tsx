'use client';

import { useState } from 'react';
import type { Faq } from '@/payload-types';

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div>
      {faqs.map((faq) => (
        <div key={faq.id} className="border-b border-brand-stone py-4">
          <button
            type="button"
            className="w-full flex justify-between items-center text-left"
            aria-expanded={open === faq.id}
            onClick={() => setOpen(open === faq.id ? null : faq.id)}
          >
            <span className="font-semibold text-brand-charcoal">{faq.question}</span>
            <span className="text-brand-brick text-xl flex-shrink-0 ml-4">{open === faq.id ? '−' : '+'}</span>
          </button>
          {open === faq.id ? (
            <p className="mt-3 text-brand-charcoal-light leading-relaxed">{faq.answer}</p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
