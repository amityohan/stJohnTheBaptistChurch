import type { Metadata } from 'next';
import Image from 'next/image';
import { churchInfo, getChurchAgeYears } from '@/data/churchInfo';
import {
  architecturalHighlights,
  centenaryHallInfo,
  historyIntro,
  historySections,
  timelineMilestones,
} from '@/data/history';
import { buildPageMetadata } from '@/lib/seo';
import { getBreadcrumbJsonLd } from '@/lib/structuredData';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { MediaPlaceholder } from '@/components/MediaPlaceholder';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Us',
  description:
    'Explore the history and heritage of CSI St. John the Baptist Church, Coonoor — established in 1893, one of the historic churches in the Nilgiris under the Church of South India Coimbatore Diocese.',
  path: '/about',
});

export default function AboutPage() {
  const churchAge = getChurchAgeYears();
  const historicalPhoto = churchInfo.photos.historical;
  const presentDayPhoto = churchInfo.photos.exterior[1];
  const interiorPhotoOne = churchInfo.photos.interior[0];
  const interiorPhotoTwo = churchInfo.photos.interior[1];

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />

      <PageHero
        eyebrow={`About Our Parish · Est. ${churchInfo.establishedYear}`}
        title="Heritage, Faith & Community"
        tamilSubtitle={churchInfo.tamilName}
        subtitle={historyIntro}
      />

      {/* Denomination & Parish Identity */}
      <section
        aria-labelledby="identity-heading"
        className="border-b border-border bg-white py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Parish Identity · {churchAge} Years Since Establishment
            </p>
            <h2
              id="identity-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Rooted in the Nilgiris, United in Christ
            </h2>
            <div className="mt-4 h-px w-14 bg-gold" aria-hidden="true" />
            <p className="mt-6 text-base leading-relaxed text-charcoal/90 sm:text-lg">
              {churchInfo.briefIntroduction}
            </p>

            {/* Diocesan Affiliation Block with Official Diocese Logo */}
            <div className="mt-7 flex items-center gap-4 border border-border bg-ivory p-4 sm:p-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold/50 bg-white p-1">
                <Image
                  src={churchInfo.dioceseLogoPath}
                  alt="CSI Coimbatore Diocese official logo"
                  width={56}
                  height={56}
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                  Diocesan Affiliation
                </p>
                <p className="mt-0.5 font-serif text-xl font-medium text-burgundy">
                  {churchInfo.denomination} — {churchInfo.diocese}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <dl className="divide-y divide-border border border-border bg-ivory">
              <div className="px-6 py-4">
                <dt className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                  Official Name
                </dt>
                <dd className="mt-1 font-serif text-xl font-medium text-burgundy">
                  {churchInfo.name}
                </dd>
                <dd className="font-tamil mt-0.5 text-sm font-medium text-[#6B21A8]">
                  {churchInfo.tamilName}
                </dd>
              </div>
              <div className="px-6 py-4">
                <dt className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                  Established
                </dt>
                <dd className="mt-1 text-base font-medium text-charcoal">
                  {churchInfo.establishedYear} ({churchAge} years)
                </dd>
              </div>
              <div className="px-6 py-4">
                <dt className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                  Denomination &amp; Diocese
                </dt>
                <dd className="mt-1 text-base font-medium text-charcoal">
                  {churchInfo.denomination}, {churchInfo.diocese}
                </dd>
              </div>
              <div className="px-6 py-4">
                <dt className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                  Location
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-charcoal">
                  {churchInfo.address.line1}, {churchInfo.address.city},{' '}
                  {churchInfo.address.district}, {churchInfo.address.state} –{' '}
                  {churchInfo.address.postalCode}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Our Church Through the Years — Historical vs. Present-day */}
      <section
        aria-labelledby="through-the-years-heading"
        className="border-b border-border bg-beige-light py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Living Heritage
            </p>
            <h2
              id="through-the-years-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Our Church Through the Years
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              From its earlier white-washed walls and tiled roofing to the welcoming yellow
              hill-station sanctuary standing on Mount Road today.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <Reveal>
              <figure className="overflow-hidden border border-border bg-white p-3">
                <div className="relative aspect-[16/10] overflow-hidden bg-ivory">
                  <Image
                    src={historicalPhoto.src}
                    alt={historicalPhoto.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-2 pt-3.5 pb-1">
                  <p className="font-serif text-xl font-medium text-burgundy">
                    Historical view of St. John the Baptist Church
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    Earlier white exterior with traditional tiled roofing
                  </p>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.08}>
              <figure className="overflow-hidden border border-border bg-white p-3">
                <div className="relative aspect-[16/10] overflow-hidden bg-ivory">
                  <Image
                    src={presentDayPhoto.src}
                    alt={presentDayPhoto.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-2 pt-3.5 pb-1">
                  <p className="font-serif text-xl font-medium text-burgundy">
                    Present-day view of St. John the Baptist Church
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    Mount Road, Kumaran Nagar, Coonoor, The Nilgiris
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section aria-labelledby="timeline-heading" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                Through the Generations
              </p>
              <h2
                id="timeline-heading"
                className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
              >
                Historical Milestones
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Key moments from the formation of the Tamil congregation in 1882, official
                establishment in 1893, and consecration in 1894 through generations of stewardship
                in Coonoor.
              </p>
            </div>
          </Reveal>

          <ol className="relative mt-12 space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-border md:before:left-1/2">
            {timelineMilestones.map((item, index) => {
              const isRight = index % 2 === 1;
              return (
                <li key={item.year} className="relative grid gap-4 md:grid-cols-2 md:gap-10">
                  <span
                    aria-hidden="true"
                    className={`absolute top-2 left-[10px] h-3 w-3 border-2 md:left-1/2 md:-translate-x-1/2 ${
                      item.highlight ? 'border-gold bg-burgundy' : 'border-gold/70 bg-ivory'
                    }`}
                  />

                  <Reveal
                    delay={0.04}
                    className={`pl-10 md:pl-0 ${
                      isRight ? 'md:col-start-2 md:pl-6' : 'md:col-start-1 md:pr-6 md:text-right'
                    }`}
                  >
                    <div
                      className={`border p-6 ${
                        item.highlight ? 'border-gold/60 bg-white' : 'border-border bg-white/80'
                      }`}
                    >
                      <span className="font-serif text-3xl font-semibold text-gold-dark">
                        {item.year}
                      </span>
                      <h3 className="mt-1 font-serif text-2xl font-medium text-burgundy">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Detailed Church History */}
      <section
        aria-labelledby="detailed-history-heading"
        className="border-y border-border bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Parish Chronicle
            </p>
            <h2
              id="detailed-history-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              The Story of St. John&apos;s Church, Coonoor
            </h2>
            <div className="mt-4 h-px w-16 bg-gold" aria-hidden="true" />
          </Reveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              {historySections.map((section) => (
                <Reveal key={section.id}>
                  <article>
                    <h3 className="font-serif text-2xl font-medium text-burgundy sm:text-3xl">
                      {section.heading}
                    </h3>
                    <div className="mt-4 space-y-4 text-base leading-relaxed text-charcoal/90">
                      {section.paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <Reveal>
                <figure className="overflow-hidden border border-border bg-ivory p-2.5">
                  <div className="relative aspect-[4/3] overflow-hidden bg-beige-light">
                    <Image
                      src={interiorPhotoOne.src}
                      alt={interiorPhotoOne.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 360px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-1 pt-2.5 text-xs font-medium text-muted">
                    {interiorPhotoOne.caption}
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal delay={0.08}>
                <figure className="overflow-hidden border border-border bg-ivory p-2.5">
                  <div className="relative aspect-[4/3] overflow-hidden bg-beige-light">
                    <Image
                      src={interiorPhotoTwo.src}
                      alt={interiorPhotoTwo.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 360px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-1 pt-2.5 text-xs font-medium text-muted">
                    {interiorPhotoTwo.caption}
                  </figcaption>
                </figure>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* Architecture & Centenary Hall */}
      <section aria-labelledby="architecture-heading" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Sanctuary &amp; Grounds
            </p>
            <h2
              id="architecture-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Architecture &amp; Heritage
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {architecturalHighlights.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.05}
                className="border border-border bg-white p-7"
              >
                <h3 className="font-serif text-2xl font-medium text-burgundy">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 border border-gold/50 bg-beige-light p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
                  Dedicated {centenaryHallInfo.dedicatedDate} · Upgraded{' '}
                  {centenaryHallInfo.upgradedYear}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-medium text-burgundy">
                  {centenaryHallInfo.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-charcoal/90">
                  {centenaryHallInfo.summary}
                </p>
              </div>
              <div className="lg:col-span-4">
                <MediaPlaceholder
                  variant="church"
                  label="Centenary Parish Hall"
                  sublabel="Official photograph forthcoming"
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
