import React, { useState, useLayoutEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BootSequenceV4_2 } from './v4/BootSequenceV4_2';
import { GlobalNeuralTealCanvasV4_2 } from './v4/GlobalNeuralTealCanvasV4_2';
import { NavbarV4 } from './v4/NavbarV4';
import { HeroSectionV4 } from './v4/HeroSectionV4';
import { AboutSectionV4 } from './v4/AboutSectionV4';
import { SkillsSectionV4 } from './v4/SkillsSectionV4';
import { ProjectsSectionV4 } from './v4/ProjectsSectionV4';
import { TrajectoryHonorsSection } from './sections/TrajectoryHonorsSection';
import { ContactSectionV4 } from './v4/ContactSectionV4';
import { FooterV4 } from './v4/FooterV4';

export const PortfolioV4_2: React.FC = () => {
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
      className="relative w-full h-full overflow-y-auto overflow-x-hidden bg-black text-slate-300 selection:bg-teal-500/30 selection:text-white font-sans snap-y snap-mandatory scroll-smooth isolate [&_.text-white]:text-slate-300 [&_.text-teal-50]:text-cyan-100"
    >
      {/* Version 4.2 Subdued Neural Tensor Boot Loader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <BootSequenceV4_2 onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Sticky 3D Background - Stays in view while scrolling */}
      <div className="sticky top-0 left-0 w-full h-full z-[-1] pointer-events-none">
        <div className="relative w-full h-full">
          <GlobalNeuralTealCanvasV4_2 />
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
        {/* Floating Haute-Couture Navigation */}
        <NavbarV4 />

        {/* Main Editorial Flow with Scroll Snapping & Strict Pointer Events Pass-Through */}
        <main className="relative z-10 flex flex-col">
          <HeroSectionV4 />
          <AboutSectionV4 />
          <SkillsSectionV4 />
          <ProjectsSectionV4 />
          <TrajectoryHonorsSection theme="teal" id="trajectory" />
          <ContactSectionV4 />
        </main>

        <FooterV4 />
      </motion.div>
    </div>
  );
};

export default PortfolioV4_2;
