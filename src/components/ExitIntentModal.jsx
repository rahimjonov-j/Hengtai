import { useEffect } from 'react';
import { X } from 'lucide-react';
import LeadFormCard from './LeadFormCard';

function ExitIntentModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-[#08110b]/72 p-4 backdrop-blur-sm">
      <button
        type="button"
        onClick={onClose}
        aria-label="Modalni yopish"
        className="absolute inset-0"
      />

      <div className="relative z-[1] w-full max-w-[420px] rounded-[28px] border border-white/12 bg-white p-4 shadow-[0_24px_80px_rgba(0,0,0,0.28)] md:p-5">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-sand-200 text-forest-950 shadow-[0_10px_24px_rgba(17,17,17,0.12)] transition hover:bg-white"
          aria-label="Modalni yopish"
        >
          <X size={16} />
        </button>

        <LeadFormCard
          compact
          surface={false}
          title="Ketishdan oldin joyni band qiling"
          subtitle="Raqamingizni qoldiring. Savdo menejeri eng mos blok bo'yicha tez orada bog'lanadi."
          source="exit-intent"
          buttonLabel="Menejer bilan bog'lanish"
          className="pr-12"
          onSuccess={onClose}
        />
      </div>
    </div>
  );
}

export default ExitIntentModal;
