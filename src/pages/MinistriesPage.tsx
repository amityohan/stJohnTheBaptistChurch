import { Clock, User } from 'lucide-react';
import { ministries } from '../data/ministries';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { MediaPlaceholder } from '../components/MediaPlaceholder';

export function MinistriesPage() {
  usePageMeta({
    title: 'Ministries & Fellowship',
    description:
      "Explore the six ministries of CSI St. John the Baptist Church, Coonoor: Sunday School, Youth Fellowship, Women's Fellowship, Choir & Music Ministry, Outreach & Social Activities, and Prayer & Intercessions.",
  });

  return (
    <>
      <PageHero
        eyebrow="Fellowship & Service"
        title="Ministries & Fellowship"
        subtitle="Across every generation, the wings and ministries of our parish nurture Christian faith, lead liturgical worship, support families, and serve our neighbours across Coonoor and the Nilgiris."
      />

      {/* Quick Anchor Navigation */}
      <nav
        aria-label="Jump to a ministry"
        className="border-b border-border bg-white py-4"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-5 sm:px-8">
          {ministries.map((ministry) => (
            <a
              key={ministry.id}
              href={`#${ministry.id}`}
              className="inline-flex min-h-10 items-center border border-border bg-ivory px-3.5 py-1.5 text-xs font-medium tracking-wide text-navy transition-colors hover:border-gold hover:bg-beige-light sm:text-sm"
            >
              {ministry.name}
            </a>
          ))}
        </div>
      </nav>

      {/* Varied Editorial Sections for the 6 Ministries */}
      <div>
        {ministries.map((ministry, index) => {
          const isEven = index % 2 === 0;
          const isTintedBand = index % 2 === 1;
          const isChoirLayout = ministry.id === 'choir-music';
          const isPrayerLayout = ministry.id === 'prayer-intercessions';

          return (
            <section
              key={ministry.id}
              id={ministry.id}
              aria-labelledby={`heading-${ministry.id}`}
              className={`scroll-mt-24 border-b border-border py-16 sm:py-20 lg:py-24 ${
                isPrayerLayout
                  ? 'bg-navy text-ivory'
                  : isTintedBand
                    ? 'bg-beige-light'
                    : 'bg-ivory'
              }`}
            >
              <div className="mx-auto max-w-6xl px-5 sm:px-8">
                {/* Special Full-Width Editorial Layout for Choir & Music Ministry */}
                {isChoirLayout ? (
                  <Reveal>
                    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                      <div className="lg:col-span-5">
                        <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                          Ministry {String(index + 1).padStart(2, '0')}
                        </p>
                        <h2
                          id={`heading-${ministry.id}`}
                          className="mt-2 font-serif text-3xl font-medium text-navy sm:text-4xl"
                        >
                          {ministry.name}
                        </h2>
                        <div className="mt-4 h-px w-14 bg-gold" aria-hidden="true" />
                        <p className="mt-5 text-base leading-relaxed text-charcoal/90">
                          {ministry.introduction}
                        </p>

                        {(ministry.coordinator || ministry.meetingSchedule) && (
                          <dl className="mt-6 space-y-2.5 border-t border-border pt-5 text-sm">
                            {ministry.coordinator && (
                              <div className="flex items-start gap-2.5">
                                <User
                                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                                  aria-hidden="true"
                                />
                                <div>
                                  <dt className="inline font-semibold text-navy">
                                    {ministry.coordinatorRole}:{' '}
                                  </dt>
                                  <dd className="inline text-charcoal">{ministry.coordinator}</dd>
                                </div>
                              </div>
                            )}
                            {ministry.meetingSchedule && (
                              <div className="flex items-start gap-2.5">
                                <Clock
                                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                                  aria-hidden="true"
                                />
                                <div>
                                  <dt className="inline font-semibold text-navy">Schedule: </dt>
                                  <dd className="inline text-charcoal">
                                    {ministry.meetingSchedule}
                                  </dd>
                                </div>
                              </div>
                            )}
                          </dl>
                        )}
                      </div>

                      <div className="lg:col-span-7">
                        <MediaPlaceholder
                          variant="ministry"
                          label={ministry.name}
                          sublabel="Ministry photographs forthcoming"
                          aspectClass="aspect-[16/9]"
                        />
                      </div>
                    </div>

                    <div className="mt-10 grid gap-6 md:grid-cols-3">
                      {ministry.activities.map((activity) => (
                        <div
                          key={activity.title}
                          className="border border-border bg-white p-6"
                        >
                          <h3 className="font-serif text-xl font-medium text-navy">
                            {activity.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-muted">
                            {activity.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                ) : (
                  /* Alternating Two-Column Editorial Layout */
                  <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                    {/* Media Column */}
                    <Reveal
                      className={`lg:col-span-5 ${!isEven ? 'lg:order-2' : ''}`}
                    >
                      {ministry.photos.length > 0 ? (
                        <div className="space-y-4">
                          {ministry.photos.map((photo, photoIdx) => (
                            <figure
                              key={photo.src}
                              className="overflow-hidden border border-border bg-white p-2"
                            >
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                loading="lazy"
                                className={`w-full object-cover ${
                                  photoIdx === 0 ? 'aspect-[4/3]' : 'aspect-[16/10]'
                                }`}
                              />
                            </figure>
                          ))}
                        </div>
                      ) : isPrayerLayout ? (
                        <div className="border border-gold/30 bg-navy-deep/60 p-8 text-center">
                          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                            Spiritual Foundation
                          </p>
                          <p className="mt-4 font-serif text-2xl italic leading-relaxed text-ivory/95">
                            “Praying together for our parish, our neighbours across Coonoor, and the
                            wider world.”
                          </p>
                          <p className="mt-4 text-xs tracking-wider text-ivory/60 uppercase">
                            Ministry photographs forthcoming
                          </p>
                        </div>
                      ) : (
                        <MediaPlaceholder
                          variant="ministry"
                          label={ministry.name}
                          sublabel="Ministry photographs forthcoming"
                          aspectClass="aspect-[4/3]"
                        />
                      )}
                    </Reveal>

                    {/* Content Column */}
                    <Reveal
                      delay={0.06}
                      className={`lg:col-span-7 ${!isEven ? 'lg:order-1' : ''}`}
                    >
                      <p
                        className={`text-xs font-semibold tracking-[0.22em] uppercase ${
                          isPrayerLayout ? 'text-gold' : 'text-gold-dark'
                        }`}
                      >
                        Ministry {String(index + 1).padStart(2, '0')}
                      </p>
                      <h2
                        id={`heading-${ministry.id}`}
                        className={`mt-2 font-serif text-3xl font-medium sm:text-4xl ${
                          isPrayerLayout ? 'text-white' : 'text-navy'
                        }`}
                      >
                        {ministry.name}
                      </h2>
                      <div className="mt-4 h-px w-14 bg-gold" aria-hidden="true" />

                      <p
                        className={`mt-5 text-base leading-relaxed sm:text-lg ${
                          isPrayerLayout ? 'text-ivory/85' : 'text-charcoal/90'
                        }`}
                      >
                        {ministry.introduction}
                      </p>

                      {/* Key Activities & Purpose */}
                      <div className="mt-8 space-y-5">
                        {ministry.activities.map((activity) => (
                          <div
                            key={activity.title}
                            className={`border-l-2 pl-5 ${
                              isPrayerLayout ? 'border-gold/70' : 'border-gold'
                            }`}
                          >
                            <h3
                              className={`font-serif text-xl font-medium ${
                                isPrayerLayout ? 'text-white' : 'text-navy'
                              }`}
                            >
                              {activity.title}
                            </h3>
                            <p
                              className={`mt-1.5 text-sm leading-relaxed sm:text-base ${
                                isPrayerLayout ? 'text-ivory/80' : 'text-muted'
                              }`}
                            >
                              {activity.description}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Coordinator & Schedule Metadata (only shown when available) */}
                      {(ministry.coordinator || ministry.meetingSchedule) && (
                        <dl
                          className={`mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t pt-5 text-sm ${
                            isPrayerLayout ? 'border-ivory/20' : 'border-border'
                          }`}
                        >
                          {ministry.coordinator && (
                            <div className="flex items-center gap-2">
                              <User
                                className={`h-4 w-4 shrink-0 ${
                                  isPrayerLayout ? 'text-gold' : 'text-gold-dark'
                                }`}
                                aria-hidden="true"
                              />
                              <dt className="font-semibold text-navy">
                                {ministry.coordinatorRole}:
                              </dt>
                              <dd className="text-charcoal">{ministry.coordinator}</dd>
                            </div>
                          )}
                          {ministry.meetingSchedule && (
                            <div className="flex items-center gap-2">
                              <Clock
                                className={`h-4 w-4 shrink-0 ${
                                  isPrayerLayout ? 'text-gold' : 'text-gold-dark'
                                }`}
                                aria-hidden="true"
                              />
                              <dt className="font-semibold text-navy">Timing:</dt>
                              <dd className="text-charcoal">{ministry.meetingSchedule}</dd>
                            </div>
                          )}
                        </dl>
                      )}
                    </Reveal>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
