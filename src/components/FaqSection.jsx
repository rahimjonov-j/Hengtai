import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';

function FaqSection({ faqItems }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-shell py-8">
      <div className="surface-panel overflow-hidden">
        <div className="border-b border-black/8 px-5 py-6 md:px-6 md:py-7">
          <Reveal>
            <SectionTitle
              eyebrow="FAQ"
              title="Eng ko'p beriladigan savollar"
              description="Mijozlarda tug'iladigan asosiy savollarga shu yerning o'zida javob topasiz."
            />
          </Reveal>
        </div>

        <div className="grid gap-3 p-5 md:p-6">
          {faqItems.map((item, index) => {
            const isOpen = index === openIndex;

            return (
              <Reveal key={item.question} delay={index * 80}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full rounded-[22px] border border-black/8 bg-white px-4 py-4 text-left transition duration-300 hover:border-forest-700/20 hover:shadow-[0_18px_40px_rgba(17,17,17,0.06)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[15px] font-semibold text-forest-950">
                      {item.question}
                    </p>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </div>
                  {isOpen ? (
                    <p className="mt-3 max-w-[50rem] text-[13px] leading-6 text-black/58">
                      {item.answer}
                    </p>
                  ) : null}
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
