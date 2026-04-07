import { BadgeDollarSign, Clock3, Gift } from 'lucide-react';
import Reveal from './Reveal';

const iconMap = [BadgeDollarSign, Clock3, Gift];

function PricingSection({ pricingCards }) {
  return (
    <section id="pricing" className="section-shell py-8">
      <div className="overflow-hidden rounded-[30px] border border-[#174a2d] bg-[radial-gradient(circle_at_top_left,rgba(134,239,172,0.12),transparent_28%),radial-gradient(circle_at_84%_12%,rgba(255,255,255,0.06),transparent_18%),linear-gradient(180deg,#0b2517_0%,#13331f_100%)] p-5 text-white shadow-[0_28px_80px_rgba(4,14,8,0.24)] md:p-6">
        <Reveal className="max-w-[52rem]">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-600">
            Narx
          </span>
          <h2 className="mt-5 max-w-[44rem] text-[30px] font-bold leading-[1.02] tracking-[-0.05em] text-white md:text-[44px]">
            Narxni bugun bilib oling, keyin qimmatroq kirmang
          </h2>
          <p className="mt-4 max-w-[38rem] text-[14px] leading-7 text-white/72 md:text-[16px]">
            Minimal va aniq: hozir diapazonni ko'ring, keyin kalkulyator orqali o'zingizga mos variantni hisoblang.
          </p>
        </Reveal>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {pricingCards.map((item, index) => {
            const Icon = iconMap[index];

            return (
              <Reveal key={item.title} delay={index * 90}>
                <article className="rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.03)_100%)] p-4 backdrop-blur hover-lift-card">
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
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
