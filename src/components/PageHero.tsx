interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tamilSubtitle?: string;
}

export function PageHero({ eyebrow, title, subtitle, tamilSubtitle }: PageHeroProps) {
  return (
    <section className="heritage-page-hero relative border-b border-gold/30 py-14 text-white sm:py-18 lg:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-xs font-medium tracking-[0.22em] text-gold uppercase">{eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
          {title}
        </h1>
        {tamilSubtitle && (
          <p className="font-tamil mt-2 text-base font-medium text-[#D8B4FE] sm:text-lg">
            {tamilSubtitle}
          </p>
        )}
        <div className="mt-5 h-px w-16 bg-gold/70" aria-hidden="true" />
        {subtitle && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
