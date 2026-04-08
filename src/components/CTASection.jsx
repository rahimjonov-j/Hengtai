import { AlertTriangle, ArrowRight, CircleOff } from 'lucide-react';

const warningIcons = [CircleOff, AlertTriangle, AlertTriangle];

function CTASection({ lossItems }) {
  return (
    <section className="section-shell py-8">
      <div className="space-y-4">
        <div className="surface-panel overflow-hidden">
          <div className="border-b border-black/10 px-5 py-5 md:px-6 md:py-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sand-400">
              Yo'qotish
            </p>
            <h2 className="mt-3 text-[24px] font-bold leading-[1.14] text-forest-950">
              Eng katta yo'qotish - imkoniyatning o'zi
            </h2>
          </div>

          <div className="grid gap-3 p-5 md:grid-cols-3 md:p-6">
            {lossItems.map((item, index) => {
              const Icon = warningIcons[index];

              return (
                <article
                  key={item.title}
                  className="rounded-[22px] border border-sand-300/18 bg-[linear-gradient(135deg,rgba(255,122,0,0.1),rgba(255,122,0,0.03))] p-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-[16px] bg-sand-300/12 text-sand-400">
                    <Icon size={18} />
                  </div>
                  <h3 className="mt-4 text-[14px] font-semibold leading-5 text-forest-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[12px] leading-5 text-black/66">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="overflow-hidden rounded-[30px] border border-forest-900/10 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.18),transparent_35%),linear-gradient(135deg,#0f2a18_0%,#166534_52%,#0d2014_100%)] p-5 text-white shadow-float md:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-600">
            Yakuniy chaqiriq
          </p>
          <h2 className="mt-4 max-w-[18rem] text-[26px] font-bold leading-[1.08] md:max-w-[30rem] md:text-[38px]">
            Siz ijarada ishlaysizmi yoki o'zingiz uchun?
          </h2>
          <p className="mt-3 max-w-[20rem] text-[14px] leading-6 text-white/76 md:max-w-[34rem] md:text-[15px] md:leading-7">
            JAHON BOZORda joyni bugun band qilsangiz, ertaga savdoni o'zingiz
            nazorat qiladigan nuqtadan boshlaysiz.
          </p>

          <div className="mt-5 grid gap-3 xs:grid-cols-2 md:max-w-[420px]">
            <a href="#contact-form" className="primary-button w-full">
              Joyni band qilish
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact-form"
              className="secondary-button w-full border-white/14 bg-white/10 text-white hover:bg-white/14"
            >
              Ma'lumot olish
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
