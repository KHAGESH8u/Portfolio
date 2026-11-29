import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Crown, Feather, Landmark } from 'lucide-react';
import { ABOUT_DATA, HERO_DATA } from '../../data/portfolioData';

export const AboutSectionV3: React.FC = () => {
  const statIcons = [Crown, Landmark, Feather, Sparkles];

  return (
    <section
      id="about-v3"
      className="relative w-full min-h-screen snap-start flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-auto"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-purple-600/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 pointer-events-none">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-xs font-serif text-purple-200 tracking-widest uppercase mb-4 pointer-events-auto">
            <span>01 // PROFILE</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-white">
            <span className="bg-gradient-to-r from-white via-purple-100 to-fuchsia-300 bg-clip-text text-transparent">
              {ABOUT_DATA.heading}
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-200 font-light font-sans max-w-xl mx-auto leading-relaxed">
            {ABOUT_DATA.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pointer-events-none">
          
          {/* Left Column: Editorial 2-Paragraph Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 20 }}
            className="lg:col-span-7 flex flex-col justify-between pointer-events-none"
          >
            <div className="relative rounded-3xl bg-black/80 backdrop-blur-3xl border border-purple-500/25 p-7 sm:p-10 shadow-[0_15px_50px_rgba(0,0,0,0.8)] h-full flex flex-col justify-between pointer-events-auto">
              {/* Top specular line accent */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400 to-transparent pointer-events-none" />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-7 pb-4 border-b border-purple-500/20">
                  <span className="font-serif text-sm md:text-base font-bold uppercase tracking-wider text-purple-200">
                    {ABOUT_DATA.fullName}
                  </span>
                  <span className="text-xs md:text-sm font-mono text-purple-300">
                    {HERO_DATA.location}
                  </span>
                </div>

                <div className="space-y-5">
                  {/* Bio Paragraph 1 with drop cap */}
                  <p className="text-gray-100 text-base md:text-lg leading-relaxed font-light font-sans">
                    <span className="float-left text-5xl font-serif text-purple-300 leading-none pr-3 pt-1 font-bold">
                      {ABOUT_DATA.bioParagraph1.charAt(0)}
                    </span>
                    {ABOUT_DATA.bioParagraph1.slice(1)}
                  </p>

                  {/* Bio Paragraph 2 */}
                  <p className="text-gray-200 text-base md:text-lg leading-relaxed font-light font-sans">
                    {ABOUT_DATA.bioParagraph2}
                  </p>

                  {/* Bio Paragraph 3 */}
                  <p className="text-gray-300 text-base md:text-lg leading-relaxed font-light font-sans">
                    {ABOUT_DATA.bioParagraph3}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3 Stat Cards stacked vertically */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 20, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between gap-4 h-full pointer-events-none"
          >
            {ABOUT_DATA.quickFacts.map((fact, index) => {
              const IconComp = statIcons[index % statIcons.length];
              const items = fact.value.split(',').map((item) => item.trim());
              return (
                <div
                  key={index}
                  className="flex-1 rounded-2xl bg-black/80 backdrop-blur-2xl border border-purple-500/25 p-6 flex flex-col justify-center gap-3.5 hover:border-purple-400/50 hover:shadow-[0_0_25px_rgba(168,85,247,0.25)] transition-all duration-300 pointer-events-auto"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-xs md:text-sm font-mono font-semibold uppercase tracking-wider text-purple-300">
                      {fact.label}
                    </div>
                    <div className="w-9 h-9 rounded-full border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0">
                      <IconComp className="w-4 h-4 text-purple-400" />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="text-xs md:text-sm px-3 py-1.5 rounded-full bg-purple-950/70 border border-purple-500/25 text-white font-sans"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSectionV3;
