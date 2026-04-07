import {
  Boxes,
  CircleDollarSign,
  Globe2,
  MapPinned,
  Store,
  Truck,
} from 'lucide-react';
import SectionTitle from './SectionTitle';

const iconMap = {
  Boxes,
  CircleDollarSign,
  Globe2,
  MapPinned,
  Store,
  Truck,
};

function AdvantagesSection({ advantageItems }) {
  return (
    <section id="advantages" className="section-shell py-8">
      <div className="surface-panel overflow-hidden">
        <div className="border-b border-black/10 px-5 py-6 md:px-6 md:py-7">
          <SectionTitle
            eyebrow="Afzalliklar"
            title="Bu yerda savdo qilmaslik xato bo'ladi"
            description="Joylashuv, logistika, oqim va ombor bir markazda bo'lgani uchun HENGTAI savdo qilish uchun juda kuchli nuqta."
          />
        </div>

        <div className="grid gap-3 p-5 sm:grid-cols-2 md:grid-cols-3 md:p-6">
          {advantageItems.map((item) => {
            const Icon = iconMap[item.icon];

            return (
              <article
                key={item.title}
                className="rounded-[22px] border border-forest-900/10 bg-forest-500/25 p-4"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-[16px] bg-forest-700/12 text-forest-900">
                  <Icon size={19} />
                </div>
                <h3 className="mt-4 text-[15px] font-semibold leading-6 text-forest-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-[12px] leading-5 text-black/66">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="border-t border-black/10 bg-[linear-gradient(90deg,rgba(34,197,94,0.14),rgba(255,122,0,0.08))] px-5 py-4 md:px-6">
          <p className="text-[14px] font-semibold leading-6 text-forest-950">
            Bu yerda savdo qilmaslik xato bo'ladi. Chunki siz faqat joy emas,
            tayyor savdo tizimiga kirish imkoniyatini qo'lga kirityapsiz.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AdvantagesSection;
