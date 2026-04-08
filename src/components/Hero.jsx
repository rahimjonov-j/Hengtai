import { ArrowRight, BadgeCheck, PlayCircle } from 'lucide-react';

function MetricCard({ item, compact = false }) {
  return (
    <div
      className={`rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(9,18,12,0.34),rgba(9,18,12,0.2))] backdrop-blur ${
        compact ? 'w-[78vw] max-w-[272px] min-w-[248px] p-4' : 'p-4 md:p-5'
      }`}
    >
      <div className={compact ? 'flex items-start justify-between gap-4' : 'flex items-start justify-between gap-4'}>
        <div>
          <span className={`font-bold tracking-[-0.04em] text-white ${compact ? 'text-[32px]' : 'text-[30px]'}`}>
            {item.value}
          </span>
          <p className={`font-semibold uppercase tracking-[0.1em] text-forest-600 ${compact ? 'mt-1 text-[12px]' : 'mt-1 text-[12px] md:text-[13px]'}`}>
            {item.label}
          </p>
        </div>
      </div>
      <p className={`text-white/74 ${compact ? 'mt-4 text-[13px] leading-6' : 'mt-3 text-[13px] leading-6'}`}>
        {item.description}
      </p>
    </div>
  );
}

function Hero({ heroImage, heroBadges, heroMetrics }) {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden border-b border-black/10"
    >
      <img
        className="absolute inset-0 h-full w-full object-cover"
        src={heroImage}
        alt="HENGTAI markaziy kirish qismi"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,20,10,0.18)_0%,rgba(9,28,14,0.56)_34%,rgba(8,17,12,0.82)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.26),transparent_28%),radial-gradient(circle_at_82%_14%,rgba(255,122,0,0.18),transparent_20%)]" />

      <div className="section-shell relative z-10 flex min-h-[92svh] flex-col justify-between pb-8 pt-9 text-white md:min-h-[720px] md:pb-10 md:pt-12 lg:min-h-[760px] lg:pt-14 xl:min-h-[800px] xl:pt-16">
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] lg:items-center lg:gap-10 xl:grid-cols-[minmax(0,1.04fr)_minmax(360px,440px)] xl:gap-12">
          <div>
            <div className="flex flex-wrap gap-2">
              {heroBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/16 bg-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.01em] text-white/88 backdrop-blur"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-5 max-w-[21rem] md:max-w-[31rem] lg:max-w-[36rem] xl:max-w-[42rem]">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/12 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90">
                Bu joy pul aylanadigan markaz
              </span>
              <h1 className="mt-4 text-balance font-display text-[32px] font-bold leading-[1.02] xs:text-[38px] md:text-[48px] lg:text-[56px] xl:text-[64px] 2xl:text-[68px]">
                HENGTAI oddiy bozor emas
              </h1>
              <p className="mt-3 max-w-[18rem] text-[17px] font-semibold leading-7 text-white/92 md:max-w-[26rem] md:text-[21px] md:leading-8 lg:max-w-[30rem]">
                Vodiyning eng katta savdo markazi
              </p>
              <p className="mt-4 max-w-[21rem] text-[13px] leading-6 text-white/78 md:max-w-[32rem] md:text-[15px] md:leading-7 lg:max-w-[34rem]">
                33 gektarlik, 350 million dollarlik loyihada 4500+ do'kon,
                logistika va ombor tizimi bitta biznes ekotizimga yig'ilgan.
              </p>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,rgba(18,31,19,0.78),rgba(24,39,25,0.62))] p-4 shadow-[0_22px_58px_rgba(4,14,8,0.16)] backdrop-blur-xl md:p-5 lg:max-w-[390px] lg:justify-self-end xl:max-w-[430px]">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[18px] bg-forest-700 text-white">
                <BadgeCheck size={20} />
              </div>
              <div>
                <p className="text-[15px] font-semibold leading-6 text-white md:text-[18px]">
                  Ijaraga emas, o'zingiz uchun ishlaydigan savdo joyi
                </p>
                <p className="mt-2 text-[13px] leading-5 text-white/72 md:text-[14px] md:leading-6">
                  Bugun joy tanlash, ertaga pul oqimini o'zingiz boshqarish
                  imkoniyatini beradi.
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a href="#contact-form" className="primary-button w-full">
                Joyni band qilish
                <ArrowRight size={16} />
              </a>
              <a
                href="#video"
                className="secondary-button w-full bg-white/92 text-forest-950 hover:bg-white"
              >
                <PlayCircle size={16} />
                Ma'lumot olish
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 md:hidden">
          <div className="mb-2 flex items-center justify-between px-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
              Asosiy ko'rsatkichlar
            </p>
            <p className="text-[10px] font-medium text-white/48">
              Yoniga suring
            </p>
          </div>
          <div className="hide-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2">
            {heroMetrics.map((item) => (
              <div key={item.value} className="snap-start last:pr-4">
                <MetricCard item={item} compact />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 hidden gap-3 md:grid md:max-w-[860px] md:grid-cols-3 lg:mt-12 lg:max-w-[980px] xl:max-w-[1120px]">
          {heroMetrics.map((item) => (
            <MetricCard key={item.value} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
