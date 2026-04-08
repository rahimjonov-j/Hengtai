import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';

function Header({
  brandMark,
  navigationItems,
  isMenuOpen,
  onToggleMenu,
  onNavigate,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  const frameRef = useRef(0);

  useEffect(() => {
    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollYRef.current;

      setIsScrolled(currentScrollY > 18);

      if (isMenuOpen || currentScrollY <= 24) {
        setIsVisible(true);
      } else if (delta < -6) {
        setIsVisible(true);
      } else if (delta > 10 && currentScrollY > 120) {
        setIsVisible(false);
      }

      lastScrollYRef.current = currentScrollY;
      frameRef.current = 0;
    };

    const handleScroll = () => {
      if (frameRef.current) return;

      frameRef.current = window.requestAnimationFrame(updateHeader);
    };

    lastScrollYRef.current = window.scrollY;
    updateHeader();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);

      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl will-change-transform transition-[transform,opacity,background-color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none ${
        isVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-[calc(100%+0.75rem)] opacity-0'
      } ${
        isScrolled
          ? 'border-black/10 bg-sand-100/95 shadow-[0_18px_44px_rgba(17,17,17,0.08)]'
          : 'border-transparent bg-sand-100/82'
      }`}
    >
      <div
        className={`section-shell flex items-center gap-3 transition-all duration-300 md:gap-5 lg:gap-7 ${
          isScrolled ? 'py-2.5 md:py-3.5' : 'py-3.5 md:py-4'
        }`}
      >
        <a
          href="#hero"
          className="flex min-w-0 flex-1 items-center pr-1"
          onClick={onNavigate}
        >
          <img
            src={brandMark}
            alt="HENGTAI"
            className={`w-auto max-w-[138px] transition-all duration-300 sm:max-w-[184px] md:max-w-[208px] ${
              isScrolled
                ? 'h-[34px] md:h-10'
                : 'h-9 md:h-11'
            }`}
          />
        </a>

        <nav className="hidden items-center gap-2 lg:flex">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className="chip-button"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact-form"
          aria-label="Joyni band qilish"
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[18px] border border-forest-700 bg-forest-700 text-white shadow-[0_14px_34px_rgba(34,197,94,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-800 hover:border-forest-800 md:hidden ${
            isScrolled ? 'scale-[0.96]' : 'scale-100'
          }`}
        >
          <Phone size={18} />
        </a>

        <a
          href="#contact-form"
          className={`primary-button hidden md:inline-flex lg:min-h-[48px] lg:px-6 xl:px-7 ${
            isScrolled ? 'md:scale-[0.98]' : ''
          }`}
        >
          <Phone size={16} />
          Joyni band qilish
        </a>

        <button
          type="button"
          onClick={onToggleMenu}
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[18px] border border-black/10 bg-white text-forest-950 transition-all duration-300 hover:bg-forest-500/20 lg:hidden ${
            isScrolled ? 'scale-[0.96]' : 'scale-100'
          }`}
          aria-label={isMenuOpen ? "Menyuni yopish" : "Menyuni ochish"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isMenuOpen ? (
        <div className="section-shell border-t border-black/10 pb-4 pt-3 lg:hidden">
          <nav className="grid gap-2">
            {navigationItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className="flex items-center justify-between rounded-[18px] border border-black/10 bg-white px-4 py-3 text-[14px] font-medium text-forest-950 transition hover:bg-forest-500/20"
              >
                <span>{item.label}</span>
                <span className="text-black/35">0{index + 1}</span>
              </a>
            ))}

            <a
              href="#contact-form"
              onClick={onNavigate}
              className="primary-button mt-1 w-full"
            >
              <Phone size={16} />
              Joyni band qilish
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export default Header;
