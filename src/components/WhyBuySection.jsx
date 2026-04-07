import { AlarmClock, ArrowUpRight, TimerReset } from 'lucide-react';
import SectionTitle from './SectionTitle';

const iconMap = {
  0: AlarmClock,
  1: ArrowUpRight,
  2: TimerReset,
};

function WhyBuySection({ urgencyCards }) {
  return (
    <section id="why-now" className="section-shell py-8">
      <SectionTitle
        eyebrow="Nega hozir"
        title="Bugun qaror = ertaga foyda"
        description="Hozir joy tanlash imkoniyati bor. Keyin esa tanlov kamayadi, narx esa o'sadi."
      />

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {urgencyCards.map((item, index) => {
          const Icon = iconMap[index];

          return (
            <article key={item.title} className="glass-panel p-5 md:p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-[18px] bg-forest-700/12 text-forest-900">
                <Icon size={20} />
              </div>
              <h3 className="mt-4 text-[16px] font-semibold leading-6 text-forest-950">
                {item.title}
              </h3>
              <p className="mt-2 text-[13px] leading-6 text-black/68">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>

      <div className="mt-6 rounded-[28px] border border-sand-300/20 bg-[linear-gradient(135deg,rgba(255,122,0,0.12),rgba(255,122,0,0.05))] px-5 py-4 md:px-6 md:py-5">
        <p className="text-[15px] font-semibold leading-6 text-forest-950">
          Hozirgi qaror sizga yaxshiroq joy, qulayroq blok va kuchliroq savdo
          pozitsiyasini beradi.
        </p>
      </div>
    </section>
  );
}

export default WhyBuySection;
