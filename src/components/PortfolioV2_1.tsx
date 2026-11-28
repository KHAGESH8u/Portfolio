import React, { useState, useLayoutEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BootSequenceV2 } from './v2/BootSequenceV2';
import { GlobalStardustCanvas } from './v2/GlobalStardustCanvas';
import { NavbarV2 } from './v2/NavbarV2';
import { HeroSectionV2 } from './v2/HeroSectionV2';
import { AboutSectionV2 } from './v2/AboutSectionV2';
import { SkillsSectionV2 } from './v2/SkillsSectionV2';
import { ProjectsSectionV2 } from './v2/ProjectsSectionV2';
import { TrajectoryHonorsSection } from './sections/TrajectoryHonorsSection';
import { ContactSectionV2 } from './v2/ContactSectionV2';
import { FooterV2 } from './v2/FooterV2';

export const PortfolioV2_1: React.FC = () => {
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
      className="relative w-full h-full overflow-y-auto overflow-x-hidden bg-black text-slate-100 selection:bg-[#d4af37] selection:text-black font-sans snap-y snap-mandatory scroll-smooth isolate"
    >
      {/* Version 2.1 Custom Regal Boot Sequence Loader */}
      <AnimatePresence mode="wait">
        {isLoading && <BootSequenceV2 onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Sticky 3D Background - Stays in view while scrolling */}
      <div className="sticky top-0 left-0 w-full h-full z-[-1] pointer-events-none">
        <div className="relative w-full h-full">
          <GlobalStardustCanvas />
          <div className="absolute inset-0 w-full h-full bg-grid-pattern opacity-30 pointer-events-none" />
        </div>
      </div>

      {/* Scrollable Content - Pulled up over the background */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 40 : 0 }}
        transition={{ delay: isLoading ? 0 : 0.8, duration: 1.2, ease: 'easeOut' }}
        className="relative z-10 -mt-[100vh]"
      >
        {/* Floating Haute-Couture Navigation */}
        <NavbarV2 />

        {/* Main Editorial Flow */}
        <main className="relative z-10 flex flex-col">
          {/* 1. Hero with Gold Monoliths & Swapped Layout */}
          <HeroSectionV2 />

          {/* 2. Chapter I: Prologue & Artistry */}
          <AboutSectionV2 />

          {/* 3. Chapter II: Technical Discipline & Capabilities */}
          <SkillsSectionV2 />

          {/* 4. Chapter III: Archive Exhibition (Projects) */}
          <ProjectsSectionV2 />

          {/* 5. Chapter IV: Trajectory & Pedigree (Timeline & Honors) */}
          <TrajectoryHonorsSection theme="gold" id="trajectory" />

          {/* 6. Chapter V: Initiate Consultation (Contact) */}
          <ContactSectionV2 />
        </main>

        {/* Footer */}
        <FooterV2 />
      </motion.div>
    </div>
  );
};

export default PortfolioV2_1;
