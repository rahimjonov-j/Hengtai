import { Clock3, MapPinned, PhoneCall } from 'lucide-react';
import SectionTitle from './SectionTitle';

const iconMap = {
  Telefon: PhoneCall,
  Manzil: MapPinned,
  'Ish vaqti': Clock3,
};

function LocationSection({ contactDetails }) {
  return (
    <section className="section-shell py-8">
      <SectionTitle
        eyebrow="Aloqa"
        title="HENGTAI bo'yicha kerakli ma'lumotlar"
        description="Bron, manzil va ish vaqti bo'yicha asosiy ma'lumotlar shu yerda jamlangan."
      />

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {contactDetails.map((item) => {
          const Icon = iconMap[item.label];

          return (
            <article key={item.label} className="glass-panel p-4 md:p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-[16px] bg-forest-700/12 text-forest-900">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-forest-900/70">
                    {item.label}
                  </p>
                  <h3 className="mt-2 text-[14px] font-semibold leading-5 text-forest-950">
                    {item.value}
                  </h3>
                  <p className="mt-2 text-[12px] leading-5 text-black/66">
                    {item.hint}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default LocationSection;
