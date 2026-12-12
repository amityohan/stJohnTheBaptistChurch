import type { Metadata } from 'next';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { churchInfo } from '@/data/churchInfo';
import { regularServices } from '@/data/worship';
import { buildPageMetadata } from '@/lib/seo';
import { getBreadcrumbJsonLd } from '@/lib/structuredData';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Us',
  description:
    'Address, telephone number (0423-2961323), church office hours, Google Maps directions, Sunday worship timings, and official Facebook & YouTube channels for CSI St. John the Baptist Church, Mount Road, Kumaran Nagar, Coonoor, Tamil Nadu – 643102.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ])}
      />

      <PageHero
        eyebrow="Visit & Connect"
        title="Contact Us"
        subtitle="We welcome parishioners, neighbours, and visitors to Coonoor. Find our church address, telephone number, office hours, directions, and official online channels below."
      />

      <section aria-labelledby="contact-details-heading" className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
          {/* Address, Phone & Office Hours */}
          <Reveal className="space-y-8 lg:col-span-7">
            <div className="border border-border bg-white p-7 sm:p-9">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                Church Address &amp; Office
              </p>
              <h2
                id="contact-details-heading"
                className="mt-2 font-serif text-3xl font-medium text-burgundy"
              >
                {churchInfo.name}
              </h2>
              <p className="font-tamil mt-1 text-sm font-medium text-[#6B21A8]">
                {churchInfo.tamilName}
              </p>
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

              <dl className="mt-7 space-y-4 border-t border-border pt-6 text-sm sm:text-base">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                      Official Church Phone
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={churchInfo.contact.phoneHref}
                        className="font-semibold text-burgundy hover:text-gold-dark hover:underline"
                      >
                        {churchInfo.contact.phone}
                      </a>
                      <span className="ml-2 text-sm text-muted">
                        ({churchInfo.contact.phoneInternational})
                      </span>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                      Church Office Working Hours
                    </dt>
                    <dd className="mt-1 space-y-0.5 text-charcoal">
                      <p>Morning: {churchInfo.contact.officeHours.morning}</p>
                      <p>Afternoon: {churchInfo.contact.officeHours.afternoon}</p>
                    </dd>
                  </div>
                </div>

                {churchInfo.contact.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                        Official Email
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={`mailto:${churchInfo.contact.email}`}
                          className="text-burgundy hover:text-gold-dark hover:underline"
                        >
                          {churchInfo.contact.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                )}
              </dl>

              <div className="mt-8">
                <a
                  href={churchInfo.social.googleMaps.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2.5 bg-burgundy px-6 py-3 text-sm font-medium tracking-wider text-white uppercase transition-colors hover:bg-burgundy-deep"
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
              <h3 className="mt-2 font-serif text-2xl font-medium text-burgundy sm:text-3xl">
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
                    <p className="mt-1.5 font-serif text-xl font-medium text-burgundy group-hover:text-gold-dark">
                      {churchInfo.social.facebook.label}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{churchInfo.social.facebook.handle}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-burgundy uppercase">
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
                    <p className="mt-1.5 font-serif text-xl font-medium text-burgundy group-hover:text-gold-dark">
                      {churchInfo.social.youtube.label}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-burgundy uppercase">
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
              <h3 className="mt-2 font-serif text-2xl font-medium text-burgundy sm:text-3xl">
                Sunday Worship Schedule
              </h3>
              <div className="mt-4 h-px w-12 bg-gold" aria-hidden="true" />

              <ul className="mt-6 divide-y divide-border">
                {regularServices.map((service) => (
                  <li key={service.id} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-xs font-semibold tracking-[0.14em] text-gold-dark uppercase">
                      {service.day}
                    </p>
                    <p className="mt-1 font-serif text-xl font-medium text-burgundy">{service.name}</p>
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
