import React, { useState, useLayoutEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BootSequenceV4 } from './v4/BootSequenceV4';
import { GlobalNeuralTealCanvas } from './v4/GlobalNeuralTealCanvas';
import { NavbarV4 } from './v4/NavbarV4';
import { HeroSectionV4 } from './v4/HeroSectionV4';
import { AboutSectionV4 } from './v4/AboutSectionV4';
import { SkillsSectionV4 } from './v4/SkillsSectionV4';
import { ProjectsSectionV4 } from './v4/ProjectsSectionV4';
import { TrajectoryHonorsSection } from './sections/TrajectoryHonorsSection';
import { ContactSectionV4 } from './v4/ContactSectionV4';
import { FooterV4 } from './v4/FooterV4';

export const PortfolioV4_1: React.FC = () => {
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
      className="relative w-full h-full overflow-y-auto overflow-x-hidden bg-black text-teal-50 selection:bg-teal-300 selection:text-black font-sans snap-y snap-mandatory scroll-smooth isolate"
    >
      {/* Version 4.1 Custom Sharp Angular Tensor Graph Boot Loader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <BootSequenceV4 onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Sticky 3D Background - Stays in view while scrolling */}
      <div className="sticky top-0 left-0 w-full h-full z-[-1] pointer-events-none">
        <div className="relative w-full h-full">
          <GlobalNeuralTealCanvas />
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
        <NavbarV4 />

        {/* Main Editorial Flow with Scroll Snapping & Strict Pointer Events Pass-Through */}
        <main className="relative z-10 flex flex-col">
          {/* 1. Hero with Headshot on LEFT & Personal Typography on RIGHT */}
          <HeroSectionV4 />

          {/* 2. Chapter I: Prologue & Artistry */}
          <AboutSectionV4 />

          {/* 3. Chapter II: Technical Discipline & Capabilities */}
          <SkillsSectionV4 />

          {/* 4. Chapter III: Archive Exhibition (Projects) */}
          <ProjectsSectionV4 />

          {/* 5. Chapter IV: Trajectory & Pedigree (Timeline & Honors) */}
          <TrajectoryHonorsSection theme="teal" id="trajectory" />

          {/* 6. Chapter V: Initiate Consultation (Contact) */}
          <ContactSectionV4 />
        </main>

        {/* Footer */}
        <FooterV4 />
      </motion.div>
    </div>
  );
};

export default PortfolioV4_1;
