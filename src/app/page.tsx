import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { churchInfo, getChurchAgeYears } from '@/data/churchInfo';
import { regularServices } from '@/data/worship';
import { presbyter, presbyterWelcomeMessage } from '@/data/leadership';
import { ministries } from '@/data/ministries';
import { categorizeEvents, formatEventDate, formatShortDateParts } from '@/data/events';
import { galleryItems } from '@/data/gallery';
import { buildPageMetadata } from '@/lib/seo';
import { Reveal } from '@/components/Reveal';

/** Revalidate hourly so the Upcoming Events preview stays accurate over time */
export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: 'CSI St. John the Baptist Church, Coonoor — Official Website',
  description:
    'Welcome to CSI St. John the Baptist Church, Mount Road, Coonoor, Tamil Nadu — established in 1893 under the Church of South India (Coimbatore Diocese). View Sunday worship timings in Coonoor, parish history, ministries, leadership, and upcoming events.',
  path: '/',
});

export default function HomePage() {
  const { upcoming, tba } = categorizeEvents();
  const featuredEvents = [...upcoming, ...tba].slice(0, 3);
  const churchAge = getChurchAgeYears();
  const aboutExteriorPhoto = churchInfo.photos.exterior[2];
  const visitExteriorPhoto = churchInfo.photos.exterior[1];

  const previewPhotos = [
    churchInfo.photos.exterior[1],
    churchInfo.photos.interior[0],
    galleryItems.find((item) => item.id === 'choir-group') ?? galleryItems[0],
    galleryItems.find((item) => item.id === 'sunday-school-01') ?? galleryItems[1],
  ];

  return (
    <>
      {/* 1. Natural, Un-tinted Hero Section Featuring Actual Church Exterior Photograph */}
      <section className="relative overflow-hidden border-b border-gold/40 bg-charcoal text-white">
        <Image
          src={churchInfo.heroImagePath}
          alt={churchInfo.heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center] sm:object-center"
        />
        {/* Minimal neutral dark scrim — preserves the natural yellow walls, red roof, greenery, and blue sky */}
        <div aria-hidden="true" className="absolute inset-0 bg-black/28" />

        <div className="relative mx-auto flex min-h-[76vh] max-w-6xl flex-col justify-end px-6 pt-24 pb-14 sm:px-10 sm:pb-16 lg:min-h-[84vh] lg:pb-20">
          <div className="max-w-3xl [text-shadow:0_2px_10px_rgba(0,0,0,0.65)]">
            <p className="text-xs font-semibold tracking-[0.22em] text-ivory uppercase sm:text-sm">
              Established in {churchInfo.establishedYear} · Coonoor, The Nilgiris
            </p>

            <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
              {churchInfo.name}
            </h1>

            <p className="font-tamil mt-3 text-lg font-medium text-ivory sm:text-2xl">
              {churchInfo.tamilName}
            </p>

            <div className="mt-5 h-px w-20 bg-gold" aria-hidden="true" />

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
              {churchInfo.welcomeStatement}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/about"
              className="inline-flex min-h-12 items-center gap-2.5 bg-burgundy px-7 py-3 text-sm font-semibold tracking-wider text-white uppercase transition-colors hover:bg-burgundy-deep"
            >
              Explore Our Church
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/worship"
              className="inline-flex min-h-12 items-center gap-2.5 border border-white/85 bg-black/35 px-7 py-3 text-sm font-medium tracking-wider text-white uppercase transition-colors hover:border-gold hover:bg-black/55"
            >
              Worship Timings
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Worship Timings */}
      <section
        aria-labelledby="worship-timings-heading"
        className="border-b border-border bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
                  Sunday Worship in Coonoor
                </p>
                <h2
                  id="worship-timings-heading"
                  className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
                >
                  Worship Timings
                </h2>
              </div>
              <Link
                href="/worship"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-burgundy underline-offset-4 hover:text-burgundy-light hover:underline"
              >
                Full Worship &amp; Seasonal Schedule
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {regularServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.05} className="bg-ivory p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.14em] text-gold-dark uppercase">
                  {service.day}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-burgundy">
                  {service.name}
                </h3>
                <p className="mt-3 flex items-center gap-2 text-base font-semibold text-charcoal">
                  <Clock className="h-4 w-4 shrink-0 text-burgundy" aria-hidden="true" />
                  {service.time}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. A Message from Our Presbyter — Editorial Layout */}
      <section
        aria-labelledby="presbyter-welcome-heading"
        className="border-b border-border bg-ivory py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <div className="border border-border bg-white p-3">
                <Image
                  src={presbyter.imagePath}
                  alt={presbyter.imageAlt}
                  width={1024}
                  height={1024}
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="aspect-square w-full object-cover object-top"
                />
              </div>
              <div className="mt-4 text-center lg:text-left">
                <p className="font-serif text-2xl font-medium text-burgundy">{presbyter.name}</p>
                <p className="mt-0.5 text-sm text-muted">
                  Presbyter · Diocesan Chairman
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
                Pastoral Welcome
              </p>
              <h2
                id="presbyter-welcome-heading"
                className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
              >
                A Message from Our Presbyter
              </h2>
              <div className="mt-4 h-px w-16 bg-gold" aria-hidden="true" />

              <div className="mt-7 max-w-2xl space-y-5 text-base leading-relaxed text-charcoal sm:text-[1.0625rem] sm:leading-8">
                <p className="font-serif text-xl font-medium text-burgundy sm:text-2xl">
                  {presbyterWelcomeMessage.greeting}
                </p>
                {presbyterWelcomeMessage.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <p className="font-serif text-lg italic text-burgundy">
                  {presbyterWelcomeMessage.closing}
                </p>
                <p className="mt-3 font-serif text-2xl font-semibold text-burgundy">
                  {presbyterWelcomeMessage.signOffName}
                </p>
                <p className="text-sm font-medium text-charcoal">
                  {presbyterWelcomeMessage.signOffRole}
                </p>
                <p className="text-sm text-muted">{presbyterWelcomeMessage.signOffChurch}</p>
              </div>

              <div className="mt-7">
                <Link
                  href="/leadership"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold tracking-wider text-burgundy uppercase underline-offset-4 hover:text-burgundy-light hover:underline"
                >
                  Meet Our Diocesan &amp; Parish Leadership
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. About the Church */}
      <section aria-labelledby="about-church-heading" className="border-b border-border bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Established in {churchInfo.establishedYear} · {churchAge} Years of Witness
            </p>
            <h2
              id="about-church-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]"
            >
              A Historic CSI Church in the Hills of Coonoor
            </h2>
            <div className="mt-4 h-px w-14 bg-gold" aria-hidden="true" />
            <p className="mt-6 text-base leading-relaxed text-charcoal sm:text-lg">
              {churchInfo.briefIntroduction}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              From the formation of the Tamil congregation in 1882, official establishment and
              laying of the foundation stone in 1893, and consecration in 1894 to the dedication of
              the Centenary Hall in 1993, generations have gathered here in faith, prayer, and
              service across Coonoor and the surrounding Nilgiris.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6">
              <div>
                <dt className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                  Established
                </dt>
                <dd className="mt-1 font-serif text-xl font-medium text-burgundy">
                  {churchInfo.establishedYear}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                  Affiliation
                </dt>
                <dd className="mt-1 font-serif text-xl font-medium text-burgundy">
                  CSI Coimbatore Diocese
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center gap-2.5 bg-burgundy px-6 py-3 text-sm font-medium tracking-wider text-white uppercase transition-colors hover:bg-burgundy-deep"
              >
                Read Our Full History
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <figure className="border border-border bg-ivory p-2.5">
              <div className="relative aspect-[4/3] overflow-hidden bg-beige-light">
                <Image
                  src={aboutExteriorPhoto.src}
                  alt={aboutExteriorPhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-2 pt-3 pb-1 text-xs font-medium text-muted">
                {aboutExteriorPhoto.caption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 5. Our Ministries — Consistent, Single-Line Headings */}
      <section aria-labelledby="ministries-heading" className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
                  Fellowship &amp; Service
                </p>
                <h2
                  id="ministries-heading"
                  className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
                >
                  Our Ministries
                </h2>
              </div>
              <Link
                href="/ministries"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-burgundy underline-offset-4 hover:text-burgundy-light hover:underline"
              >
                Explore All Ministries
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* 1 col mobile, 2 cols tablet, 3 cols desktop — ample room so every ministry heading stays on a single line */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ministries.map((ministry, index) => (
              <Reveal key={ministry.id} delay={index * 0.04} className="h-full">
                <Link
                  href={`/ministries#${ministry.id}`}
                  className="group flex h-full flex-col justify-between border border-border bg-white p-6 transition-colors hover:border-burgundy xl:p-7"
                >
                  <div>
                    <span className="text-xs font-semibold tracking-[0.16em] text-gold-dark">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-2.5 font-serif text-[1.35rem] leading-snug font-semibold text-burgundy transition-colors group-hover:text-burgundy-light md:whitespace-nowrap lg:text-[1.22rem] xl:text-[1.35rem]">
                      {ministry.name}
                    </h3>
                    <div className="mt-3 h-px w-8 bg-gold/70" aria-hidden="true" />
                    <p className="mt-3.5 text-sm leading-relaxed text-muted">
                      {ministry.shortDescription}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-burgundy uppercase group-hover:text-burgundy-light">
                    Learn More
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Upcoming Events */}
      <section
        aria-labelledby="upcoming-events-heading"
        className="border-y border-border bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
                  Parish Calendar
                </p>
                <h2
                  id="upcoming-events-heading"
                  className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
                >
                  Upcoming Events
                </h2>
              </div>
              <Link
                href="/events"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-burgundy underline-offset-4 hover:text-burgundy-light hover:underline"
              >
                View All Events &amp; Seasons
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {featuredEvents.length > 0 ? (
            <div className="mt-8 divide-y divide-border border-b border-border">
              {featuredEvents.map((event) => {
                const dateParts = formatShortDateParts(event.date);
                return (
                  <Reveal
                    key={event.id}
                    className="grid gap-4 py-6 sm:grid-cols-12 sm:items-center sm:gap-6"
                  >
                    <div className="sm:col-span-3">
                      {dateParts ? (
                        <div className="inline-flex items-baseline gap-2.5 border border-border bg-ivory px-4 py-2.5">
                          <span className="font-serif text-3xl font-semibold text-burgundy">
                            {dateParts.day}
                          </span>
                          <span className="text-xs font-semibold tracking-[0.14em] text-gold-dark uppercase">
                            {dateParts.month} {dateParts.year}
                          </span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2 border border-gold/60 bg-beige-light px-3.5 py-2 text-xs font-medium tracking-wide text-burgundy uppercase">
                          <Calendar className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                          Date to be announced
                        </div>
                      )}
                    </div>

                    <div className="sm:col-span-6">
                      <h3 className="font-serif text-2xl font-medium text-burgundy">
                        {event.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {event.description}
                      </p>
                    </div>

                    <div className="text-sm text-charcoal sm:col-span-3 sm:text-right">
                      <p className="font-medium text-burgundy">{formatEventDate(event)}</p>
                      {event.time && <p className="mt-1 text-muted">{event.time}</p>}
                      {event.venue && <p className="mt-0.5 text-xs text-muted">{event.venue}</p>}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <p className="mt-8 text-base text-muted">
              Upcoming parish services and seasonal programs will be announced soon. View our{' '}
              <Link href="/events" className="text-burgundy underline">
                Events page
              </Link>{' '}
              for seasonal observances and past gatherings.
            </p>
          )}
        </div>
      </section>

      {/* 7. Gallery Preview */}
      <section aria-labelledby="gallery-preview-heading" className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
                  Parish Life
                </p>
                <h2
                  id="gallery-preview-heading"
                  className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
                >
                  Gallery Preview
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-burgundy underline-offset-4 hover:text-burgundy-light hover:underline"
              >
                Open Full Photo Gallery
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {previewPhotos.map((photo, index) => (
              <Reveal key={photo.id} delay={index * 0.05}>
                <Link
                  href="/gallery"
                  className="group block overflow-hidden border border-border bg-white"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-beige-light">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="px-4 py-3 text-xs font-medium text-charcoal">{photo.caption}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Visit Our Church */}
      <section
        aria-labelledby="visit-church-heading"
        className="border-t border-border bg-beige-light py-20 sm:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Plan Your Visit
            </p>
            <h2
              id="visit-church-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Visit Our Church in Coonoor
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              Whether you are a member of our parish, new to Coonoor, or visiting the Nilgiris, we
              warmly invite you to join us for Sunday worship and fellowship.
            </p>

            <div className="mt-6 space-y-3.5 text-sm sm:text-base">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
                <address className="not-italic text-charcoal">
                  <span className="font-medium text-burgundy">{churchInfo.address.churchName}</span>
                  <br />
                  {churchInfo.address.line1}, {churchInfo.address.city},{' '}
                  {churchInfo.address.district}, {churchInfo.address.state} –{' '}
                  {churchInfo.address.postalCode}, {churchInfo.address.country}
                </address>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
                <a
                  href={churchInfo.contact.phoneHref}
                  className="font-medium text-burgundy hover:text-burgundy-light hover:underline"
                >
                  {churchInfo.contact.phone}
                </a>
                <span className="text-xs text-muted">
                  ({churchInfo.contact.phoneInternational})
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
                <div className="text-charcoal">
                  <p>
                    Sundays: 7:30 AM (First Service) · 9:30 AM (Second Service &amp; Sunday School)
                  </p>
                  <p className="mt-1 text-xs text-muted sm:text-sm">
                    Office Hours — Morning: {churchInfo.contact.officeHours.morning} · Afternoon:{' '}
                    {churchInfo.contact.officeHours.afternoon}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={churchInfo.social.googleMaps.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 bg-burgundy px-6 py-3 text-sm font-medium tracking-wider text-white uppercase transition-colors hover:bg-burgundy-deep"
              >
                Get Google Maps Directions
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center gap-2 border border-border bg-white px-6 py-3 text-sm font-medium tracking-wider text-burgundy uppercase transition-colors hover:border-burgundy"
              >
                Contact Details
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <figure className="border border-border bg-white p-2.5">
              <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                <Image
                  src={visitExteriorPhoto.src}
                  alt={visitExteriorPhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-2 pt-3 pb-1 text-xs font-medium text-muted">
                {visitExteriorPhoto.caption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
    </>
  );
}
