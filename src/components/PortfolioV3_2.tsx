import React, { useState, useLayoutEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BootSequenceV3_2 } from './v3/BootSequenceV3_2';
import { GlobalCyberCanvas } from './v3/GlobalCyberCanvas';
import { NavbarV3 } from './v3/NavbarV3';
import { HeroSectionV3 } from './v3/HeroSectionV3';
import { AboutSectionV3 } from './v3/AboutSectionV3';
import { SkillsSectionV3 } from './v3/SkillsSectionV3';
import { ProjectsSectionV3 } from './v3/ProjectsSectionV3';
import { TrajectoryHonorsSection } from './sections/TrajectoryHonorsSection';
import { ContactSectionV3 } from './v3/ContactSectionV3';
import { FooterV3 } from './v3/FooterV3';

export const PortfolioV3_2: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // 1. Force container & window to top synchronously before paint
  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, []);

  // 2. Strict scroll lock & post-load top assurance
  useLayoutEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.overflowY = isLoading ? 'hidden' : 'auto';
      if (isLoading) {
        scrollContainerRef.current.scrollTop = 0;
      }
    }
    if (!isLoading && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
      requestAnimationFrame(() => {
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop = 0;
        }
      });
    }
  }, [isLoading]);

  // 3. Active clamp during load to block any browser scroll restoration events
  const handleContainerScroll = () => {
    if (isLoading && scrollContainerRef.current && scrollContainerRef.current.scrollTop !== 0) {
      scrollContainerRef.current.scrollTop = 0;
    }
  };

  return (
    <div
      ref={scrollContainerRef}
      onScroll={handleContainerScroll}
      className="relative w-full h-full overflow-y-auto overflow-x-hidden bg-black text-gray-100 selection:bg-purple-500 selection:text-black font-sans snap-y snap-mandatory scroll-smooth isolate v3-font-override"
    >
      {/* Version 3.2 Custom Boot Loader with Font Override Notice */}
      <AnimatePresence mode="wait">
        {isLoading && <BootSequenceV3_2 onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Sticky 3D Background - Stays in view while scrolling */}
      <div className="sticky top-0 left-0 w-full h-full z-[-1] pointer-events-none">
        <div className="relative w-full h-full">
          <GlobalCyberCanvas />
          <div className="absolute inset-0 w-full h-full bg-grid-pattern opacity-20 pointer-events-none" />
        </div>
      </div>

      {/* Scrollable Content - Pulled up over the background */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 40 : 0 }}
        transition={{ delay: isLoading ? 0 : 0.8, duration: 1.2, ease: 'easeOut' }}
        className="relative z-10 -mt-[100vh]"
      >
        {/* Floating Modern Header Navigation */}
        <NavbarV3 />

        {/* Main Standardized Architecture with V1 Modern Sans-Serif Typography Stack */}
        <main className="relative z-10 flex flex-col">
          <HeroSectionV3 />
          <AboutSectionV3 />
          <SkillsSectionV3 />
          <ProjectsSectionV3 />
          <TrajectoryHonorsSection theme="violet" id="trajectory" />
          <ContactSectionV3 />
        </main>

        <FooterV3 />
      </motion.div>
    </div>
  );
};

export default PortfolioV3_2;
