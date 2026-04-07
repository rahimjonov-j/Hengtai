import { ArrowRight, Phone } from 'lucide-react';

function StickyLeadBar({ onOpenModal }) {
  return (
    <>
      <div className="fixed inset-x-0 bottom-3 z-[70] px-4 md:hidden">
        <div>
          <button type="button" onClick={onOpenModal} className="primary-button cta-attention w-full">
            <Phone size={16} />
            Hoziroq joy band qiling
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
        Joy band qilish
      </button>
    </>
  );
}

export default StickyLeadBar;
