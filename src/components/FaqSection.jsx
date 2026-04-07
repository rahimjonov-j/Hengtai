import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionTitle from './SectionTitle';

function FaqSection({ faqItems }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-shell py-8">
      <div className="surface-panel overflow-hidden">
        <div className="border-b border-black/10 px-5 py-6 md:px-6 md:py-7">
          <SectionTitle
            eyebrow="FAQ"
            title="Mijozni ushlab qoladigan asosiy javoblar"
            description="Sotuvdagi eng katta to‘siqlar odatda shu yerda yopiladi."
          />
        </div>

        <div className="grid gap-3 p-5 md:p-6">
          {faqItems.map((item, index) => {
            const isOpen = index === openIndex;

            return (
              <button
                key={item.question}
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="rounded-[22px] border border-black/10 bg-white px-4 py-4 text-left transition hover:border-forest-700/20"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[15px] font-semibold text-forest-950">
                    {item.question}
                  </p>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 transition ${isOpen ? 'rotate-180' : ''}`}
                  />
                </div>
                {isOpen ? (
                  <p className="mt-3 max-w-[50rem] text-[13px] leading-6 text-black/62">
                    {item.answer}
                  </p>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
