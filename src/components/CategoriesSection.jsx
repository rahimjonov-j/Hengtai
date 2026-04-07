import {
  CarFront,
  Package,
  PackageOpen,
  Plane,
  Route,
  TrainFront,
} from 'lucide-react';
import SectionTitle from './SectionTitle';

const iconMap = {
  CarFront,
  Package,
  PackageOpen,
  Plane,
  Route,
  TrainFront,
};

const flow = ['Mijoz', 'Tovar', 'Pul'];

function CategoriesSection({ infrastructureItems }) {
  return (
    <section id="infrastructure" className="section-shell py-8">
      <SectionTitle
        eyebrow="Infratuzilma"
        title="Savdo aylanishi uchun kerakli asoslar tayyor"
        description="Parking, logistika, ombor va transport ulanishlari bitta joyda ishlagani uchun bu loyiha savdo tezligini oshiradi."
      />

      <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {infrastructureItems.map((item) => {
          const Icon = iconMap[item.icon];

          return (
            <article key={item.title} className="glass-panel p-4 md:p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-[16px] bg-forest-700/12 text-forest-900">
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

      <div className="surface-panel mt-6 p-5 md:p-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-900/70">
          Oqim formulasi
        </p>
        <div className="mt-4 rounded-[24px] bg-[linear-gradient(90deg,rgba(34,197,94,0.08),rgba(22,101,52,0.02))] p-4 md:p-5">
          <div className="grid gap-3 md:hidden">
            {flow.map((item, index) => (
              <div
                key={item}
                className="rounded-[22px] border border-black/8 bg-white/92 p-4 shadow-[0_10px_24px_rgba(17,17,17,0.04)] backdrop-blur"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-700 text-[15px] font-bold text-white shadow-[0_10px_22px_rgba(34,197,94,0.18)]">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-forest-950">
                      {item}
                    </p>
                    <p className="mt-1 text-[12px] leading-5 text-black/58">
                      {index === 0
                        ? "Xaridor oqimi savdo nuqtasiga kiradi."
                        : index === 1
                          ? "Tovar ko'rinishi va aylanishi savdoni tezlatadi."
                          : "Natijada barqaror pul oqimi shakllanadi."}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mx-auto hidden max-w-[920px] md:block">
            <div className="relative grid gap-6 md:grid-cols-3">
              <div className="pointer-events-none absolute left-[18%] right-[18%] top-6 h-px bg-forest-700/18" />

              {flow.map((item, index) => (
                <div
                  key={item}
                  className="relative z-[1] rounded-[22px] border border-black/8 bg-white/92 p-4 shadow-[0_10px_24px_rgba(17,17,17,0.04)] backdrop-blur"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-700 text-[15px] font-bold text-white shadow-[0_10px_22px_rgba(34,197,94,0.18)]">
                      {index + 1}
                    </div>
                    <div className="mt-3">
                      <p className="text-[16px] font-semibold text-forest-950">
                        {item}
                      </p>
                      <p className="mt-1 max-w-[15rem] text-[12px] leading-5 text-black/58">
                        {index === 0
                          ? "Xaridor oqimi savdo nuqtasiga kiradi."
                          : index === 1
                            ? "Tovar ko'rinishi va aylanishi savdoni tezlatadi."
                            : "Natijada barqaror pul oqimi shakllanadi."}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CategoriesSection;
