import { useMemo, useState } from 'react';
import { ArrowRight, Calculator, SlidersHorizontal } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { trackEvent } from '../lib/analytics';

const PRICE_PER_SQM = 1750;
const INSTALLMENT_MONTHS = 24;

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function CalculatorSection({ onReserve }) {
  const [squareMeters, setSquareMeters] = useState(18);
  const [downPayment, setDownPayment] = useState(8000);

  const calculations = useMemo(() => {
    const total = squareMeters * PRICE_PER_SQM;
    const minRange = squareMeters * 1200;
    const maxRange = squareMeters * 2300;
    const safeDownPayment = Math.min(downPayment, total);
    const monthly = Math.max((total - safeDownPayment) / INSTALLMENT_MONTHS, 0);

    return {
      total,
      minRange,
      maxRange,
      monthly,
      safeDownPayment,
    };
  }, [squareMeters, downPayment]);

  const handleReserve = () => {
    const interest = `${squareMeters} kv.m | ${formatMoney(calculations.safeDownPayment)}$ boshlang'ich to'lov`;
    trackEvent('calculator_reserve_click', {
      squareMeters,
      downPayment: calculations.safeDownPayment,
    });
    onReserve(interest);
  };

  return (
    <section id="calculator" className="section-shell py-8">
      <div className="surface-panel overflow-hidden">
        <div className="border-b border-black/8 px-5 py-6 md:px-6 md:py-7">
          <Reveal>
            <SectionTitle
              eyebrow="Kalkulyator"
              title="Joy qiymatini shu yerning o'zida his qiling"
              description="Kv.m va boshlang'ich to'lovni tanlang. Raqamlar darhol o'zgaradi va qaror ancha yaqinlashadi."
            />
          </Reveal>
        </div>

        <div className="grid gap-5 p-5 lg:grid-cols-[minmax(0,1fr)_minmax(330px,0.92fr)] md:p-6">
          <Reveal className="grid gap-4">
            <div className="rounded-[26px] border border-black/8 bg-sand-200 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-900/60">
                    Maydon
                  </p>
                  <p className="mt-1 text-[28px] font-bold tracking-[-0.04em] text-forest-950">
                    {squareMeters} kv.m
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-[16px] bg-white text-forest-900">
                  <SlidersHorizontal size={18} />
                </div>
              </div>
              <input
                type="range"
                min="6"
                max="80"
                step="1"
                value={squareMeters}
                onChange={(event) => setSquareMeters(Number(event.target.value))}
                className="mt-5 h-2 w-full accent-forest-700"
              />
            </div>

            <div className="rounded-[26px] border border-black/8 bg-sand-200 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-900/60">
                    Boshlang'ich to'lov
                  </p>
                  <p className="mt-1 text-[28px] font-bold tracking-[-0.04em] text-forest-950">
                    ${formatMoney(calculations.safeDownPayment)}
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-[16px] bg-white text-forest-900">
                  <Calculator size={18} />
                </div>
              </div>
              <input
                type="range"
                min="3000"
                max={Math.max(calculations.total, 10000)}
                step="500"
                value={Math.min(downPayment, calculations.total)}
                onChange={(event) => setDownPayment(Number(event.target.value))}
                className="mt-5 h-2 w-full accent-forest-700"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-[30px] border border-[#174a2d] bg-[radial-gradient(circle_at_top,rgba(134,239,172,0.1),transparent_26%),linear-gradient(180deg,#0c2416_0%,#12301e_100%)] p-5 text-white shadow-[0_20px_60px_rgba(12,28,17,0.18)]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-600">
                Natija
              </p>
              <div className="mt-4 grid gap-3">
                <div className="rounded-[20px] border border-white/10 bg-white/8 p-4">
                  <p className="text-[12px] text-white/58">Taxminiy umumiy summa</p>
                  <div className="mt-2 text-[30px] font-bold tracking-[-0.05em]">
                    ${formatMoney(calculations.total)}
                  </div>
                </div>
                <div className="rounded-[20px] border border-white/10 bg-white/8 p-4">
                  <p className="text-[12px] text-white/58">24 oylik model bo'yicha oylik to'lov</p>
                  <div className="mt-2 text-[30px] font-bold tracking-[-0.05em]">
                    ${formatMoney(calculations.monthly)}
                  </div>
                </div>
                <div className="rounded-[20px] border border-white/10 bg-white/8 p-4">
                  <p className="text-[12px] text-white/58">Narx koridori</p>
                  <p className="mt-2 text-[18px] font-semibold">
                    ${formatMoney(calculations.minRange)} - ${formatMoney(calculations.maxRange)}
                  </p>
                  <p className="mt-2 text-[12px] leading-6 text-white/66">
                    Hisob-kitob o'rtacha $1750/kv.m va 24 oylik bo'lib to'lash modeli asosida berildi.
                  </p>
                </div>
              </div>

              <button type="button" onClick={handleReserve} className="primary-button cta-attention mt-5 w-full">
                Shu parametr bilan joyni band qilish
                <ArrowRight size={16} />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default CalculatorSection;
