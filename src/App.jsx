import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import CategoriesSection from './components/CategoriesSection';
import AdvantagesSection from './components/AdvantagesSection';
import GallerySection from './components/GallerySection';
import VideoSection from './components/VideoSection';
import WhyBuySection from './components/WhyBuySection';
import CTASection from './components/CTASection';
import ContactForm from './components/ContactForm';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import {
  navigationItems,
  heroBadges,
  heroMetrics,
  projectSignals,
  advantageItems,
  infrastructureItems,
  urgencyCards,
  lossItems,
  contactDetails,
  activityOptions,
} from './data/content';
import {
  aboutShowcaseItems,
  galleryItems,
  heroImage,
  videoPoster,
} from './data/media';
import marketPromoVideo from './assets/video/jaxon-bozor-promo.mp4';
import brandMark from './assets/images/brand-mark.svg';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.12),transparent_28%),radial-gradient(circle_at_90%_8%,rgba(255,122,0,0.08),transparent_22%),linear-gradient(180deg,#fafdfa_0%,#f5f5f5_58%,#eef8ef_100%)] px-0 md:px-4 lg:px-6 xl:px-8">
      <div className="mx-auto min-h-screen max-w-[430px] bg-sand-100 text-forest-950 md:my-4 md:w-[calc(100%-1.5rem)] md:max-w-[1160px] md:rounded-[34px] md:border md:border-black/10 md:shadow-[0_28px_80px_rgba(17,17,17,0.08)] lg:my-5 lg:w-[calc(100%-3rem)] lg:max-w-[1340px] xl:my-6 xl:w-[calc(100%-4rem)] xl:max-w-[1480px] 2xl:max-w-[1560px]">
        <Header
          brandMark={brandMark}
          navigationItems={navigationItems}
          isMenuOpen={isMenuOpen}
          onToggleMenu={() => setIsMenuOpen((open) => !open)}
          onNavigate={closeMenu}
        />

        <main className="overflow-x-clip">
          <Hero
            heroImage={heroImage}
            heroBadges={heroBadges}
            heroMetrics={heroMetrics}
          />
          <AboutSection
            projectSignals={projectSignals}
            showcaseItems={aboutShowcaseItems}
          />
          <AdvantagesSection advantageItems={advantageItems} />
          <CategoriesSection infrastructureItems={infrastructureItems} />
          <GallerySection galleryItems={galleryItems} />
          <VideoSection videoSrc={marketPromoVideo} posterSrc={videoPoster} />
          <WhyBuySection urgencyCards={urgencyCards} />
          <CTASection lossItems={lossItems} />
          <ContactForm activityOptions={activityOptions} />
          <LocationSection contactDetails={contactDetails} />
        </main>

        <Footer phoneNumber={contactDetails[0]?.value} brandMark={brandMark} />
      </div>
    </div>
  );
}

export default App;
