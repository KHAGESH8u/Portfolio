import React from 'react';
import { motion } from 'framer-motion';
import { User, Terminal, Code2, Award, Zap } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { GlassCard } from '../ui/GlassCard';
import { ABOUT_DATA, HERO_DATA } from '../../data/portfolioData';

export const AboutSection: React.FC = () => {
  const statIcons = [Zap, Award, Code2, Terminal];

  return (
    <section id="about" className="relative w-full min-h-screen snap-start flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-auto">
      {/* Background ambient subtle glow */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <SectionHeader
        badge="01 // PROFILE"
        title="About Me"
        subtitle={ABOUT_DATA.subtitle}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: 3-Paragraph Personal Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          className="lg:col-span-7 flex flex-col justify-between"
        >
          <GlassCard glowColor="cyan" className="p-8 sm:p-10 h-full flex flex-col justify-between">
            <div>
              {/* Enlarged Header Bar inside card */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-7 pb-5 border-b border-white/15">
                <div className="flex items-center space-x-3.5">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm md:text-base font-bold text-white tracking-wider uppercase">
                      {ABOUT_DATA.fullName}
                    </h3>
                    <p className="text-xs md:text-sm font-mono text-cyan-400 mt-0.5">
                      {HERO_DATA.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bio Paragraphs */}
              <div className="space-y-5">
                <p className="text-slate-100 text-base md:text-lg leading-relaxed font-normal">
                  {ABOUT_DATA.bioParagraph1}
                </p>
                <p className="text-slate-200 text-base md:text-lg leading-relaxed font-normal">
                  {ABOUT_DATA.bioParagraph2}
                </p>
                <p className="text-slate-300 text-base md:text-lg leading-relaxed font-normal">
                  {ABOUT_DATA.bioParagraph3}
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Right Column: Competency, Interest & Soft Skill Pill Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.15 }}
          className="lg:col-span-5 flex flex-col justify-between gap-4 h-full"
        >
          {ABOUT_DATA.quickFacts.map((fact, index) => {
            const IconComp = statIcons[index % statIcons.length];
            const items = fact.value.split(',').map((item) => item.trim());
            return (
              <GlassCard
                key={index}
                glowColor="purple"
                interactive
                className="p-6 flex-1 flex flex-col justify-center gap-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs md:text-sm font-mono font-semibold text-cyan-400 uppercase tracking-wider">
                    {fact.label}
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
                    <IconComp className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="text-xs md:text-sm px-3 py-1.5 rounded-lg bg-white/5 border border-white/15 text-slate-100 font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};
