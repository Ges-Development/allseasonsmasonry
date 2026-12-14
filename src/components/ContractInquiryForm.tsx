'use client';

import { useState } from 'react';

export function ContractInquiryForm({
  contractId,
  contractTitle,
}: {
  contractId: number;
  contractTitle: string;
}) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    const form = new FormData(e.currentTarget);
    const body = Object.fromEntries(form.entries());
    const res = await fetch('/api/contract-inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, contract: contractId }),
    });
    if (!res.ok) {
      setStatus('error');
      return;
    }
    setStatus('ok');
    e.currentTarget.reset();
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="bg-brand-brick text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-brand-brick-dark"
      >
        Inquire about {contractTitle}
      </button>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 mt-2">
      <input name="companyName" required placeholder="Company name" className="w-full border border-brand-stone rounded-lg px-3 py-2" />
      <input name="contactName" placeholder="Contact name" className="w-full border border-brand-stone rounded-lg px-3 py-2" />
      <input name="email" type="email" placeholder="Email" className="w-full border border-brand-stone rounded-lg px-3 py-2" />
      <input name="phone" placeholder="Phone" className="w-full border border-brand-stone rounded-lg px-3 py-2" />
      <textarea name="message" rows={3} placeholder="Message" className="w-full border border-brand-stone rounded-lg px-3 py-2" />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="bg-brand-brick text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-brand-brick-dark disabled:opacity-60"
      >
        {status === 'loading' ? 'Sending…' : 'Submit Inquiry'}
      </button>
      {status === 'ok' ? <p className="text-green-700 text-sm">Inquiry sent. We&apos;ll follow up soon.</p> : null}
      {status === 'error' ? <p className="text-red-700 text-sm">Could not send inquiry. Try again.</p> : null}
    </form>
  );
}
