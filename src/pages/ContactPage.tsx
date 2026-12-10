import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { churchInfo } from '../data/churchInfo';
import { regularServices } from '../data/worship';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export function ContactPage() {
  usePageMeta({
    title: 'Contact Us',
    description:
      'Location, postal address, Google Maps directions, Sunday worship timings, and official Facebook & YouTube channels of CSI St. John the Baptist Church, Coonoor.',
  });

  const hasOfficeContact = Boolean(
    churchInfo.contact.phone || churchInfo.contact.email || churchInfo.contact.officeHours,
  );

  return (
    <>
      <PageHero
        eyebrow="Visit & Connect"
        title="Contact Us"
        subtitle="We welcome parishioners, neighbours, and visitors to Coonoor. Find our church address, directions, worship schedule, and official online channels below."
      />

      <section aria-labelledby="contact-details-heading" className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
          {/* Address & Contact Information */}
          <Reveal className="space-y-8 lg:col-span-7">
            <div className="border border-border bg-white p-7 sm:p-9">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                Church Address
              </p>
              <h2
                id="contact-details-heading"
                className="mt-2 font-serif text-3xl font-medium text-navy"
              >
                {churchInfo.name}
              </h2>
              <p className="font-tamil mt-1 text-sm text-muted">{churchInfo.tamilName}</p>
              <div className="mt-4 h-px w-14 bg-gold" aria-hidden="true" />

              <address className="mt-6 flex items-start gap-3 text-base leading-relaxed text-charcoal not-italic">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <p>{churchInfo.address.churchName},</p>
                  <p>{churchInfo.address.line1},</p>
                  <p>
                    {churchInfo.address.city}, {churchInfo.address.district},
                  </p>
                  <p>
                    {churchInfo.address.state} – {churchInfo.address.postalCode},{' '}
                    {churchInfo.address.country}.
                  </p>
                </div>
              </address>

              {/* Gracefully shown only once confirmed by church administration */}
              {hasOfficeContact && (
                <dl className="mt-7 space-y-3 border-t border-border pt-6 text-sm sm:text-base">
                  {churchInfo.contact.phone && (
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                      <dt className="sr-only">Phone Number</dt>
                      <dd>
                        <a
                          href={`tel:${churchInfo.contact.phone}`}
                          className="text-navy hover:text-gold-dark hover:underline"
                        >
                          {churchInfo.contact.phone}
                        </a>
                      </dd>
                    </div>
                  )}
                  {churchInfo.contact.email && (
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                      <dt className="sr-only">Email Address</dt>
                      <dd>
                        <a
                          href={`mailto:${churchInfo.contact.email}`}
                          className="text-navy hover:text-gold-dark hover:underline"
                        >
                          {churchInfo.contact.email}
                        </a>
                      </dd>
                    </div>
                  )}
                  {churchInfo.contact.officeHours && (
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                      <dt className="font-medium text-navy">Office Hours:</dt>
                      <dd className="text-charcoal">{churchInfo.contact.officeHours}</dd>
                    </div>
                  )}
                </dl>
              )}

              <div className="mt-8">
                <a
                  href={churchInfo.social.googleMaps.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2.5 bg-navy px-6 py-3 text-sm font-medium tracking-wider text-white uppercase transition-colors hover:bg-navy-deep"
                >
                  Open in Google Maps
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Official Online Presence */}
            <div className="border border-border bg-white p-7 sm:p-9">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                Online Presence
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-navy sm:text-3xl">
                Official Church Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Follow parish announcements, seasonal programs, and worship recordings through our
                official social media channels.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <a
                  href={churchInfo.social.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border border-border bg-ivory p-5 transition-colors hover:border-gold"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                      Facebook Page
                    </p>
                    <p className="mt-1.5 font-serif text-xl font-medium text-navy group-hover:text-gold-dark">
                      {churchInfo.social.facebook.label}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{churchInfo.social.facebook.handle}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-navy uppercase">
                    Visit Facebook
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>

                <a
                  href={churchInfo.social.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border border-border bg-ivory p-5 transition-colors hover:border-gold"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                      YouTube Channel
                    </p>
                    <p className="mt-1.5 font-serif text-xl font-medium text-navy group-hover:text-gold-dark">
                      {churchInfo.social.youtube.label}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-navy uppercase">
                    Visit YouTube
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Worship Timings Quick Reference Sidebar */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="border border-border bg-beige-light p-7 sm:p-9">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                Join Us for Worship
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-navy sm:text-3xl">
                Sunday Worship Schedule
              </h3>
              <div className="mt-4 h-px w-12 bg-gold" aria-hidden="true" />

              <ul className="mt-6 divide-y divide-border">
                {regularServices.map((service) => (
                  <li key={service.id} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-xs font-semibold tracking-[0.14em] text-gold-dark uppercase">
                      {service.day}
                    </p>
                    <p className="mt-1 font-serif text-xl font-medium text-navy">{service.name}</p>
                    <p className="mt-1 text-sm font-medium text-charcoal">{service.time}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-border pt-6 text-sm leading-relaxed text-muted">
                <p>
                  Located on Mount Road in Kumaran Nagar, near the heart of Coonoor town. All
                  parishioners, new residents, and visitors to the Nilgiris are warmly welcome.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
