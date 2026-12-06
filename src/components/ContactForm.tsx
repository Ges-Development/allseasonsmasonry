'use client';

import { useState } from 'react';
import type { Service } from '@/payload-types';

export function ContactForm({ services }: { services: Service[] }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setError('');
    const form = new FormData(e.currentTarget);
    const body = Object.fromEntries(form.entries());
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...body, sourcePage: '/contact' }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Failed');
      setStatus('ok');
      e.currentTarget.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 bg-white rounded-xl border border-brand-stone p-6 shadow-sm">
      <div>
        <label className="block text-sm font-medium text-brand-charcoal mb-1" htmlFor="name">
          Name
        </label>
        <input id="name" name="name" required className="w-full border border-brand-stone rounded-lg px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium text-brand-charcoal mb-1" htmlFor="email">
          Email
        </label>
        <input id="email" name="email" type="email" className="w-full border border-brand-stone rounded-lg px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium text-brand-charcoal mb-1" htmlFor="phone">
          Phone
        </label>
        <input id="phone" name="phone" className="w-full border border-brand-stone rounded-lg px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium text-brand-charcoal mb-1" htmlFor="interestedService">
          Service Needed
        </label>
        <select id="interestedService" name="interestedService" className="w-full border border-brand-stone rounded-lg px-3 py-2">
          <option value="">Not sure yet</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-brand-charcoal mb-1" htmlFor="message">
          Tell us about your project
        </label>
        <textarea id="message" name="message" rows={4} className="w-full border border-brand-stone rounded-lg px-3 py-2" />
      </div>
      <button
        type="submit"
        disabled={status === 'loading'}
        className="bg-brand-brick text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-brick-dark transition-colors disabled:opacity-60"
      >
        {status === 'loading' ? 'Sending…' : 'Get a Free Quote'}
      </button>
      {status === 'ok' ? <p className="text-green-700 text-sm">Thanks — we&apos;ll be in touch shortly.</p> : null}
      {status === 'error' ? <p className="text-red-700 text-sm">{error}</p> : null}
    </form>
  );
}
