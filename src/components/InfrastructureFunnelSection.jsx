import { BusFront, ShipWheel, Snowflake, Truck } from 'lucide-react';
import SectionTitle from './SectionTitle';

const iconMap = {
  BusFront,
  ShipWheel,
  Snowflake,
  Truck,
};

function InfrastructureFunnelSection({ infrastructureItems }) {
  return (
    <section id="infrastructure" className="section-shell py-8">
      <div className="surface-panel overflow-hidden">
        <div className="border-b border-black/10 px-5 py-6 md:px-6 md:py-7">
          <SectionTitle
            eyebrow="Infratuzilma"
            title="Savdo aylanishi uchun kerakli hamma narsa ichida bor"
            description="Logistika, sovutkich, transport va import/export oqimi bo‘lmagan joy savdo qilish uchun qimmat xato bo‘ladi."
          />
        </div>

        <div className="p-5 md:p-6">
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {infrastructureItems.map((item) => {
              const Icon = iconMap[item.icon];

              return (
                <article
                  key={item.title}
                  className="rounded-[22px] border border-black/10 bg-[linear-gradient(180deg,#f9fbf9_0%,#f0f7f1_100%)] p-4"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-[16px] bg-forest-700/12 text-forest-900">
                    <Icon size={18} />
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold text-forest-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[12px] leading-5 text-black/62">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-5 rounded-[24px] border border-black/10 bg-sand-200 p-4 md:p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-900/70">
              Aylanish modeli
            </p>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {[
                {
                  step: '1',
                  title: 'Mijoz',
                  description: 'Xaridor oqimi savdo nuqtasiga kiradi.',
                },
                {
                  step: '2',
                  title: 'Tovar',
                  description: 'Tovar ko‘rinishi va aylanmasi savdoni tezlatadi.',
                },
                {
                  step: '3',
                  title: 'Pul',
                  description: 'Natijada barqaror pul oqimi shakllanadi.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-[20px] border border-black/10 bg-white px-4 py-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-700 text-[20px] font-bold text-white">
                      {item.step}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="break-words text-[18px] font-semibold text-forest-950">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[14px] leading-7 text-black/62">
                        {item.description}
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

export default InfrastructureFunnelSection;
