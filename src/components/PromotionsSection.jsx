import { Gift, Sparkles, WalletCards } from 'lucide-react';
import SectionTitle from './SectionTitle';

const icons = [Gift, WalletCards, Sparkles];

function PromotionsSection({ promotionItems }) {
  return (
    <section id="promotions" className="section-shell py-8">
      <div className="surface-panel overflow-hidden">
        <div className="border-b border-black/10 px-5 py-6 md:px-6 md:py-7">
          <SectionTitle
            eyebrow="Aksiya va bonuslar"
            title="Qarorni tezlashtiradigan qo‘shimcha ustunliklar"
            description="Funnel oxirida foydalanuvchi “hozir harakat qilish” uchun yana bir sabab ko‘radi."
          />
        </div>

        <div className="grid gap-3 p-5 md:grid-cols-3 md:p-6">
          {promotionItems.map((item, index) => {
            const Icon = icons[index];

            return (
              <article key={item.title} className="rounded-[24px] border border-black/10 bg-sand-200 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[16px] bg-white text-forest-900">
                  <Icon size={18} />
                </div>
                <h3 className="mt-4 text-[15px] font-semibold text-forest-950">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-black/62">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PromotionsSection;
