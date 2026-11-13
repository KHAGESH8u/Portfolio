import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BootSequenceV6_2 } from './v6/BootSequenceV6_2';
import { GlobalBioDigitalCanvasV6_2 } from './v6/GlobalBioDigitalCanvasV6_2';
import { NavbarV6 } from './v6/NavbarV6';
import { HeroSectionV6 } from './v6/HeroSectionV6';
import { AboutSectionV6 } from './v6/AboutSectionV6';
import { SkillsSectionV6 } from './v6/SkillsSectionV6';
import { ProjectsSectionV6 } from './v6/ProjectsSectionV6';
import { TimelineSectionV6 } from './v6/TimelineSectionV6';
import { AccoladesSectionV6 } from './v6/AccoladesSectionV6';
import { ContactSectionV6 } from './v6/ContactSectionV6';
import { FooterV6 } from './v6/FooterV6';

export const PortfolioV6_2: React.FC = () => {
  const [phase, setPhase] = useState<'booting' | 'canvas-revealed' | 'ui-ready'>('booting');

  const handleBootComplete = () => {
    setPhase('canvas-revealed');
    setTimeout(() => {
      setPhase('ui-ready');
    }, 500);
  };

  const isUiReady = phase === 'ui-ready';

  return (
    <div className="relative w-full h-full overflow-y-auto overflow-x-hidden bg-black text-emerald-100 selection:bg-emerald-400 selection:text-black font-sans snap-y snap-mandatory scroll-smooth isolate [&_.border-emerald-500\/20]:border-emerald-400/25 [&_.text-emerald-400]:text-emerald-300">
      {/* Version 6.2 Fresh Bio-Digital Blooming Seed Boot Loader */}
      <AnimatePresence mode="wait">
        {phase === 'booting' && (
          <BootSequenceV6_2 onComplete={handleBootComplete} />
        )}
      </AnimatePresence>

      {/* Viewport-Fixed Fresh Bioluminescent 3D Bio-Digital Canvas */}
      <GlobalBioDigitalCanvasV6_2 />

      {/* Subtle organic mesh grid pattern */}
      <div className="absolute inset-0 w-full h-full bg-grid-pattern opacity-10 pointer-events-none z-[-1]" />

      {/* UI Navigation & Main Content Architecture */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isUiReady ? 1 : 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full flex flex-col pointer-events-none"
      >
        <NavbarV6 />

        <main className="relative z-10 flex flex-col pointer-events-none">
          <HeroSectionV6 />
          <AboutSectionV6 />
          <SkillsSectionV6 />
          <ProjectsSectionV6 />
          <TimelineSectionV6 />
          <AccoladesSectionV6 />
          <ContactSectionV6 />
        </main>

        <FooterV6 />
      </motion.div>
    </div>
  );
};

export default PortfolioV6_2;
