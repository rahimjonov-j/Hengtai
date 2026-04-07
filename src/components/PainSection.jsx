import Reveal from './Reveal';

function PainSection({ painPoints }) {
  return (
    <section id="pain" className="section-shell py-8">
      <div className="rounded-[30px] bg-[linear-gradient(135deg,#0d1b12_0%,#12281a_100%)] p-5 text-white shadow-[0_24px_72px_rgba(4,12,8,0.18)] md:p-7">
        <Reveal>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ffb78a]">
            Muammo
          </p>
        </Reveal>
        <Reveal delay={90}>
          <h2 className="mt-3 max-w-[20rem] text-[26px] font-bold leading-[1.04] tracking-[-0.04em] md:max-w-[34rem] md:text-[38px]">
            Ijarada qolish foydani qo'ldan chiqaradi
          </h2>
        </Reveal>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {painPoints.map((point, index) => (
            <Reveal key={point} delay={160 + index * 90} className="h-full">
              <div className="flex h-full items-start rounded-[24px] border border-white/10 bg-white/8 p-4 text-[16px] font-semibold leading-7 text-white/96 md:p-5 md:text-[17px]">
                {point}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PainSection;
