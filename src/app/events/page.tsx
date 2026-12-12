import type { Metadata } from 'next';
import { Calendar, Clock, MapPin } from 'lucide-react';
import {
  categorizeEvents,
  churchEvents,
  formatEventDate,
  formatShortDateParts,
  type ChurchEvent,
} from '@/data/events';
import {
  regularAndMonthlyGatherings,
  seasonalObservances,
  specialDiocesanAndParishSundays,
} from '@/data/worship';
import { buildPageMetadata } from '@/lib/seo';
import { getBreadcrumbJsonLd, getEventsJsonLd } from '@/lib/structuredData';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';

/** Revalidate hourly so upcoming vs. past event classification remains accurate */
export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: 'Events & Programs',
  description:
    'Upcoming church events, past gatherings, Christmas and Easter celebrations, and special worship services at CSI St. John the Baptist Church, Coonoor.',
  path: '/events',
});

function EventRow({ event, muted = false }: { event: ChurchEvent; muted?: boolean }) {
  const dateParts = formatShortDateParts(event.date);

  return (
    <article
      className={`grid gap-5 border border-border p-6 sm:grid-cols-12 sm:items-center sm:p-7 ${
        muted ? 'bg-ivory/70' : 'bg-white'
      }`}
    >
      <div className="sm:col-span-3">
        {dateParts ? (
          <div
            className={`inline-flex items-baseline gap-2.5 border px-4 py-2.5 ${
              muted ? 'border-border bg-beige-light/70' : 'border-gold/60 bg-ivory'
            }`}
          >
            <span className="font-serif text-3xl font-semibold text-burgundy">{dateParts.day}</span>
            <span className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
              {dateParts.month} {dateParts.year}
            </span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 border border-gold/60 bg-beige-light px-3.5 py-2 text-xs font-semibold tracking-wide text-burgundy uppercase">
            <Calendar className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            Date to be announced
          </div>
        )}
      </div>

      <div className="sm:col-span-6">
        <h3 className="font-serif text-2xl font-medium text-burgundy">{event.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{event.description}</p>
      </div>

      <div className="space-y-1.5 text-sm text-charcoal/85 sm:col-span-3 sm:text-right">
        <p className="font-medium text-burgundy">{formatEventDate(event)}</p>
        {event.time && (
          <p className="inline-flex items-center gap-1.5 text-muted sm:justify-end">
            <Clock className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            {event.time}
          </p>
        )}
        {event.venue && (
          <p className="inline-flex items-center gap-1.5 text-xs text-muted sm:justify-end">
            <MapPin className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            {event.venue}
          </p>
        )}
      </div>
    </article>
  );
}

export default function EventsPage() {
  const { upcoming, tba, past } = categorizeEvents();
  const upcomingAndTba = [...upcoming, ...tba];

  const eventSchemas = getEventsJsonLd(churchEvents);

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Events', path: '/events' },
          ]),
          ...eventSchemas,
        ]}
      />

      <PageHero
        eyebrow="Parish Calendar"
        title="Events & Programs"
        subtitle="Gatherings, seasonal celebrations, and special worship services uniting our congregation in faith, thanksgiving, and fellowship."
      />

      {/* 1. Upcoming Events */}
      <section
        aria-labelledby="upcoming-heading"
        className="border-b border-border bg-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Coming Up
            </p>
            <h2
              id="upcoming-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Upcoming Parish Events
            </h2>
          </Reveal>

          {upcomingAndTba.length > 0 ? (
            <div className="mt-8 space-y-4">
              {upcomingAndTba.map((event) => (
                <Reveal key={event.id}>
                  <EventRow event={event} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-6 border border-border bg-white p-6 text-base text-muted">
              New upcoming event dates will be published here once announced by the parish office.
            </p>
          )}
        </div>
      </section>

      {/* 2. Past Events */}
      {past.length > 0 && (
        <section
          aria-labelledby="past-events-heading"
          className="border-b border-border bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.22em] text-muted uppercase">
                Archive
              </p>
              <h2
                id="past-events-heading"
                className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
              >
                Recent &amp; Past Events
              </h2>
            </Reveal>

            <div className="mt-8 space-y-4">
              {past.map((event) => (
                <Reveal key={event.id}>
                  <EventRow event={event} muted />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Christmas & Lent/Easter Celebrations */}
      <section
        aria-labelledby="seasonal-celebrations-heading"
        className="border-b border-border bg-beige-light py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Major Christian Seasons
            </p>
            <h2
              id="seasonal-celebrations-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Christmas, Lent &amp; Easter Celebrations
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {seasonalObservances.map((season) => (
              <Reveal key={season.id} className="border border-border bg-white p-7 sm:p-9">
                <p className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">
                  {season.period}
                </p>
                <h3 className="mt-1.5 font-serif text-3xl font-medium text-burgundy">
                  {season.season}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {season.overview}
                </p>

                <ul className="mt-6 space-y-4 border-t border-border pt-6">
                  {season.services.map((item) => (
                    <li key={item.name}>
                      <h4 className="font-serif text-xl font-medium text-burgundy">{item.name}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Special Worship Services & Annual Church Gatherings */}
      <section aria-labelledby="annual-gatherings-heading" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Throughout the Year
            </p>
            <h2
              id="annual-gatherings-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Special Worship Services &amp; Annual Gatherings
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...specialDiocesanAndParishSundays, ...regularAndMonthlyGatherings].map((item) => (
              <Reveal key={item.id} className="border border-border bg-ivory p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                  {item.cadence}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-burgundy">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
