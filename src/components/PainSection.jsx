function PainSection({ painPoints }) {
  return (
    <section id="pain" className="section-shell py-8">
      <div className="rounded-[30px] bg-[linear-gradient(135deg,#0d1b12_0%,#13291b_100%)] p-5 text-white shadow-[0_24px_72px_rgba(4,12,8,0.2)] md:p-7">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ffb78a]">
          Muammo
        </p>
        <h2 className="mt-3 max-w-[20rem] text-[26px] font-bold leading-[1.06] tracking-[-0.04em] md:max-w-[34rem] md:text-[38px]">
          Ijarada qolish sizni o‘sishdan to‘xtatadi
        </h2>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {painPoints.map((point) => (
            <div
              key={point}
              className="rounded-[24px] border border-white/10 bg-white/8 p-4 text-[18px] font-semibold leading-7 text-white"
            >
              {point}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PainSection;
