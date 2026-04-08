import { Clock3, MapPinned, PhoneCall } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';

function LocationSection({ contactInfo }) {
  const items = [
    {
      label: 'Telefon',
      value: contactInfo.phone,
      hint: "Savdo bo'limi sizga mos blok va narx bo'yicha tezkor ma'lumot beradi.",
      icon: PhoneCall,
    },
    {
      label: 'Lokatsiya',
      value: contactInfo.locationLabel,
      hint: "Katta oqim, transport va logistika qulayligi aynan shu nuqtada jamlangan.",
      icon: MapPinned,
    },
    {
      label: 'Ish vaqti',
      value: contactInfo.hours,
      hint: "Ko'rish, tanlash va uchrashuvni belgilash uchun savdo bo'limi faol ishlaydi.",
      icon: Clock3,
    },
  ];

  return (
    <section id="location" className="section-shell py-8">
      <div className="surface-panel overflow-hidden">
        <div className="border-b border-black/10 px-5 py-6 md:px-6 md:py-7">
          <Reveal>
            <SectionTitle
              eyebrow="Lokatsiya"
              title="Lokatsiya savdo qiymatini ham belgilaydi"
              description="Farg'ona hududidagi strategik joylashuv, transport qulayligi va savdo bo'limi bilan aloqa shu yerda jamlangan."
            />
          </Reveal>
        </div>

        <div className="grid gap-5 p-5 lg:grid-cols-[minmax(0,1fr)_360px] md:p-6">
          <Reveal>
            <div className="overflow-hidden rounded-[26px] border border-black/10 bg-sand-200">
              <iframe
                title="JAHON BOZOR lokatsiyasi"
                src={contactInfo.mapEmbed}
                className="h-[320px] w-full border-0 md:h-[100%] md:min-h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="border-t border-black/8 bg-white px-4 py-3 text-[12px] leading-6 text-black/58">
                Xaritadagi belgi loyihaning markaziy joylashuv nuqtasini ko'rsatadi.
              </div>
            </div>
          </Reveal>

          <div className="grid gap-3">
            {items.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.label} delay={index * 90}>
                  <article className="rounded-[24px] border border-black/10 bg-sand-200 p-4 hover-lift-card">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[16px] bg-white text-forest-900">
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-forest-900/68">
                          {item.label}
                        </p>
                        <h3 className="mt-2 break-words text-[15px] font-semibold leading-6 text-forest-950">
                          {item.value}
                        </h3>
                        <p className="mt-2 text-[13px] leading-6 text-black/62">
                          {item.hint}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LocationSection;
