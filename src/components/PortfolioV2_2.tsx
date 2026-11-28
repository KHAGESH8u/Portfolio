import React, { useState, useLayoutEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BootSequenceV5 } from './v5/BootSequenceV5';
import { GlobalNeuralGoldCanvas } from './v5/GlobalNeuralGoldCanvas';
import { NavbarV5 } from './v5/NavbarV5';
import { HeroSectionV5 } from './v5/HeroSectionV5';
import { AboutSectionV5 } from './v5/AboutSectionV5';
import { SkillsSectionV5 } from './v5/SkillsSectionV5';
import { ProjectsSectionV5 } from './v5/ProjectsSectionV5';
import { TrajectoryHonorsSection } from './sections/TrajectoryHonorsSection';
import { ContactSectionV5 } from './v5/ContactSectionV5';
import { FooterV5 } from './v5/FooterV5';

export const PortfolioV2_2: React.FC = () => {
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
      {/* Version 2.2 Custom Tech-Driven Biometric AI Core Boot Loader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <BootSequenceV5 onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Sticky 3D Background - Stays in view while scrolling */}
      <div className="sticky top-0 left-0 w-full h-full z-[-1] pointer-events-none">
        <div className="relative w-full h-full">
          <GlobalNeuralGoldCanvas />
          <div className="absolute inset-0 w-full h-full bg-grid-pattern opacity-15 pointer-events-none" />
        </div>
      </div>

      {/* Scrollable Content - Pulled up over the background */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 40 : 0 }}
        transition={{ delay: isLoading ? 0 : 0.8, duration: 1.2, ease: 'easeOut' }}
        className="relative z-10 -mt-[100vh] w-full flex flex-col pointer-events-none"
      >
        {/* Floating Haute-Couture Navigation */}
        <NavbarV5 />

        {/* Main Editorial Flow with Strict Pointer Events Pass-Through */}
        <main className="relative z-10 flex flex-col">
          {/* 1. Hero with Headshot on LEFT & Name/Role on RIGHT */}
          <HeroSectionV5 />

          {/* 2. Chapter I: Prologue & Artistry */}
          <AboutSectionV5 />

          {/* 3. Chapter II: Technical Discipline & Capabilities */}
          <SkillsSectionV5 />

          {/* 4. Chapter III: Archive Exhibition (Projects) */}
          <ProjectsSectionV5 />

          {/* 5. Chapter IV: Trajectory & Pedigree (Timeline & Honors) */}
          <TrajectoryHonorsSection theme="gold" id="trajectory" />

          {/* 6. Chapter V: Initiate Consultation (Contact) */}
          <ContactSectionV5 />
        </main>

        {/* Footer */}
        <FooterV5 />
      </motion.div>
    </div>
  );
};

export default PortfolioV2_2;
