import React, { useState, useLayoutEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BootSequenceV6_2 } from './v6/BootSequenceV6_2';
import { GlobalBioDigitalCanvasV6_2 } from './v6/GlobalBioDigitalCanvasV6_2';
import { NavbarV6 } from './v6/NavbarV6';
import { HeroSectionV6 } from './v6/HeroSectionV6';
import { AboutSectionV6 } from './v6/AboutSectionV6';
import { SkillsSectionV6 } from './v6/SkillsSectionV6';
import { ProjectsSectionV6 } from './v6/ProjectsSectionV6';
import { TrajectoryHonorsSection } from './sections/TrajectoryHonorsSection';
import { ContactSectionV6 } from './v6/ContactSectionV6';
import { FooterV6 } from './v6/FooterV6';

export const PortfolioV5_2: React.FC = () => {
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
      className="relative w-full h-full overflow-y-auto overflow-x-hidden bg-black text-emerald-100 selection:bg-emerald-400 selection:text-black font-sans snap-y snap-mandatory scroll-smooth isolate [&_.border-emerald-500\/20]:border-emerald-400/25 [&_.text-emerald-400]:text-emerald-300"
    >
      {/* Version 5.2 Fresh Bio-Digital Blooming Seed Boot Loader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <BootSequenceV6_2 onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Sticky 3D Background - Stays in view while scrolling */}
      <div className="sticky top-0 left-0 w-full h-full z-[-1] pointer-events-none">
        <div className="relative w-full h-full">
          <GlobalBioDigitalCanvasV6_2 />
          <div className="absolute inset-0 w-full h-full bg-grid-pattern opacity-10 pointer-events-none" />
        </div>
      </div>

      {/* Scrollable Content - Pulled up over the background */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 40 : 0 }}
        transition={{ delay: isLoading ? 0 : 0.8, duration: 1.2, ease: 'easeOut' }}
        className="relative z-10 -mt-[100vh] w-full flex flex-col pointer-events-none"
      >
        {/* Floating Bio-Digital Navigation */}
        <NavbarV6 />

        {/* Main Content Architecture */}
        <main className="relative z-10 flex flex-col">
          <HeroSectionV6 />
          <AboutSectionV6 />
          <SkillsSectionV6 />
          <ProjectsSectionV6 />
          <TrajectoryHonorsSection theme="emerald" id="trajectory" />
          <ContactSectionV6 />
        </main>

        <FooterV6 />
      </motion.div>
    </div>
  );
};

export default PortfolioV5_2;
