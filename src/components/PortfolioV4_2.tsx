import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BootSequenceV4_2 } from './v4/BootSequenceV4_2';
import { GlobalNeuralTealCanvasV4_2 } from './v4/GlobalNeuralTealCanvasV4_2';
import { NavbarV4 } from './v4/NavbarV4';
import { HeroSectionV4 } from './v4/HeroSectionV4';
import { AboutSectionV4 } from './v4/AboutSectionV4';
import { SkillsSectionV4 } from './v4/SkillsSectionV4';
import { ProjectsSectionV4 } from './v4/ProjectsSectionV4';
import { TimelineSectionV4 } from './v4/TimelineSectionV4';
import { AccoladesSectionV4 } from './v4/AccoladesSectionV4';
import { ContactSectionV4 } from './v4/ContactSectionV4';
import { FooterV4 } from './v4/FooterV4';

export const PortfolioV4_2: React.FC = () => {
  // Two-stage transition: 'booting' -> 'canvas-revealed' -> 'ui-ready'
  const [phase, setPhase] = useState<'booting' | 'canvas-revealed' | 'ui-ready'>('booting');

  const handleBootComplete = () => {
    setPhase('canvas-revealed');
    setTimeout(() => {
      setPhase('ui-ready');
    }, 500);
  };

  const isUiReady = phase === 'ui-ready';

  return (
    <div className="relative w-full h-full overflow-y-auto overflow-x-hidden bg-black text-slate-300 selection:bg-teal-500/30 selection:text-white font-sans snap-y snap-mandatory scroll-smooth isolate [&_.text-white]:text-slate-300 [&_.text-teal-50]:text-cyan-100">
      {/* Version 4.2 Subdued Neural Tensor Boot Loader */}
      <AnimatePresence mode="wait">
        {phase === 'booting' && (
          <BootSequenceV4_2 onComplete={handleBootComplete} />
        )}
      </AnimatePresence>

      {/* Subdued Viewport-Fixed Neural Network Canvas */}
      <GlobalNeuralTealCanvasV4_2 />

      {/* Subtle royal background grid texture overlay */}
      <div className="absolute inset-0 w-full h-full bg-grid-pattern opacity-10 pointer-events-none z-[-1]" />

      {/* Staggered Fade-in of UI Navigation & Main Architecture */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isUiReady ? 1 : 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full flex flex-col pointer-events-none"
      >
        {/* Floating Haute-Couture Navigation */}
        <NavbarV4 />

        {/* Main Editorial Flow with Scroll Snapping & Strict Pointer Events Pass-Through */}
        <main className="relative z-10 flex flex-col pointer-events-none">
          <HeroSectionV4 />
          <AboutSectionV4 />
          <SkillsSectionV4 />
          <ProjectsSectionV4 />
          <TimelineSectionV4 />
          <AccoladesSectionV4 />
          <ContactSectionV4 />
        </main>

        <FooterV4 />
      </motion.div>
    </div>
  );
};

export default PortfolioV4_2;
