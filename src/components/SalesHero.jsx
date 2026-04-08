import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import LeadFormCard from './LeadFormCard';
import Reveal from './Reveal';

function SalesHero({ heroVideo, heroPoster, heroHighlights }) {
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    let frameId = 0;

    const handleScroll = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        setParallaxOffset(Math.min(window.scrollY * 0.12, 28));
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section id="hero" className="relative isolate overflow-hidden border-b border-black/10">
      <video
        className="absolute inset-0 h-full w-full object-cover scale-[1.03]"
        src={heroVideo}
        poster={heroPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,12,0.12)_0%,rgba(7,17,11,0.58)_42%,rgba(7,13,10,0.88)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.26),transparent_28%),radial-gradient(circle_at_84%_14%,rgba(255,255,255,0.06),transparent_20%)]" />

      <div className="section-shell relative z-10 py-8 text-white md:py-12 lg:py-16">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(360px,420px)] lg:items-start lg:gap-8 xl:grid-cols-[minmax(0,1fr)_430px]">
          <div
            className="max-w-[23rem] md:max-w-[40rem]"
            style={{ transform: `translate3d(0, ${parallaxOffset * -0.4}px, 0)` }}
          >
            <Reveal className="flex flex-wrap gap-2">
              {heroHighlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/92 backdrop-blur"
                >
                  {item}
                </span>
              ))}
            </Reveal>

            <Reveal delay={90}>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/86">
                <ShieldCheck size={13} />
                Yirik savdo loyihasi
              </span>
            </Reveal>

            <Reveal delay={160}>
              <h1 className="mt-4 max-w-[20rem] text-[32px] font-bold leading-[0.96] tracking-[-0.05em] text-white xs:max-w-[22rem] xs:text-[40px] md:max-w-[40rem] md:text-[54px] lg:text-[62px]">
                <span className="block">Farg'onadagi</span>
                <span className="block">eng katta</span>
                <span className="hero-title-lockup">
                  <span className="hero-title-inline">JAHON BOZOR</span>
                  <span className="hero-title-rail" aria-hidden="true" />
                </span>
              </h1>
            </Reveal>

            <Reveal delay={230}>
              <p className="mt-4 max-w-[20rem] text-[15px] leading-7 text-white/78 md:max-w-[34rem] md:text-[18px]">
                33 gektar, 350 mln $ loyiha va 4500+ do'kon. Bu oddiy bozor emas,
                savdo oqimi, logistika va investitsiya birlashgan katta imkoniyat.
              </p>
            </Reveal>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                'Xitoy investorlari ishtirokida',
                "Joylarning 30 foizi band qilingan",
                "Savdo bo'limi tez orada bog'lanadi",
              ].map((item, index) => (
                <Reveal key={item} delay={300 + index * 90}>
                  <div className="rounded-[22px] border border-white/14 bg-[rgba(10,24,15,0.42)] p-3 text-[12px] leading-5 text-white/92 shadow-[0_16px_34px_rgba(4,12,8,0.22)] backdrop-blur-md">
                    {item}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={220}>
            <LeadFormCard
              title="Joyni band qilish"
              subtitle="Ism va telefon qoldiring. Savdo menejeri sizga mos blok bo'yicha tez orada bog'lanadi."
              source="hero-form"
              buttonLabel="Joyni band qilish"
              buttonClassName="cta-attention"
              className="mt-2 border-white/12 bg-white/95 lg:mt-0"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default SalesHero;
