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
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const form = new FormData(e.currentTarget);
    const body = Object.fromEntries(form.entries());
    if (!String(body.email || '').trim() && !String(body.phone || '').trim()) {
      setStatus('error');
      setError('Email or phone is required');
      return;
    }
    setStatus('loading');
    try {
      const res = await fetch('/api/contract-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...body, contract: contractId }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Could not send inquiry');
      }
      setStatus('ok');
      e.currentTarget.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Could not send inquiry. Try again.');
    }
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
      {status === 'error' ? <p className="text-red-700 text-sm">{error || 'Could not send inquiry. Try again.'}</p> : null}
    </form>
  );
}
