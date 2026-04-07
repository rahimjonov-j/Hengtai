import { ShieldCheck } from 'lucide-react';
import LeadFormCard from './LeadFormCard';

function SalesHero({ heroVideo, heroPoster, heroHighlights }) {
  return (
    <section id="hero" className="relative isolate overflow-hidden border-b border-black/10">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={heroVideo}
        poster={heroPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,12,0.18)_0%,rgba(7,17,11,0.72)_48%,rgba(7,13,10,0.9)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.26),transparent_28%),radial-gradient(circle_at_84%_14%,rgba(255,122,0,0.14),transparent_20%)]" />

      <div className="section-shell relative z-10 py-8 text-white md:py-12 lg:py-16">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(360px,420px)] lg:items-start lg:gap-8 xl:grid-cols-[minmax(0,1fr)_430px]">
          <div className="max-w-[23rem] md:max-w-[40rem]">
            <div className="flex flex-wrap gap-2">
              {heroHighlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/92 backdrop-blur"
                >
                  {item}
                </span>
              ))}
            </div>

            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/86">
              <ShieldCheck size={13} />
              Savdo funnel
            </span>

            <h1 className="mt-4 max-w-[18rem] text-[34px] font-bold leading-[0.98] tracking-[-0.05em] text-white xs:max-w-[20rem] xs:text-[40px] md:max-w-[40rem] md:text-[54px] lg:text-[62px]">
              Farg‘onadagi eng katta HENGTAI BOZOR
            </h1>
            <p className="mt-4 max-w-[20rem] text-[15px] leading-7 text-white/82 md:max-w-[34rem] md:text-[18px]">
              33 gektar | 350 mln $ loyiha | 4500+ do‘kon. Bugun joy tanlasangiz,
              ertaga savdoni o‘zingizniki bo‘lgan aktiv orqali boshqarasiz.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                'Xitoylik investorlar ishtirokida',
                'Joylarning 30% qismi band qilingan',
                'Savdo menejeri tezkor aloqada',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[22px] border border-white/12 bg-white/10 p-3 text-[12px] leading-5 text-white/82 backdrop-blur"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <LeadFormCard
            title="Joy band qilish"
            subtitle="Ism va telefon qoldiring. Savdo menejeri sizga mos blok bo‘yicha qayta aloqaga chiqadi."
            source="hero-form"
            buttonLabel="Joy band qilish"
            className="mt-2 lg:mt-0"
          />
        </div>
      </div>
    </section>
  );
}

export default SalesHero;
