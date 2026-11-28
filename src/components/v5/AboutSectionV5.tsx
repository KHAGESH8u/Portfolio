import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Crown, Feather, Landmark } from 'lucide-react';
import { ABOUT_DATA, HERO_DATA } from '../../data/portfolioData';

export const AboutSectionV5: React.FC = () => {
  const statIcons = [Crown, Landmark, Feather, Sparkles];

  return (
    <section id="about-v5" className="relative w-full min-h-screen snap-start flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-[#38165e]/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto mb-20 pointer-events-none">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-black/40 border border-[#d4af37]/30 backdrop-blur-md text-xs font-serif text-[#eed98d] tracking-widest uppercase mb-4 pointer-events-auto">
          <span>PROLOGUE // ENGINEERING PHILOSOPHY</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-white">
          <span className="bg-gradient-to-r from-[#fcf8e8] via-[#e5c158] to-[#d4af37] bg-clip-text text-transparent">
            {ABOUT_DATA.heading}
          </span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-300 font-light font-sans max-w-xl mx-auto leading-relaxed">
          {ABOUT_DATA.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pointer-events-none">
        
        {/* Left Column: Editorial 2-Paragraph Bio */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 90, damping: 20 }}
          className="lg:col-span-7 flex flex-col justify-between pointer-events-auto"
        >
          <div className="relative rounded-3xl bg-black/40 backdrop-blur-md border border-[#d4af37]/25 p-8 sm:p-12 shadow-[0_15px_50px_rgba(0,0,0,0.7)] h-full flex flex-col justify-between">
            {/* Top gold line accent */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#eed98d] to-transparent pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#d4af37]/15">
                <span className="font-serif text-xs uppercase tracking-[0.2em] text-[#d4af37]">
                  {ABOUT_DATA.fullName}
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  {HERO_DATA.location}
                </span>
              </div>

              {/* Bio Paragraph 1 with drop cap */}
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-light mb-6 font-sans">
                <span className="float-left text-5xl font-serif text-[#e5c158] leading-none pr-3 pt-1 font-bold">
                  {ABOUT_DATA.bioParagraph1.charAt(0)}
                </span>
                {ABOUT_DATA.bioParagraph1.slice(1)}
              </p>

              {/* Bio Paragraph 2 */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light font-sans">
                {ABOUT_DATA.bioParagraph2}
              </p>
            </div>

            {/* Core pillars */}
            <div className="mt-10 pt-6 border-t border-[#d4af37]/15 flex flex-wrap gap-2.5">
              {ABOUT_DATA.focusAreas.map((area) => (
                <span
                  key={area}
                  className="px-3.5 py-1.5 rounded-full bg-black/40 border border-[#d4af37]/25 backdrop-blur-md text-xs font-serif text-[#eed98d] tracking-wide"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Royal Quick Facts stacked vertically */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 h-full pointer-events-none">
          {ABOUT_DATA.quickFacts.map((fact, index) => {
            const IconComp = statIcons[index % statIcons.length];
            return (
              <motion.div
                key={fact.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ type: 'spring', stiffness: 90, damping: 20, delay: index * 0.08 }}
                className="flex-1 relative rounded-2xl bg-black/40 backdrop-blur-md border border-[#d4af37]/25 p-6 sm:p-7 shadow-xl flex items-center justify-between gap-4 group hover:border-[#eed98d]/50 transition-colors pointer-events-auto"
              >
                <div>
                  <div className="text-[11px] font-mono tracking-widest text-[#d4af37] uppercase mb-1.5 whitespace-nowrap">
                    {fact.label}
                  </div>
                  <div className="font-serif text-lg sm:text-xl font-normal text-white tracking-tight">
                    {fact.value}
                  </div>
                </div>
                <div className="w-11 h-11 rounded-full border border-[#d4af37]/40 flex items-center justify-center text-[#e5c158] shrink-0">
                  <IconComp className="w-5 h-5" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default AboutSectionV5;
