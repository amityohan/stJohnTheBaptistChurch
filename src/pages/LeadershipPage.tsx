import { Link } from 'react-router-dom';
import {
  ministryCoordinators,
  officeBearers,
  pastorateCommitteeOverview,
  presbyter,
} from '../data/leadership';
import { committeeMembers } from '../data/committee';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { MediaPlaceholder } from '../components/MediaPlaceholder';

export function LeadershipPage() {
  usePageMeta({
    title: 'Leadership & Administration',
    description:
      'Meet the Presbyter-in-Charge, Pastorate Committee Secretary, Treasurer, 11-member Pastorate Committee, and Ministry Coordinators of CSI St. John the Baptist Church, Coonoor.',
  });

  const sortedCommittee = [...committeeMembers].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <>
      <PageHero
        eyebrow="Parish Stewardship"
        title="Leadership & Administration"
        subtitle="Serving the congregation under the CSI Coimbatore Diocese through pastoral care, transparent stewardship, and dedicated ministry leadership."
      />

      {/* 1. Presbyter-in-Charge */}
      <section aria-labelledby="presbyter-heading" className="border-b border-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Pastoral Leadership
            </p>
            <h2
              id="presbyter-heading"
              className="mt-2 font-serif text-3xl font-medium text-navy sm:text-4xl"
            >
              Presbyter-in-Charge
            </h2>
          </Reveal>

          <Reveal delay={0.06} className="mt-10 grid gap-10 border border-border bg-ivory p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              {presbyter.imagePath ? (
                <div className="border border-border bg-white p-2.5">
                  <img
                    src={presbyter.imagePath}
                    alt={presbyter.imageAlt}
                    width={1024}
                    height={1024}
                    className="aspect-square w-full object-cover object-top"
                  />
                </div>
              ) : (
                <MediaPlaceholder
                  variant="portrait"
                  label={presbyter.name}
                  aspectClass="aspect-square"
                />
              )}
            </div>

            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">
                {presbyter.designation}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium text-navy sm:text-4xl">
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

      {/* 2. Church Secretary & Treasurer */}
      <section aria-labelledby="office-bearers-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Parish Office Bearers
            </p>
            <h2
              id="office-bearers-heading"
              className="mt-2 font-serif text-3xl font-medium text-navy sm:text-4xl"
            >
              Secretary &amp; Treasurer
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {officeBearers.map((leader, idx) => (
              <Reveal
                key={leader.id}
                delay={idx * 0.06}
                className="flex flex-col border border-border bg-white"
              >
                <div className="p-6 pb-0 sm:p-8 sm:pb-0">
                  {leader.imagePath ? (
                    <img
                      src={leader.imagePath}
                      alt={leader.imageAlt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover object-top"
                    />
                  ) : (
                    <MediaPlaceholder
                      variant="portrait"
                      label={leader.name}
                      sublabel="Official portrait forthcoming"
                      aspectClass="aspect-[4/3]"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">
                    {leader.designation}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-navy sm:text-3xl">
                    {leader.name}
                  </h3>
                  <div className="mt-3 h-px w-10 bg-gold" aria-hidden="true" />
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    {leader.profile}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Pastorate Committee (11-member overview + available portrait grid) */}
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
              className="mt-2 font-serif text-3xl font-medium text-navy sm:text-4xl"
            >
              Pastorate Committee
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-charcoal/90">
              {pastorateCommitteeOverview.description}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {sortedCommittee.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.04}>
                <figure className="overflow-hidden border border-border bg-white">
                  <div className="aspect-[3/4] overflow-hidden bg-beige">
                    <img
                      src={member.imagePath}
                      alt={
                        member.name
                          ? `${member.name}${member.designation ? `, ${member.designation}` : ''}`
                          : 'Pastorate Committee Member of CSI St. John the Baptist Church, Coonoor'
                      }
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="border-t border-border px-4 py-3 text-center">
                    <p className="font-serif text-lg font-medium text-navy">
                      {member.name ?? 'Committee Member'}
                    </p>
                    {member.designation && (
                      <p className="mt-0.5 text-xs tracking-wide text-muted uppercase">
                        {member.designation}
                      </p>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Ministry Coordinators */}
      <section aria-labelledby="coordinators-heading" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Parish Wings
            </p>
            <h2
              id="coordinators-heading"
              className="mt-2 font-serif text-3xl font-medium text-navy sm:text-4xl"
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
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-navy">
                    {coord.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {coord.summary}
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    to={`/ministries#${coord.ministryId}`}
                    className="text-xs font-semibold tracking-wider text-navy uppercase underline-offset-4 hover:text-gold-dark hover:underline"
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
