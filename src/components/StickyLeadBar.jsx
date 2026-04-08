import { useEffect, useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';

function StickyLeadBar({ onOpenModal }) {
  const [hideOnFooter, setHideOnFooter] = useState(false);

  useEffect(() => {
    const footer = document.getElementById('site-footer');

    if (!footer || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHideOnFooter(entry.isIntersecting);
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -56px 0px',
      },
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        className={`fixed inset-x-0 bottom-3 z-[70] px-4 transition-all duration-300 md:hidden ${
          hideOnFooter ? 'pointer-events-none translate-y-6 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div>
          <button type="button" onClick={onOpenModal} className="primary-button cta-attention w-full">
            <Phone size={16} />
            Hoziroq joyni band qiling
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenModal}
        className="primary-button cta-attention fixed bottom-6 right-6 z-[70] hidden rounded-full px-5 py-3 md:inline-flex"
      >
        <Phone size={16} />
        Joyni band qilish
      </button>
    </>
  );
}

export default StickyLeadBar;
