import { ArrowRight, Phone } from 'lucide-react';

function StickyLeadBar({ onOpenModal }) {
  return (
    <>
      <div className="fixed inset-x-0 bottom-3 z-[70] px-4 md:hidden">
        <div className="rounded-[22px] border border-black/10 bg-white/96 p-2 shadow-[0_20px_55px_rgba(17,17,17,0.14)] backdrop-blur">
          <button type="button" onClick={onOpenModal} className="primary-button w-full">
            <Phone size={16} />
            Hoziroq joy band qiling
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenModal}
        className="fixed bottom-6 right-6 z-[70] hidden items-center gap-2 rounded-full border border-forest-700 bg-forest-700 px-5 py-3 text-[14px] font-semibold text-white shadow-[0_22px_55px_rgba(34,197,94,0.24)] transition hover:-translate-y-0.5 md:inline-flex"
      >
        <Phone size={16} />
        Joy band qilish
      </button>
    </>
  );
}

export default StickyLeadBar;
