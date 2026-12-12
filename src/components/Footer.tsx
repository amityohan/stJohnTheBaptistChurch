import Link from 'next/link';
import Image from 'next/image';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { churchInfo, navigationLinks } from '@/data/churchInfo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/30 bg-burgundy text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Parish Identity with Primary Church Logo & Secondary Diocese Logo */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold/60 bg-white p-1">
                <Image
                  src={churchInfo.logoPath}
                  alt={`${churchInfo.name} official logo`}
                  width={64}
                  height={64}
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">
                  Established {churchInfo.establishedYear}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-medium text-white sm:text-[1.7rem] sm:leading-tight">
                  {churchInfo.name}
                </h2>
                <p className="font-tamil mt-1 text-sm font-medium text-[#D8B4FE]">
                  {churchInfo.tamilName}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/80">
              {churchInfo.welcomeStatement}
            </p>

            {/* Secondary CSI Coimbatore Diocese Affiliation Badge */}
            <div className="mt-5 inline-flex items-center gap-3 border border-ivory/15 bg-burgundy-deep/50 px-3.5 py-2.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5">
                <Image
                  src={churchInfo.dioceseLogoPath}
                  alt="CSI Coimbatore Diocese official logo"
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </span>
              <div className="text-xs leading-snug">
                <p className="font-medium text-white">{churchInfo.denomination}</p>
                <p className="text-ivory/75">{churchInfo.diocese}</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-medium text-white">Navigation</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {navigationLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className="inline-block py-0.5 text-ivory/80 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location, Phone, Office Hours & Online Presence */}
          <div className="lg:col-span-4">
            <h3 className="font-serif text-lg font-medium text-white">Visit &amp; Connect</h3>
            <address className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-ivory/80 not-italic">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {churchInfo.address.line1},<br />
                {churchInfo.address.city}, {churchInfo.address.district},<br />
                {churchInfo.address.state} – {churchInfo.address.postalCode},{' '}
                {churchInfo.address.country}
              </span>
            </address>

            <div className="mt-4 space-y-2.5 text-sm text-ivory/85">
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={churchInfo.contact.phoneHref}
                  className="transition-colors hover:text-gold hover:underline"
                >
                  {churchInfo.contact.phone}
                </a>
                <span className="text-xs text-ivory/60">
                  ({churchInfo.contact.phoneInternational})
                </span>
              </p>

              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div className="text-xs leading-relaxed text-ivory/80">
                  <p className="font-medium text-ivory">Church Office Hours</p>
                  <p>Morning: {churchInfo.contact.officeHours.morning}</p>
                  <p>Afternoon: {churchInfo.contact.officeHours.afternoon}</p>
                </div>
              </div>

              {churchInfo.contact.email && (
                <p className="text-ivory/80">
                  Email:{' '}
                  <a
                    href={`mailto:${churchInfo.contact.email}`}
                    className="hover:text-gold hover:underline"
                  >
                    {churchInfo.contact.email}
                  </a>
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={churchInfo.social.googleMaps.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 border border-gold/45 px-3.5 py-1.5 text-xs font-medium tracking-wider text-ivory uppercase transition-colors hover:border-gold hover:bg-gold/15"
              >
                Directions
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={churchInfo.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 border border-ivory/25 px-3.5 py-1.5 text-xs font-medium tracking-wider text-ivory uppercase transition-colors hover:border-gold hover:text-gold"
              >
                Facebook
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={churchInfo.social.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 border border-ivory/25 px-3.5 py-1.5 text-xs font-medium tracking-wider text-ivory uppercase transition-colors hover:border-gold hover:text-gold"
              >
                YouTube
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-ivory/15 pt-6 text-xs text-ivory/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {churchInfo.name}, Coonoor. All rights reserved.
          </p>
          <p>
            {churchInfo.denomination} · {churchInfo.diocese} · Est. {churchInfo.establishedYear}
          </p>
        </div>
      </div>
    </footer>
  );
}
