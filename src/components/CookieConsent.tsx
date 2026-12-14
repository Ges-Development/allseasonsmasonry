'use client';

import { useEffect, useState } from 'react';

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem('asm-cookie-consent')) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  function choose(value: 'accepted' | 'declined') {
    try {
      localStorage.setItem('asm-cookie-consent', value);
    } catch {
      /* ignore */
    }
    setShow(false);
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-brand-charcoal text-white p-4 shadow-lg z-50 border-t-4 border-brand-brick">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm flex-1">
          We use cookies to improve your experience and analyze site traffic. By clicking &quot;Accept&quot;, you
          consent to our use of cookies.
        </p>
        <div className="flex gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={() => choose('declined')}
            className="px-4 py-2 bg-brand-charcoal-light hover:opacity-90 rounded-lg text-sm font-medium"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose('accepted')}
            className="px-4 py-2 bg-brand-brick hover:bg-brand-brick-dark rounded-lg text-sm font-medium"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
