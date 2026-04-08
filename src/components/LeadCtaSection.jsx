import LeadFormCard from './LeadFormCard';
import Reveal from './Reveal';

function LeadCtaSection({
  id,
  eyebrow,
  title,
  description,
  source,
  buttonLabel,
  points = [],
  dark = false,
}) {
  return (
    <section id={id} className="section-shell py-5 xs:py-6 phone:py-8">
      <div
        className={`overflow-hidden rounded-[24px] border p-3.5 shadow-[0_24px_72px_rgba(17,17,17,0.1)] xs:rounded-[28px] xs:p-4 phone:rounded-[30px] phone:p-5 md:p-6 ${
          dark
            ? 'border-forest-900/10 bg-[linear-gradient(180deg,#0f2818_0%,#14331f_100%)] text-white'
            : 'border-black/8 bg-white'
        }`}
      >
        <div className="grid gap-3.5 xs:gap-4 phone:gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(360px,420px)] lg:items-start lg:gap-8">
          <Reveal className="min-w-0 max-w-[38rem]">
            {eyebrow ? (
              <p
                className={`text-[9px] font-semibold uppercase tracking-[0.15em] xs:text-[9px] xs:tracking-[0.16em] phone:text-[10px] phone:tracking-[0.18em] ${
                  dark ? 'text-forest-600' : 'text-forest-900/70'
                }`}
              >
                {eyebrow}
              </p>
            ) : null}

            <h2
              className={`mt-2 text-[20px] font-bold leading-[1.03] tracking-[-0.04em] xs:mt-2.5 xs:text-[22px] xs:leading-[1.03] phone:mt-3 phone:text-[27px] phone:leading-[1.04] phone:tracking-[-0.04em] md:text-[40px] ${
                dark ? 'text-white' : 'text-forest-950'
              }`}
            >
              {title}
            </h2>

            <p
              className={`mt-2.5 max-w-[32rem] text-[12px] leading-5 xs:mt-3 xs:text-[12px] xs:leading-6 phone:mt-4 phone:text-[14px] phone:leading-7 md:text-[15px] ${
                dark ? 'text-white/72' : 'text-black/58'
              }`}
            >
              {description}
            </p>

            {points.length ? (
              <div className="mt-3.5 grid gap-2 xs:mt-4 xs:gap-2.5 phone:mt-5 phone:gap-3 md:grid-cols-3">
                {points.map((item, index) => (
                  <Reveal
                    key={item}
                    delay={100 + index * 90}
                    className={`rounded-[18px] border px-3 py-2.5 text-[11.5px] leading-5 xs:rounded-[20px] xs:px-3.5 xs:py-3 xs:text-[12px] phone:rounded-[22px] phone:px-4 phone:py-4 phone:text-[13px] phone:leading-6 ${
                      dark
                        ? 'border-white/10 bg-white/8 text-white/84'
                        : 'border-black/8 bg-sand-200 text-forest-950'
                    }`}
                  >
                    {item}
                  </Reveal>
                ))}
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={140} className="w-full">
            <LeadFormCard
              title={buttonLabel}
              subtitle="Ism va telefon qoldiring. Savdo menejeri sizga mos variant va to'lov bo'yicha tez orada bog'lanadi."
              source={source}
              buttonLabel={buttonLabel}
              buttonClassName="cta-attention"
              className={`mx-auto w-full max-w-[420px] ${dark ? 'border-white/10 bg-white/95 text-forest-950' : ''}`.trim()}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default LeadCtaSection;
