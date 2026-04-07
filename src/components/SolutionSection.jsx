import Reveal from './Reveal';
import SectionTitle from './SectionTitle';

function SolutionSection({ showcaseItems, solutionBullets }) {
  return (
    <section id="solution" className="section-shell py-8">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.92fr)] lg:items-start">
        <Reveal className="surface-panel p-5 md:p-6">
          <SectionTitle
            eyebrow="Yechim"
            title="Endi o'z do'koningizga ega bo'ling"
            description="JAXON BOZOR savdo joyi bilan birga oqim, logistika va o'sish imkoniyatini beradi."
          />

          <div className="mt-5 grid gap-3">
            {solutionBullets.map((item, index) => (
              <Reveal
                key={item}
                delay={100 + index * 90}
                className="rounded-[20px] border border-black/8 bg-sand-200 px-4 py-4 text-[14px] leading-7 text-forest-950"
              >
                {item}
              </Reveal>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-3">
          {showcaseItems.map((item, index) => (
            <Reveal key={item.id} delay={index * 100}>
              <article
                className={`surface-panel hover-lift-card overflow-hidden ${
                  index === 0
                    ? 'p-3'
                    : 'grid grid-cols-[118px_minmax(0,1fr)] gap-3 p-3 md:grid-cols-[148px_minmax(0,1fr)]'
                }`}
              >
                {index === 0 ? (
                  <div className="relative overflow-hidden rounded-[24px]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="aspect-[16/10] w-full object-cover transition duration-700 hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent_0%,rgba(7,13,10,0.86)_100%)] p-4 pt-16 text-white">
                      <h3 className="text-[18px] font-semibold">{item.title}</h3>
                      <p className="mt-2 text-[13px] leading-6 text-white/76">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="overflow-hidden rounded-[20px]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <div className="py-1">
                      <h3 className="text-[16px] font-semibold text-forest-950">{item.title}</h3>
                      <p className="mt-2 text-[13px] leading-6 text-black/58">
                        {item.description}
                      </p>
                    </div>
                  </>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SolutionSection;
