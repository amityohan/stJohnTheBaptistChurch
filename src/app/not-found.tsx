import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { churchInfo } from '@/data/churchInfo';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: `The requested page could not be found on the ${churchInfo.name}, Coonoor website.`,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
      <div className="mb-5 flex h-14 w-14 items-center justify-center border border-gold/50 bg-beige-light text-gold-dark">
        <Compass className="h-6 w-6" aria-hidden="true" />
      </div>
      <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
        Error 404
      </p>
      <h1 className="mt-3 font-serif text-4xl font-medium text-burgundy sm:text-5xl">
        Page Not Found
      </h1>
      <div className="mt-5 h-px w-14 bg-gold" aria-hidden="true" />
      <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
        The page you are looking for may have moved or is no longer available. You can return to
        our homepage or view Sunday worship timings below.
      </p>

      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center gap-2 bg-burgundy px-6 py-3 text-sm font-medium tracking-wider text-white uppercase transition-colors hover:bg-burgundy-deep"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to Home
        </Link>
        <Link
          href="/worship"
          className="inline-flex min-h-12 items-center border border-border bg-white px-6 py-3 text-sm font-medium tracking-wider text-burgundy uppercase transition-colors hover:border-gold"
        >
          Worship Timings
        </Link>
      </div>
    </section>
  );
}
