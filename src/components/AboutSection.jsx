import SectionTitle from './SectionTitle';

function AboutSection({ projectSignals, showcaseItems }) {
  const [primaryItem, ...secondaryItems] = showcaseItems;

  return (
    <section id="project" className="section-shell py-8">
      <SectionTitle
        eyebrow="HENGTAI"
        title="Raqamlarning o'zi bu loyihaning qanchalik katta ekanini ko'rsatadi"
        description="Bu oddiy savdo qatori emas. Bu yerda do'kon bilan birga oqim, logistika va kelajakdagi qiymat olinadi."
      />

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {projectSignals.map((item) => (
          <article key={item.value} className="glass-panel p-5 md:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[22px] font-bold tracking-[-0.03em] text-forest-900 md:text-[28px]">
                  {item.value}
                </p>
                <h3 className="mt-2 text-[16px] font-semibold leading-6 text-forest-950">
                  {item.title}
                </h3>
              </div>
              <div className="rounded-full bg-forest-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-forest-900">
                Fakt
              </div>
            </div>
            <p className="mt-3 text-[13px] leading-6 text-black/68">
              {item.description}
            </p>
          </article>
        ))}
      </div>

      {primaryItem ? (
        <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1.08fr)_minmax(260px,0.92fr)]">
          <article className="surface-panel overflow-hidden p-3">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[24px] md:aspect-[16/10]">
              <img
                src={primaryItem.image}
                alt={primaryItem.title}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                sizes="(min-width: 1024px) 720px, 100vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent_0%,rgba(8,17,12,0.88)_100%)] p-4 pt-14 text-white md:p-5 md:pt-20">
                <span className="inline-flex rounded-full border border-white/16 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/84">
                  Vizual ko'rinish
                </span>
                <h3 className="mt-3 text-[18px] font-semibold leading-6 md:text-[22px] md:leading-7">
                  {primaryItem.title}
                </h3>
                <p className="mt-2 max-w-[30rem] text-[13px] leading-6 text-white/74 md:text-[14px] md:leading-7">
                  {primaryItem.description}
                </p>
              </div>
            </div>
          </article>

          <div className="grid gap-3">
            {secondaryItems.map((item) => (
              <article key={item.id} className="surface-panel overflow-hidden p-3">
                <div className="grid gap-3 xs:grid-cols-[118px_minmax(0,1fr)] md:grid-cols-[140px_minmax(0,1fr)]">
                  <div className="aspect-[4/4.5] overflow-hidden rounded-[20px] bg-sand-200">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 768px) 200px, 118px"
                    />
                  </div>
                  <div className="flex flex-col justify-center px-1 py-1">
                    <p className="text-[16px] font-semibold leading-6 text-forest-950">
                      {item.title}
                    </p>
                    <p className="mt-2 text-[13px] leading-6 text-black/66">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default AboutSection;
