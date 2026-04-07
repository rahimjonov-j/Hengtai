import { BadgeDollarSign, Clock3, Gift } from 'lucide-react';

const iconMap = [BadgeDollarSign, Clock3, Gift];

function PricingSection({ pricingCards }) {
  return (
    <section id="pricing" className="section-shell py-8">
      <div className="overflow-hidden rounded-[30px] border border-[#174a2d] bg-[radial-gradient(circle_at_top_left,rgba(134,239,172,0.1),transparent_28%),linear-gradient(180deg,#0a2416_0%,#0f2e1c_100%)] p-5 text-white shadow-[0_28px_80px_rgba(4,14,8,0.24)] md:p-6">
        <div className="max-w-[52rem]">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-600">
            Narx
          </span>
          <h2 className="mt-5 max-w-[48rem] text-[30px] font-bold leading-[1.04] tracking-[-0.05em] text-white md:text-[44px]">
            Narxlarni bugun ko‘ring, keyin qimmatroq kirib qolmang
          </h2>
          <p className="mt-4 max-w-[42rem] text-[14px] leading-7 text-white/72 md:text-[16px]">
            Joylashuv, blok va savdo oqimiga qarab narx farq qiladi. Hozir taxminiy
            diapazonni ko‘ring va keyingi qadamda kalkulyator orqali o‘zingizga mos
            variantni hisoblang.
          </p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {pricingCards.map((item, index) => {
            const Icon = iconMap[index];

            return (
              <article
                key={item.title}
                className="rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.03)_100%)] p-4 backdrop-blur"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-white/10 text-forest-600">
                  <Icon size={18} />
                </div>
                <h3 className="mt-5 text-[16px] font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-[30px] font-bold leading-none tracking-[-0.05em] text-white">
                  {item.value}
                </p>
                <p className="mt-4 text-[13px] leading-6 text-white/72">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
