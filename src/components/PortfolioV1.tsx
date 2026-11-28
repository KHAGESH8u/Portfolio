import React, { useState, useLayoutEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BootSequence } from './ui/BootSequence';
import { HeroCanvas } from './3d/HeroCanvas';
import { Navbar } from './sections/Navbar';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { BentoMatrix } from './sections/BentoMatrix';
import { ProjectsSection } from './sections/ProjectsSection';
import { TrajectoryHonorsSection } from './sections/TrajectoryHonorsSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './sections/Footer';

export const PortfolioV1: React.FC = () => {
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
      className="relative w-full h-full overflow-y-auto overflow-x-hidden bg-black text-slate-100 selection:bg-cyan-500 selection:text-black snap-y snap-mandatory scroll-smooth isolate"
    >
      {/* Immersive High-Tech Boot Sequence Loader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <BootSequence onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Sticky 3D Background - Stays in view while scrolling */}
      <div className="sticky top-0 left-0 w-full h-full z-[-1] pointer-events-none">
        <div className="relative w-full h-full">
          <HeroCanvas />
          <div className="absolute inset-0 w-full h-full bg-grid-pattern opacity-100 pointer-events-none" />
        </div>
      </div>

      {/* Scrollable Content - Pulled up over the background */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 40 : 0 }}
        transition={{ delay: isLoading ? 0 : 0.8, duration: 1.2, ease: 'easeOut' }}
        className="relative z-10 -mt-[100vh]"
      >
        {/* Floating Glass Navigation Header */}
        <div className="relative z-50 pointer-events-none">
          <Navbar />
        </div>

        {/* Main Single-Page Flow */}
        <main className="relative z-10 flex flex-col">
          <HeroSection />
          <AboutSection />
          <BentoMatrix />
          <ProjectsSection />
          <TrajectoryHonorsSection theme="cyan" id="trajectory" />
          <ContactSection />
        </main>

        <Footer />
      </motion.div>
    </div>
  );
};

export default PortfolioV1;
