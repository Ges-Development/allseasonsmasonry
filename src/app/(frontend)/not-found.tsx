import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-32 px-4 text-center">
      <h1 className="text-6xl font-bold text-brand-charcoal mb-4">404</h1>
      <p className="text-brand-charcoal-light text-lg mb-8">We couldn&apos;t find the page you&apos;re looking for.</p>
      <Link href="/" className="bg-brand-brick text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-brick-dark">
        Back to Home
      </Link>
    </div>
  );
}
