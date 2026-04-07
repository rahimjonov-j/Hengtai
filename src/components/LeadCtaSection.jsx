import LeadFormCard from './LeadFormCard';
import Reveal from './Reveal';

function LeadCtaSection({
  id,
  eyebrow,
  title,
  description,
  source,
  buttonLabel,
  showInterest = false,
  initialInterest = '',
  points = [],
  dark = false,
}) {
  return (
    <section id={id} className="section-shell py-8">
      <div
        className={`overflow-hidden rounded-[30px] border p-5 shadow-[0_24px_72px_rgba(17,17,17,0.1)] md:p-6 ${
          dark
            ? 'border-forest-900/10 bg-[linear-gradient(180deg,#0f2818_0%,#14331f_100%)] text-white'
            : 'border-black/8 bg-white'
        }`}
      >
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(360px,420px)] lg:items-start lg:gap-8">
          <Reveal className="max-w-[38rem]">
            {eyebrow ? (
              <p
                className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                  dark ? 'text-forest-600' : 'text-forest-900/70'
                }`}
              >
                {eyebrow}
              </p>
            ) : null}

            <h2
              className={`mt-3 text-[28px] font-bold leading-[1.04] tracking-[-0.04em] md:text-[40px] ${
                dark ? 'text-white' : 'text-forest-950'
              }`}
            >
              {title}
            </h2>

            <p
              className={`mt-4 max-w-[32rem] text-[14px] leading-7 md:text-[15px] ${
                dark ? 'text-white/72' : 'text-black/58'
              }`}
            >
              {description}
            </p>

            {points.length ? (
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {points.map((item, index) => (
                  <Reveal
                    key={item}
                    delay={100 + index * 90}
                    className={`rounded-[22px] border px-4 py-4 text-[13px] leading-6 ${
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

          <Reveal delay={140}>
            <LeadFormCard
              title={buttonLabel}
              subtitle="Ism va telefon qoldiring. Savdo menejeri sizga mos blok, kv.m va to'lov bo'yicha qayta aloqa qiladi."
              source={source}
              buttonLabel={buttonLabel}
              showInterest={showInterest}
              initialInterest={initialInterest}
              buttonClassName="cta-attention"
              className={dark ? 'border-white/10 bg-white/95 text-forest-950' : ''}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default LeadCtaSection;
