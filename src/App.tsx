import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { BrandMarquee } from './components/BrandMarquee';
import { Hero } from './components/Hero';
import { EcosystemBanner } from './components/EcosystemBanner';
import { ServicesSection } from './components/ServicesSection';
import { FeaturedSpotlight } from './components/FeaturedSpotlight';
import { HowItWorks } from './components/HowItWorks';
import { EngagementPlans } from './components/EngagementPlans';
import { WhoWeHelp } from './components/WhoWeHelp';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BookingModal, type BookingModalState } from './components/BookingModal';
import type { ServiceItem } from './data/services';

const INITIAL_MODAL: BookingModalState = {
  isOpen: false,
  serviceTitle: 'OPD Consultation Assistance',
};

export const App: React.FC = () => {
  const [modal, setModal] = useState<BookingModalState>(INITIAL_MODAL);

  const openBooking = useCallback(
    (presetTitle?: string, initialDetails?: string, plan?: string) => {
      setModal({
        isOpen: true,
        serviceTitle: presetTitle || 'OPD Consultation Assistance',
        initialDetails,
        plan,
      });
    },
    []
  );

  const handleBookService = useCallback((service: ServiceItem) => {
    setModal({
      isOpen: true,
      serviceTitle: service.title,
      category: service.categoryLabel,
    });
  }, []);

  const handleSelectPlan = useCallback((planTitle: string) => {
    setModal({
      isOpen: true,
      serviceTitle: 'OPD Consultation Assistance',
      plan: planTitle,
    });
  }, []);

  const handleOpenCustom = useCallback((initialDetails?: string) => {
    setModal({
      isOpen: true,
      serviceTitle: 'Custom Home or Work Task',
      initialDetails,
    });
  }, []);

  const closeModal = useCallback(() => {
    setModal((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFDF9] text-[#0B1F44]">
        <ScrollProgress />
        <Navbar onOpenBooking={(title) => openBooking(title)} />
        <main>
          <EcosystemBanner onOpenBooking={(title) => openBooking(title)} />
          <BrandMarquee />
          <Hero onOpenBooking={(title, details) => openBooking(title, details)} />
          <ServicesSection
            onBookService={handleBookService}
            onOpenCustomBooking={handleOpenCustom}
          />
          <FeaturedSpotlight
            onOpenBooking={(title, details) => openBooking(title, details)}
          />
          <HowItWorks />
          <EngagementPlans onSelectPlan={handleSelectPlan} />
          <WhoWeHelp />
        </main>
        <Footer onOpenBooking={(title) => openBooking(title)} />
        <FloatingWhatsApp onOpenBooking={() => openBooking()} />
        <BookingModal state={modal} onClose={closeModal} />
      </div>
    </MotionConfig>
  );
};

export default App;
