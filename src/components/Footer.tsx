import { Link } from 'react-router-dom';
import { ExternalLink, MapPin } from 'lucide-react';
import { churchInfo, navigationLinks } from '../data/churchInfo';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const hasContactDetails = Boolean(
    churchInfo.contact.phone || churchInfo.contact.email || churchInfo.contact.officeHours,
  );

  return (
    <footer className="border-t border-gold/30 bg-navy text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Parish Identity */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">
              {churchInfo.denomination} · {churchInfo.diocese}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-white sm:text-3xl">
              {churchInfo.name}
            </h2>
            <p className="font-tamil mt-1.5 text-sm text-gold/90">{churchInfo.tamilName}</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/80">
              {churchInfo.welcomeStatement}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-medium text-white">Navigation</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {navigationLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-block py-0.5 text-ivory/80 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Online Presence */}
          <div className="lg:col-span-4">
            <h3 className="font-serif text-lg font-medium text-white">Visit & Connect</h3>
            <address className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-ivory/80 not-italic">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {churchInfo.address.line1},<br />
                {churchInfo.address.city}, {churchInfo.address.district},<br />
                {churchInfo.address.state} – {churchInfo.address.postalCode},{' '}
                {churchInfo.address.country}
              </span>
            </address>

            {/* Gracefully rendered once official contact details are confirmed */}
            {hasContactDetails && (
              <div className="mt-4 space-y-1 text-sm text-ivory/80">
                {churchInfo.contact.phone && <p>Phone: {churchInfo.contact.phone}</p>}
                {churchInfo.contact.email && <p>Email: {churchInfo.contact.email}</p>}
                {churchInfo.contact.officeHours && (
                  <p>Office Hours: {churchInfo.contact.officeHours}</p>
                )}
              </div>
            )}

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
            {churchInfo.denomination} · {churchInfo.diocese}
          </p>
        </div>
      </div>
    </footer>
  );
}
