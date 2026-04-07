import { ArrowUpRight, Gift, Sparkles, WalletCards } from 'lucide-react';
import Reveal from './Reveal';

const icons = [Gift, WalletCards, Sparkles];
const quickBenefits = ["Ko'rinarli blok", "Bo'lib to'lash", 'Bron ustunligi'];
const accentStyles = [
  {
    icon: 'bg-[#ecfdf3] text-[#166534]',
    pill: 'border-[#86efac]/70 bg-[#f3fcf5] text-[#166534]',
    glow: 'bg-[#86efac]/60',
    line: 'from-[#22c55e] via-[#86efac] to-transparent',
    detail: "Oqim kuchli joylarni boshqalardan oldin tanlash imkoniyati.",
  },
  {
    icon: 'bg-[#fff7ed] text-[#c2410c]',
    pill: 'border-[#fdba74]/70 bg-[#fff3e7] text-[#b45309]',
    glow: 'bg-[#fdba74]/55',
    line: 'from-[#f97316] via-[#fdba74] to-transparent',
    detail: "Kirishni yengillashtiradigan qulay to'lov bosqichi.",
  },
  {
    icon: 'bg-[#ecfeff] text-[#0f766e]',
    pill: 'border-[#99f6e4]/70 bg-[#effdfb] text-[#0f766e]',
    glow: 'bg-[#99f6e4]/60',
    line: 'from-[#14b8a6] via-[#99f6e4] to-transparent',
    detail: "Savdo startidan oldin blokni nomingizga biriktirib qo'yish.",
  },
];

function PromotionsSection({ promotionItems }) {
  return (
    <section id="promotions" className="section-shell py-8">
      <div className="relative overflow-hidden rounded-[32px] border border-black/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(244,249,244,0.98)_100%)] shadow-[0_28px_80px_rgba(17,17,17,0.08)]">
        <div className="pointer-events-none absolute left-[-8%] top-[-10%] h-52 w-52 rounded-full bg-forest-600/18 blur-3xl" />
        <div className="pointer-events-none absolute right-[-6%] top-[10%] h-44 w-44 rounded-full bg-[#fdba74]/20 blur-3xl" />

        <div className="relative grid gap-5 border-b border-black/8 px-5 py-6 md:px-6 md:py-7 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:items-center">
          <Reveal>
            <div>
              <span className="eyebrow">Bonuslar</span>
              <h2 className="section-heading mt-4 max-w-[18rem] text-balance xs:max-w-[24rem] md:max-w-[36rem]">
                Qarorni tezlashtiradigan qo'shimcha ustunliklar
              </h2>
              <p className="section-description mt-3 max-w-[36rem]">
                Katta matn emas, mijozga bugunoq foyda hissini beradigan uchta kuchli sabab.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {quickBenefits.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-full border border-black/8 bg-white/88 px-3.5 py-2 text-[11px] font-semibold tracking-[-0.01em] text-forest-950 shadow-[0_10px_24px_rgba(17,17,17,0.05)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative overflow-hidden rounded-[28px] border border-forest-700/14 bg-[linear-gradient(135deg,rgba(220,252,231,0.78)_0%,rgba(255,255,255,0.95)_58%,rgba(255,247,237,0.88)_100%)] p-5 shadow-[0_18px_46px_rgba(17,17,17,0.08)]">
              <div className="pointer-events-none absolute right-[-18px] top-[-18px] h-24 w-24 rounded-full bg-white/70 blur-2xl" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-900/70">
                Bugun qaror qilsangiz
              </p>
              <h3 className="mt-2 max-w-[14rem] text-[22px] font-bold leading-[1.08] tracking-[-0.03em] text-forest-950">
                Joy, to'lov va bron afzalligi bir paketda
              </h3>
              <p className="mt-3 max-w-[17rem] text-[13px] leading-6 text-black/62">
                Savdo nuqtasini tanlashni osonlashtiradigan, mijozni tezroq harakatga olib keladigan bonuslar.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {quickBenefits.map((item, index) => (
                  <span
                    key={item}
                    className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[11px] font-semibold ${accentStyles[index].pill}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative grid gap-4 p-5 md:grid-cols-3 md:p-6">
          {promotionItems.map((item, index) => {
            const Icon = icons[index];
            const accent = accentStyles[index];

            return (
              <Reveal key={item.title} delay={index * 90}>
                <article className="group relative overflow-hidden rounded-[28px] border border-black/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(245,245,245,0.96)_100%)] p-5 shadow-[0_16px_38px_rgba(17,17,17,0.06)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_56px_rgba(17,17,17,0.1)]">
                  <div className={`pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${accent.line}`} />
                  <div className={`pointer-events-none absolute right-[-24px] top-[-12px] h-28 w-28 rounded-full blur-3xl transition duration-500 group-hover:scale-110 ${accent.glow}`} />

                  <div className="relative flex items-start justify-between gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-[18px] ${accent.icon}`}>
                      <Icon size={20} />
                    </div>
                    <span className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${accent.pill}`}>
                      Bonus 0{index + 1}
                    </span>
                  </div>

                  <div className="relative mt-5">
                    <h3 className="max-w-[14rem] text-[18px] font-semibold leading-[1.15] tracking-[-0.02em] text-forest-950">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[13px] leading-6 text-black/60">{item.description}</p>
                  </div>

                  <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-black/8 pt-4">
                    <p className="max-w-[14rem] text-[12px] font-medium leading-5 text-black/54">
                      {accent.detail}
                    </p>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border border-black/8 bg-white/88 text-forest-950 transition duration-300 group-hover:-translate-y-0.5 group-hover:bg-white">
                      <ArrowUpRight size={16} />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PromotionsSection;
