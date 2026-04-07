import SectionTitle from './SectionTitle';

function NumbersSection({ numbers }) {
  return (
    <section id="numbers" className="section-shell py-8">
      <SectionTitle
        eyebrow="Raqamlar"
        title="Sotuvni ishonchli qiladigan asosiy ko‘rsatkichlar"
        description="Funnel ichida bu blok foydalanuvchini “katta loyiha” ekaniga ishontiradi."
      />

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {numbers.map((item) => (
          <article key={item.title} className="surface-panel p-5 md:p-6">
            <div className="flex items-end gap-2">
              <span className="text-[38px] font-bold leading-none tracking-[-0.05em] text-forest-950">
                {item.value}
              </span>
              <span className="pb-1 text-[12px] font-semibold uppercase tracking-[0.16em] text-forest-900/68">
                {item.suffix}
              </span>
            </div>
            <h3 className="mt-4 text-[17px] font-semibold leading-6 text-forest-950">
              {item.title}
            </h3>
            <p className="mt-2 text-[13px] leading-6 text-black/62">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default NumbersSection;
