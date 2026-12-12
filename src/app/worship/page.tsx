import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, MapPin } from 'lucide-react';
import { churchInfo } from '@/data/churchInfo';
import {
  regularAndMonthlyGatherings,
  regularServices,
  seasonalObservances,
  specialDiocesanAndParishSundays,
} from '@/data/worship';
import { buildPageMetadata } from '@/lib/seo';
import { getBreadcrumbJsonLd } from '@/lib/structuredData';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = buildPageMetadata({
  title: 'Worship & Services',
  description:
    'Sunday worship services and church service timings in Coonoor at CSI St. John the Baptist Church: 7:30 AM & 9:30 AM Sunday services, Holy Communion, Sunday School, prayer meetings, and Christmas & Easter services.',
  path: '/worship',
});

export default function WorshipPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Worship & Services', path: '/worship' },
        ])}
      />

      <PageHero
        eyebrow="Worship & Liturgy"
        title="Worship & Services"
        subtitle="Join our congregation in Coonoor for Sunday worship, Holy Communion, traditional CSI hymns, Tamil Christian lyrics, and fellowship throughout the Christian year."
      />

      {/* Weekly Sunday Schedule */}
      <section
        aria-labelledby="sunday-schedule-heading"
        className="border-b border-border bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Weekly Gatherings
            </p>
            <h2
              id="sunday-schedule-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Sunday Worship &amp; Holy Communion
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              All regular Sunday worship services are held at our sanctuary on Mount Road, Kumaran
              Nagar, Coonoor. Visitors and families are warmly welcome.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {regularServices.map((service, index) => (
              <Reveal
                key={service.id}
                delay={index * 0.05}
                className={`border p-7 sm:p-8 ${
                  service.category === 'communion'
                    ? 'border-gold/70 bg-beige-light'
                    : 'border-border bg-ivory'
                }`}
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">
                  {service.day}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-burgundy sm:text-3xl">
                  {service.name}
                </h3>
                <p className="mt-4 inline-flex items-center gap-2.5 border border-border bg-white px-4 py-2 text-base font-semibold text-burgundy sm:text-lg">
                  <Clock className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  {service.time}
                </p>
                <p className="mt-4 text-base leading-relaxed text-charcoal/85">
                  {service.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sanctuary & Altar Showcase */}
      <section
        aria-labelledby="sanctuary-heading"
        className="border-b border-border bg-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              House of Prayer
            </p>
            <h2
              id="sanctuary-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Our Sanctuary &amp; Altar
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              A quiet, reverent space of hill-station ecclesiastical heritage adorned with Italian
              stained glass in the chancel.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {churchInfo.photos.interior.map((photo, index) => (
              <Reveal key={photo.id} delay={index * 0.05}>
                <figure className="overflow-hidden border border-border bg-white p-2.5">
                  <div className="relative aspect-[4/3] overflow-hidden bg-beige-light">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 560px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-1.5 pt-3 pb-1 text-xs font-medium text-muted">
                    {photo.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Regular & Monthly Prayer Gatherings + Special Diocesan & Parish Sundays */}
      <section aria-labelledby="special-gatherings-heading" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Parish Prayer &amp; Fellowship
            </p>
            <h2
              id="special-gatherings-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Prayer Meetings &amp; Special Worship Services
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              Beyond our regular weekly Sunday services, our parish comes together throughout the
              year for dedicated services of prayer, thanksgiving, and fellowship—uniting families
              and church wings in spiritual renewal.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="border border-border bg-white p-7 sm:p-8">
                <h3 className="font-serif text-2xl font-medium text-burgundy">
                  Regular &amp; Monthly Gatherings
                </h3>
                <div className="mt-3 h-px w-12 bg-gold" aria-hidden="true" />
                <ul className="mt-6 divide-y divide-border">
                  {regularAndMonthlyGatherings.map((item) => (
                    <li key={item.id} className="py-5 first:pt-0 last:pb-0">
                      <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                        {item.cadence}
                      </p>
                      <h4 className="mt-1 font-serif text-xl font-medium text-burgundy">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="border border-border bg-white p-7 sm:p-8">
                <h3 className="font-serif text-2xl font-medium text-burgundy">
                  Special Diocesan &amp; Parish Sundays
                </h3>
                <div className="mt-3 h-px w-12 bg-gold" aria-hidden="true" />
                <ul className="mt-6 divide-y divide-border">
                  {specialDiocesanAndParishSundays.map((item) => (
                    <li key={item.id} className="py-5 first:pt-0 last:pb-0">
                      <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                        {item.cadence}
                      </p>
                      <h4 className="mt-1 font-serif text-xl font-medium text-burgundy">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Seasonal Worship Services: Christmas & Easter */}
      <section
        aria-labelledby="seasonal-worship-heading"
        className="border-t border-border bg-beige-light py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              The Christian Year
            </p>
            <h2
              id="seasonal-worship-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Christmas &amp; Easter Services
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              Christmas and Easter are the two grandest seasons of worship, music, and fellowship
              in the life of our parish—bringing together families across generations to celebrate
              the birth and resurrection of Jesus Christ.
            </p>
          </Reveal>

          <div className="mt-12 space-y-10">
            {seasonalObservances.map((season) => (
              <Reveal key={season.id} className="border border-border bg-white p-7 sm:p-10">
                <div className="border-b border-border pb-6">
                  <p className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">
                    {season.period}
                  </p>
                  <h3 className="mt-1.5 font-serif text-3xl font-medium text-burgundy">
                    {season.season}
                  </h3>
                  <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
                    {season.overview}
                  </p>
                </div>

                <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {season.services.map((service) => (
                    <div key={service.name} className="border-l-2 border-gold/70 pl-4">
                      <h4 className="font-serif text-xl font-medium text-burgundy">{service.name}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex flex-col items-start justify-between gap-4 border border-border bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
              <div>
                <p className="font-serif text-xl font-medium text-burgundy">
                  Visiting Coonoor this Sunday?
                </p>
                <p className="mt-1 text-sm text-muted">{churchInfo.address.formatted}</p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-11 shrink-0 items-center bg-burgundy px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-burgundy-deep"
            >
              Directions &amp; Location
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
