import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { churchInfo } from '@/data/churchInfo';
import {
  diocesanCouncilMembers,
  diocesanLeaders,
  ministryCoordinators,
  officeBearers,
  pastorateCommitteeOverview,
  presbyter,
} from '@/data/leadership';
import { committeeMembers } from '@/data/committee';
import { buildPageMetadata } from '@/lib/seo';
import { getBreadcrumbJsonLd } from '@/lib/structuredData';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = buildPageMetadata({
  title: 'Leadership & Administration',
  description:
    'Bishop Prince Calvin (CSI Coimbatore Diocese), Diocesan Chairman & Presbyter Rev. John Moses Samuel, Hon. Secretary Mr. M. Kristy Raj, Hon. Treasurer Mr. E. Edward Dayamon Jeyanandh, 11-member Pastorate Committee, Diocesan Council, and Ministry Coordinators of CSI St. John the Baptist Church, Coonoor.',
  path: '/leadership',
});

export default function LeadershipPage() {
  const sortedCommittee = [...committeeMembers].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Leadership', path: '/leadership' },
        ])}
      />

      <PageHero
        eyebrow="Diocesan & Parish Stewardship"
        title="Leadership & Administration"
        subtitle="Serving the congregation under the Church of South India, Coimbatore Diocese, through episcopal guidance, pastoral care, transparent stewardship, and dedicated ministry leadership."
      />

      {/* A. Diocesan Leadership */}
      <section
        aria-labelledby="diocesan-leadership-heading"
        className="border-b border-border bg-beige-light py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                {churchInfo.denomination} · {churchInfo.diocese}
              </p>
              <h2
                id="diocesan-leadership-heading"
                className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
              >
                Diocesan Leadership
              </h2>
            </div>

            {/* Official CSI Coimbatore Diocese Logo */}
            <div className="inline-flex items-center gap-3.5 border border-border bg-white px-4 py-2.5 self-start sm:self-auto">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5">
                <Image
                  src={churchInfo.dioceseLogoPath}
                  alt="CSI Coimbatore Diocese official logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </span>
              <div className="text-xs leading-snug">
                <p className="font-semibold text-burgundy">{churchInfo.diocese}</p>
                <p className="text-muted">{churchInfo.denomination}</p>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:mx-auto lg:max-w-4xl">
            {diocesanLeaders.map((leader, idx) => (
              <Reveal key={leader.id} delay={idx * 0.06}>
                <figure className="overflow-hidden border border-border bg-white">
                  <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
                    <Image
                      src={leader.imagePath}
                      alt={leader.imageAlt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 640px) 100vw, 420px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="border-t border-border px-6 py-5 text-center">
                    {leader.name && (
                      <p className="font-serif text-2xl font-medium text-burgundy">{leader.name}</p>
                    )}
                    <p
                      className={
                        leader.name
                          ? 'mt-1 text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase'
                          : 'font-serif text-2xl font-medium text-burgundy'
                      }
                    >
                      {leader.role}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* B. Church Presbyter */}
      <section
        aria-labelledby="presbyter-heading"
        className="border-b border-border bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Pastoral Leadership
            </p>
            <h2
              id="presbyter-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Church Presbyter
            </h2>
          </Reveal>

          <Reveal
            delay={0.06}
            className="mt-10 grid gap-10 border border-border bg-ivory p-6 sm:p-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-4">
              <div className="border border-border bg-white p-2.5">
                <Image
                  src={presbyter.imagePath}
                  alt={presbyter.imageAlt}
                  width={1024}
                  height={1024}
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="aspect-square w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">
                {presbyter.designation}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl">
                {presbyter.name}
              </h3>
              <div className="mt-4 h-px w-14 bg-gold" aria-hidden="true" />
              <p className="mt-5 text-base leading-relaxed text-charcoal/90 sm:text-lg">
                {presbyter.profile}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* C. Church Office Bearers (Hon. Secretary & Hon. Treasurer) */}
      <section aria-labelledby="office-bearers-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Parish Office Bearers
            </p>
            <h2
              id="office-bearers-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Hon. Secretary &amp; Hon. Treasurer
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {officeBearers.map((leader, idx) => (
              <Reveal
                key={leader.id}
                delay={idx * 0.06}
                className="grid border border-border bg-white sm:grid-cols-12"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-beige-light sm:col-span-5 sm:aspect-auto sm:min-h-[280px]">
                  <Image
                    src={leader.imagePath}
                    alt={leader.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:col-span-7 sm:p-7">
                  <p className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">
                    {leader.designation}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-burgundy sm:text-[1.7rem] sm:leading-tight">
                    {leader.name}
                  </h3>
                  <div className="mt-3 h-px w-10 bg-gold" aria-hidden="true" />
                  <p className="mt-4 text-sm leading-relaxed text-muted">{leader.profile}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* D. Pastorate Committee (11 Members) */}
      <section
        aria-labelledby="pastorate-committee-heading"
        className="border-y border-border bg-beige-light py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              {pastorateCommitteeOverview.totalMembers}-Member Governing Body
            </p>
            <h2
              id="pastorate-committee-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Pastorate Committee
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-charcoal/90">
              {pastorateCommitteeOverview.description}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {sortedCommittee.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.03}>
                <figure className="flex h-full flex-col overflow-hidden border border-border bg-white">
                  <div className="relative aspect-[3/4] overflow-hidden bg-beige">
                    <Image
                      src={member.imagePath}
                      alt={member.imageAlt}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="flex flex-1 flex-col justify-center border-t border-border px-3.5 py-3.5 text-center">
                    <p className="font-serif text-lg leading-snug font-medium text-burgundy">
                      {member.name}
                    </p>
                    <p className="mt-1 text-[11px] font-medium tracking-wider text-gold-dark uppercase">
                      {member.designation}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. Diocesan Council (3 Members) */}
      <section
        aria-labelledby="diocesan-council-heading"
        className="border-b border-border bg-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Diocesan Representation
            </p>
            <h2
              id="diocesan-council-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Diocesan Council
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              Representatives of CSI St. John the Baptist Church, Coonoor serving on the Diocesan
              Council of the CSI Coimbatore Diocese.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-3 lg:max-w-4xl">
            {diocesanCouncilMembers.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.05}>
                <figure className="flex h-full flex-col overflow-hidden border border-border bg-white">
                  <div className="relative aspect-[3/4] overflow-hidden bg-beige-light">
                    <Image
                      src={member.imagePath}
                      alt={member.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 280px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="flex flex-1 flex-col justify-center border-t border-border px-4 py-4 text-center">
                    <p className="font-serif text-xl leading-snug font-medium text-burgundy">
                      {member.name}
                    </p>
                    <p className="mt-1 text-xs font-medium tracking-wider text-gold-dark uppercase">
                      {member.designation}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. Ministry Coordinators */}
      <section aria-labelledby="coordinators-heading" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Parish Wings
            </p>
            <h2
              id="coordinators-heading"
              className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl"
            >
              Ministry Coordinators
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {ministryCoordinators.map((coord, idx) => (
              <Reveal
                key={coord.id}
                delay={idx * 0.05}
                className="flex flex-col justify-between border border-border bg-ivory p-6 sm:p-7"
              >
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                    {coord.role}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-burgundy">{coord.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {coord.summary}
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href={`/ministries#${coord.ministryId}`}
                    className="text-xs font-semibold tracking-wider text-burgundy uppercase underline-offset-4 hover:text-gold-dark hover:underline"
                  >
                    View Ministry Details →
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
