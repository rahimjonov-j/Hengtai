import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AnalyticsScripts from './components/AnalyticsScripts';
import SalesHero from './components/SalesHero';
import CountdownBar from './components/CountdownBar';
import PainSection from './components/PainSection';
import SolutionSection from './components/SolutionSection';
import TrustSection from './components/TrustSection';
import NumbersSection from './components/NumbersSection';
import InfrastructureFunnelSection from './components/InfrastructureFunnelSection';
import PricingSection from './components/PricingSection';
import CalculatorSection from './components/CalculatorSection';
import PromotionsSection from './components/PromotionsSection';
import LocationSection from './components/LocationSection';
import FaqSection from './components/FaqSection';
import StickyLeadBar from './components/StickyLeadBar';
import ExitIntentModal from './components/ExitIntentModal';
import LeadCtaSection from './components/LeadCtaSection';
import {
  contactInfo,
  faqItems,
  heroHighlights,
  infrastructureItems,
  navigationItems,
  numbers,
  painPoints,
  pricingCards,
  promotionItems,
  solutionBullets,
  trustPoints,
  urgencyPoints,
} from './data/funnelContent';
import { aboutShowcaseItems, heroImage, videoPoster } from './data/media';
import marketPromoVideo from './assets/video/jaxon-bozor-promo.mp4';
import heroVideo from './assets/video/hero.mp4';
import brandMark from './assets/images/brand-mark.svg';
import { trackEvent } from './lib/analytics';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isExitOpen, setIsExitOpen] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState('');

  useEffect(() => {
    const hasShown = window.sessionStorage.getItem('hengtai-exit-modal-shown');

    if (hasShown) {
      return undefined;
    }

    const handleMouseOut = (event) => {
      if (event.clientY > 12) return;

      window.sessionStorage.setItem('hengtai-exit-modal-shown', 'true');
      setIsExitOpen(true);
      trackEvent('exit_intent_open');
    };

    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const handleOpenModal = () => {
    setIsExitOpen(true);
    trackEvent('sticky_cta_open');
  };

  const handleReserveFromCalculator = (interest) => {
    setSelectedInterest(interest);
    const formSection = document.getElementById('contact-form');

    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.12),transparent_28%),radial-gradient(circle_at_90%_8%,rgba(255,122,0,0.08),transparent_22%),linear-gradient(180deg,#fafdfa_0%,#f5f5f5_58%,#eef8ef_100%)] px-0 md:px-4 lg:px-6 xl:px-8">
      <AnalyticsScripts />

      <div className="mx-auto min-h-screen max-w-[430px] overflow-hidden bg-sand-100 text-forest-950 md:my-4 md:w-[calc(100%-1.5rem)] md:max-w-[1180px] md:rounded-[34px] md:border md:border-black/10 md:shadow-[0_28px_80px_rgba(17,17,17,0.08)] lg:my-5 lg:w-[calc(100%-3rem)] lg:max-w-[1380px] xl:my-6 xl:w-[calc(100%-4rem)] xl:max-w-[1480px]">
        <Header
          brandMark={brandMark}
          navigationItems={navigationItems}
          isMenuOpen={isMenuOpen}
          onToggleMenu={() => setIsMenuOpen((open) => !open)}
          onNavigate={closeMenu}
        />

        <main className="overflow-x-clip pb-24 md:pb-0">
          <SalesHero
            heroVideo={heroVideo}
            heroPoster={heroImage}
            heroHighlights={heroHighlights}
          />
          <CountdownBar />
          <PainSection painPoints={painPoints} />
          <SolutionSection
            showcaseItems={aboutShowcaseItems}
            solutionBullets={solutionBullets}
          />
          <TrustSection
            videoSrc={marketPromoVideo}
            posterSrc={videoPoster}
            trustPoints={trustPoints}
          />
          <NumbersSection numbers={numbers} />
          <InfrastructureFunnelSection infrastructureItems={infrastructureItems} />
          <PricingSection pricingCards={pricingCards} />
          <CalculatorSection onReserve={handleReserveFromCalculator} />
          <PromotionsSection promotionItems={promotionItems} />
          <LocationSection contactInfo={contactInfo} />

          <LeadCtaSection
            id="repeat-cta"
            eyebrow="Hoziroq qaror"
            title="Bugun qaror qilsangiz, ertaga foydani o‘zingiz boshqarasiz"
            description="Eng ko‘rinadigan joylar birinchi tanlanadi. Bozor ishga tushganidan keyin emas, eng yaxshi nuqtalar hali bo‘sh paytda kirish foydaliroq."
            source="mid-cta-form"
            buttonLabel="Hoziroq joy band qiling"
            points={urgencyPoints}
            dark
          />

          <FaqSection faqItems={faqItems} />

          <LeadCtaSection
            id="contact-form"
            eyebrow="Final CTA"
            title="Siz ijarada ishlaysizmi yoki o‘zingiz uchun?"
            description="Ism, telefon va qiziqayotgan kv.m yoki blokni qoldiring. Savdo bo‘limi sizga mos variant, to‘lov rejasi va bron tartibini bir qo‘ng‘iroqda tushuntiradi."
            source="final-form"
            buttonLabel="Joy band qilish"
            showInterest
            initialInterest={selectedInterest}
            points={[
              'Kv.m bo‘yicha aniq variantlar',
              'Boshlang‘ich to‘lov va oylik hisob-kitob',
              'Band qilish va hujjatlar bo‘yicha tushuntirish',
            ]}
          />
        </main>

        <Footer phoneNumber={contactInfo.phone} brandMark={brandMark} />
      </div>

      <StickyLeadBar onOpenModal={handleOpenModal} />
      <ExitIntentModal open={isExitOpen} onClose={() => setIsExitOpen(false)} />
    </div>
  );
}

export default App;
