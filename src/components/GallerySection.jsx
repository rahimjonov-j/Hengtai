import { useEffect, useState } from 'react';
import { PlayCircle } from 'lucide-react';
import SectionTitle from './SectionTitle';

const galleryStats = [
  { label: "Vodiydagi eng katta", value: '1-markaz' },
  { label: "Savdo uchun bloklar", value: '4500+' },
  { label: 'Qaror uchun vaqt', value: 'Hozir' },
];

function GallerySection({ galleryItems }) {
  const [activeId, setActiveId] = useState(galleryItems[0]?.id ?? null);

  useEffect(() => {
    if (!galleryItems.some((item) => item.id === activeId)) {
      setActiveId(galleryItems[0]?.id ?? null);
    }
  }, [activeId, galleryItems]);

  const activeItem =
    galleryItems.find((item) => item.id === activeId) ?? galleryItems[0];

  return (
    <section className="section-shell py-8">
      <SectionTitle
        eyebrow="Ko'rinish"
        title="HENGTAI qanday muhitda ishlashini kadrlar orqali ko'ring"
        description="Tanlangan rasmlar kirish zonalari, ichki galeriyalar, logistika va mahsulot bloklari qanday ishlashini aniq ko'rsatadi."
      />

      <div className="mt-6 space-y-4 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-4 lg:space-y-0 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="surface-panel overflow-hidden p-3 md:p-4">
          <div className="relative overflow-hidden rounded-[24px]">
            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="aspect-[4/5] w-full object-cover object-center md:aspect-[16/10] lg:min-h-[680px] lg:aspect-auto xl:min-h-[740px]"
              loading="eager"
              decoding="async"
              sizes="(min-width: 1280px) 980px, (min-width: 1024px) 68vw, (min-width: 768px) 92vw, 100vw"
            />

            <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent_0%,rgba(9,17,12,0.88)_100%)] p-4 pt-16 text-white md:p-6 md:pt-24">
              <div className="flex items-center gap-2 text-forest-600">
                <PlayCircle size={16} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">
                  Asosiy lavha
                </span>
              </div>
              <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.02em] md:text-[28px]">
                {activeItem.title}
              </h3>
              <p className="mt-2 max-w-[42rem] text-[13px] leading-6 text-white/76 md:text-[14px] md:leading-7">
                {activeItem.description}
              </p>
            </div>
          </div>
        </div>

        <div className="surface-panel p-3 md:p-4">
          <div className="hide-scrollbar grid max-h-[680px] grid-cols-2 gap-3 overflow-y-auto pr-1 xl:max-h-[740px]">
            {galleryItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`group relative overflow-hidden rounded-[22px] border bg-white text-left transition duration-300 ${
                  activeItem?.id === item.id
                    ? 'border-forest-700 shadow-[0_18px_38px_rgba(34,197,94,0.16)]'
                    : 'border-black/10 hover:-translate-y-0.5 hover:border-forest-700/20 hover:shadow-soft'
                }`}
              >
                <div className="aspect-[4/5] bg-sand-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 1280px) 180px, (min-width: 1024px) 160px, (min-width: 768px) 30vw, 48vw"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent_0%,rgba(9,17,12,0.82)_100%)] px-3 pb-3 pt-10 text-left text-white">
                  <p className="text-[12px] font-semibold leading-5">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:col-span-2">
          {galleryStats.map((item) => (
            <div key={item.label} className="surface-panel p-4 md:p-5">
              <p className="text-[18px] font-bold tracking-[-0.02em] text-forest-900 md:text-[24px]">
                {item.value}
              </p>
              <p className="mt-1 text-[12px] leading-5 text-black/66 md:text-[13px] md:leading-6">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-[22px] border border-black/10 bg-white px-4 py-3 text-[12px] leading-5 text-black/66 lg:col-span-2 md:px-5 md:py-4 md:text-[13px] md:leading-6">
          Ko'rsatilgan rasmlar HENGTAIning kirish zonalari, savdo galereyalari,
          mahsulot bloklari va logistika yechimlarini bevosita ko'rsatadi.
        </div>
      </div>
    </section>
  );
}

export default GallerySection;
