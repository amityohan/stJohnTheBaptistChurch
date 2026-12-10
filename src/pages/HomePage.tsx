import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
} from 'lucide-react';
import { churchInfo } from '../data/churchInfo';
import { regularServices } from '../data/worship';
import { presbyter } from '../data/leadership';
import { ministries } from '../data/ministries';
import {
  categorizeEvents,
  formatEventDate,
  formatShortDateParts,
} from '../data/events';
import { galleryItems } from '../data/gallery';
import { usePageMeta } from '../hooks/usePageMeta';
import { Reveal } from '../components/Reveal';
import { MediaPlaceholder } from '../components/MediaPlaceholder';

export function HomePage() {
  usePageMeta({
    title: 'Home',
    description:
      'Official website of CSI St. John the Baptist Church, Mount Road, Coonoor, Tamil Nadu — Church of South India, Coimbatore Diocese. Sunday worship timings, parish history, ministries, leadership, and events.',
  });

  const { upcoming, tba } = categorizeEvents();
  const featuredEvents = [...upcoming, ...tba].slice(0, 3);

  return (
    <>
      {/* 1. Hero Section */}
      <section className="heritage-hero-surface relative overflow-hidden border-b border-gold/30 text-white">
        {churchInfo.heroImagePath && (
          <>
            <img
              src={churchInfo.heroImagePath}
              alt={churchInfo.heroImageAlt}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-navy-deep/70"
            />
          </>
        )}

        {/* Subtle architectural frame lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 border border-gold/20 sm:inset-7"
        />

        <div className="relative mx-auto flex min-h-[74vh] max-w-6xl flex-col justify-center px-6 py-24 sm:px-10 lg:min-h-[78vh] lg:py-32">
          <p className="text-xs font-medium tracking-[0.26em] text-gold uppercase sm:text-sm">
            {churchInfo.denomination} · {churchInfo.diocese}
          </p>

          <h1 className="mt-4 max-w-4xl font-serif text-4xl font-medium tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
            {churchInfo.name}
          </h1>

          <p className="font-tamil mt-3 text-lg text-gold/95 sm:text-2xl">
            {churchInfo.tamilName}
          </p>

          <p className="mt-3 flex items-center gap-2 text-sm font-medium tracking-[0.18em] text-ivory/80 uppercase">
            <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
            {churchInfo.locationShort}
          </p>

          <div className="mt-7 h-px w-20 bg-gold/75" aria-hidden="true" />

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/90 sm:text-lg">
            {churchInfo.welcomeStatement}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/about"
              className="inline-flex min-h-12 items-center gap-2.5 bg-gold px-7 py-3 text-sm font-semibold tracking-wider text-navy-deep uppercase transition-colors hover:bg-ivory"
            >
              Explore Our Church
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/worship"
              className="inline-flex min-h-12 items-center gap-2.5 border border-ivory/45 px-7 py-3 text-sm font-medium tracking-wider text-white uppercase transition-colors hover:border-gold hover:bg-white/10"
            >
              Worship Timings
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Worship Timings */}
      <section aria-labelledby="worship-timings-heading" className="border-b border-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                  Sunday Worship
                </p>
                <h2
                  id="worship-timings-heading"
                  className="mt-2 font-serif text-3xl font-medium text-navy sm:text-4xl"
                >
                  Worship Timings
                </h2>
              </div>
              <Link
                to="/worship"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-navy underline-offset-4 hover:text-gold-dark hover:underline"
              >
                Full Worship &amp; Seasonal Schedule
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {regularServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.05} className="bg-ivory p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                  {service.day}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-navy">
                  {service.name}
                </h3>
                <p className="mt-3 flex items-center gap-2 text-base font-semibold text-charcoal">
                  <Clock className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  {service.time}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About the Church */}
      <section aria-labelledby="about-church-heading" className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Our Heritage &amp; Identity
            </p>
            <h2
              id="about-church-heading"
              className="mt-2 font-serif text-3xl font-medium text-navy sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]"
            >
              A Historic Parish in the Hills of Coonoor
            </h2>
            <div className="mt-4 h-px w-14 bg-gold" aria-hidden="true" />
            <p className="mt-6 text-base leading-relaxed text-charcoal/90 sm:text-lg">
              {churchInfo.briefIntroduction}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              From the formation of the Tamil congregation in 1882 and the consecration of the
              sanctuary on Mount Road in 1894 to the dedication of the Centenary Hall in 1993,
              generations have gathered here in faith, prayer, and service across Coonoor and the
              surrounding Nilgiris.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6">
              <div>
                <dt className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                  Location
                </dt>
                <dd className="mt-1 font-serif text-xl font-medium text-navy">
                  Mount Road, Coonoor
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                  Affiliation
                </dt>
                <dd className="mt-1 font-serif text-xl font-medium text-navy">
                  CSI Coimbatore Diocese
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex min-h-12 items-center gap-2.5 border border-navy bg-navy px-6 py-3 text-sm font-medium tracking-wider text-white uppercase transition-colors hover:bg-navy-deep"
              >
                Read Our Full History
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <MediaPlaceholder
              variant="church"
              label="CSI St. John the Baptist Church Sanctuary"
              sublabel="Official exterior photograph forthcoming"
              aspectClass="aspect-[4/3]"
            />
          </Reveal>
        </div>
      </section>

      {/* 4. Presbyter's Welcome */}
      <section
        aria-labelledby="presbyter-welcome-heading"
        className="border-y border-border bg-beige-light py-20 sm:py-24"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="border border-border bg-white p-3">
              {presbyter.imagePath ? (
                <img
                  src={presbyter.imagePath}
                  alt={presbyter.imageAlt}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="aspect-square w-full object-cover object-top"
                />
              ) : (
                <MediaPlaceholder
                  variant="portrait"
                  label={presbyter.name}
                  aspectClass="aspect-square"
                />
              )}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Pastoral Leadership
            </p>
            <h2
              id="presbyter-welcome-heading"
              className="mt-2 font-serif text-3xl font-medium text-navy sm:text-4xl"
            >
              Presbyter&apos;s Welcome
            </h2>
            <p className="mt-3 font-serif text-2xl font-medium text-charcoal">
              {presbyter.name}
            </p>
            <p className="text-sm font-medium tracking-wide text-gold-dark uppercase">
              {presbyter.designation}
            </p>

            <div className="mt-5 h-px w-14 bg-gold" aria-hidden="true" />

            <p className="mt-6 text-base leading-relaxed text-charcoal/90 sm:text-lg">
              {presbyter.profile}
            </p>

            {/* Reserved space for Presbyter's personal welcome message once provided */}
            {presbyter.welcomeMessage ? (
              <blockquote className="mt-6 border-l-2 border-gold pl-5 font-serif text-xl italic leading-relaxed text-navy">
                “{presbyter.welcomeMessage}”
              </blockquote>
            ) : (
              <div className="mt-6 border-l-2 border-gold/60 bg-ivory/75 px-5 py-4">
                <p className="text-sm text-muted">
                  A personal welcome message from {presbyter.name} will be shared here soon.
                </p>
              </div>
            )}

            <div className="mt-8">
              <Link
                to="/leadership"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold tracking-wider text-navy uppercase underline-offset-4 hover:text-gold-dark hover:underline"
              >
                Meet Our Parish Leadership
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Our Ministries */}
      <section aria-labelledby="ministries-heading" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                  Fellowship &amp; Service
                </p>
                <h2
                  id="ministries-heading"
                  className="mt-2 font-serif text-3xl font-medium text-navy sm:text-4xl"
                >
                  Our Ministries
                </h2>
              </div>
              <Link
                to="/ministries"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-navy underline-offset-4 hover:text-gold-dark hover:underline"
              >
                Explore All Ministries
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ministries.map((ministry, index) => (
              <Reveal key={ministry.id} delay={index * 0.04}>
                <Link
                  to={`/ministries#${ministry.id}`}
                  className="group flex h-full flex-col justify-between border border-border bg-white p-7 transition-colors hover:border-gold"
                >
                  <div>
                    <span className="text-xs font-semibold tracking-[0.18em] text-gold-dark">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-medium text-navy group-hover:text-gold-dark">
                      {ministry.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {ministry.shortDescription}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-navy uppercase group-hover:text-gold-dark">
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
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
                <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                  Parish Calendar
                </p>
                <h2
                  id="upcoming-events-heading"
                  className="mt-2 font-serif text-3xl font-medium text-navy sm:text-4xl"
                >
                  Upcoming Events
                </h2>
              </div>
              <Link
                to="/events"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-navy underline-offset-4 hover:text-gold-dark hover:underline"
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
                          <span className="font-serif text-3xl font-semibold text-navy">
                            {dateParts.day}
                          </span>
                          <span className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                            {dateParts.month} {dateParts.year}
                          </span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2 border border-gold/50 bg-beige-light px-3.5 py-2 text-xs font-medium tracking-wide text-navy uppercase">
                          <Calendar className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                          Date to be announced
                        </div>
                      )}
                    </div>

                    <div className="sm:col-span-6">
                      <h3 className="font-serif text-2xl font-medium text-navy">
                        {event.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {event.description}
                      </p>
                    </div>

                    <div className="text-sm text-charcoal/80 sm:col-span-3 sm:text-right">
                      <p className="font-medium text-navy">{formatEventDate(event)}</p>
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
              <Link to="/events" className="text-navy underline">
                Events page
              </Link>{' '}
              for seasonal observances and past gatherings.
            </p>
          )}
        </div>
      </section>

      {/* 7. Gallery Preview */}
      <section aria-labelledby="gallery-preview-heading" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                  Parish Life
                </p>
                <h2
                  id="gallery-preview-heading"
                  className="mt-2 font-serif text-3xl font-medium text-navy sm:text-4xl"
                >
                  Gallery Preview
                </h2>
              </div>
              <Link
                to="/gallery"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-navy underline-offset-4 hover:text-gold-dark hover:underline"
              >
                Open Full Photo Gallery
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryItems.slice(0, 4).map((photo, index) => (
              <Reveal key={photo.id} delay={index * 0.05}>
                <Link
                  to="/gallery"
                  className="group block overflow-hidden border border-border bg-white"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-beige-light">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      width={photo.width}
                      height={photo.height}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="px-4 py-3 text-xs font-medium text-charcoal/90">
                    {photo.caption}
                  </p>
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
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Plan Your Visit
            </p>
            <h2
              id="visit-church-heading"
              className="mt-2 font-serif text-3xl font-medium text-navy sm:text-4xl"
            >
              Visit Our Church in Coonoor
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              Whether you are a member of our parish, new to Coonoor, or visiting the Nilgiris, we
              warmly invite you to join us for Sunday worship and fellowship.
            </p>

            <div className="mt-6 space-y-3 text-sm sm:text-base">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <address className="not-italic text-charcoal">
                  <span className="font-medium text-navy">{churchInfo.address.churchName}</span>
                  <br />
                  {churchInfo.address.line1}, {churchInfo.address.city},{' '}
                  {churchInfo.address.district}, {churchInfo.address.state} –{' '}
                  {churchInfo.address.postalCode}, {churchInfo.address.country}
                </address>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <p className="text-charcoal">
                  Sundays: 7:30 AM (First Service) · 9:30 AM (Second Service &amp; Sunday School)
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="border border-border bg-white p-7 sm:p-8">
              <h3 className="font-serif text-2xl font-medium text-navy">
                Directions &amp; Online Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Find our sanctuary on Mount Road using Google Maps, or follow parish updates and
                services on our official Facebook and YouTube channels.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={churchInfo.social.googleMaps.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 bg-navy px-5 py-3 text-sm font-medium tracking-wider text-white uppercase transition-colors hover:bg-navy-deep"
                >
                  Get Google Maps Directions
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 border border-border bg-ivory px-5 py-3 text-sm font-medium tracking-wider text-navy uppercase transition-colors hover:border-gold"
                >
                  Contact &amp; Location Details
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
