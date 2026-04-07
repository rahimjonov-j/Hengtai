import AnimatedNumber from './AnimatedNumber';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';

function formatMetric(value) {
  return Math.round(value).toLocaleString('en-US');
}

function NumbersSection({ numbers }) {
  return (
    <section id="numbers" className="section-shell py-8">
      <Reveal>
        <SectionTitle
          eyebrow="Raqamlar"
          title="Loyiha masshtabini bir qarashda his qiling"
          description="Katta savdo markazi ekanini uzun matn emas, kuchli raqamlarning o'zi aytib beradi."
        />
      </Reveal>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {numbers.map((item, index) => (
          <Reveal key={item.title} delay={index * 90}>
            <article className="surface-panel hover-lift-card p-5 md:p-6">
              <div className="flex items-end gap-2">
                <AnimatedNumber
                  value={item.value}
                  formatter={formatMetric}
                  className="text-[38px] font-bold leading-none tracking-[-0.05em] text-forest-950"
                />
                <span className="pb-1 text-[12px] font-semibold uppercase tracking-[0.16em] text-forest-900/60">
                  {item.suffix}
                </span>
              </div>
              <h3 className="mt-4 text-[17px] font-semibold leading-6 text-forest-950">
                {item.title}
              </h3>
              <p className="mt-2 text-[13px] leading-6 text-black/58">
                {item.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default NumbersSection;
