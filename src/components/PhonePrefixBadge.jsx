import uzbekistanFlag from '../assets/images/uzbekistan-flag.svg';
import { UZ_PHONE_PREFIX } from '../lib/phone';

function PhonePrefixBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#d5ddd1] bg-[linear-gradient(135deg,#ffffff_0%,#f7faf5_100%)] px-2 py-1 text-[11px] font-semibold tracking-[0.02em] text-forest-950 shadow-[0_10px_24px_rgba(17,24,39,0.08)] xs:gap-2 xs:px-3 xs:py-1.5 xs:text-[12px]">
      <img
        src={uzbekistanFlag}
        alt="O'zbekiston bayrog'i"
        className="h-3.5 w-5 rounded-[4px] object-cover ring-1 ring-black/8 xs:h-4 xs:w-6"
      />
      <span>({UZ_PHONE_PREFIX})</span>
    </span>
  );
}

export default PhonePrefixBadge;
