import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { HERO_DATA } from '../../data/portfolioData';
import { TypewriterText } from '../ui/TypewriterText';

export const HeroSectionV5: React.FC = () => {
  return (
    <section
      id="hero-v5"
      className="relative w-full min-h-screen snap-start flex items-center justify-center overflow-hidden py-16 pointer-events-none"
    >
      {/* Royal aubergine & antique gold ambient illumination */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-[radial-gradient(circle_at_center,rgba(126,34,206,0.2)_0%,rgba(88,28,135,0.14)_40%,transparent_70%)] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#d4af37]/10 rounded-full blur-[170px] pointer-events-none" />

      {/* Foreground Container: Substantial top padding prevents navbar collision and breathes */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pointer-events-none pt-28 sm:pt-32 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center pointer-events-none">
          
          {/* Left Column (lg:col-span-5): High-Fashion Luxury Headshot Container */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 90, damping: 20, delay: 0.15 }}
              className="relative w-72 sm:w-84 md:w-96 pointer-events-auto"
            >
              {/* Outer Antique Gold Ambient Halo */}
              <div className="absolute -inset-3 rounded-[32px] bg-gradient-to-tr from-[#d4af37]/25 via-[#38165e]/30 to-[#e5c158]/25 blur-2xl opacity-60 pointer-events-none" />

              {/* Frame Container with Translucent Frosted Glass */}
              <div className="relative rounded-[28px] bg-black/40 backdrop-blur-md border border-[#d4af37]/30 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
                {/* Gold specular highlight edge */}
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#eed98d] to-transparent pointer-events-none" />

                {/* Portrait container */}
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#d4af37]/25">
                  <img
                    src={HERO_DATA.avatarUrl}
                    alt={HERO_DATA.name}
                    className="w-full h-full object-cover object-top filter sepia-[15%] contrast-[110%] hover:sepia-0 transition-all duration-700"
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                  />
                  {/* Subtle warm vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                  {/* Museum Placard Style Caption */}
                  <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-black/40 backdrop-blur-md border border-[#d4af37]/30 pointer-events-none">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-serif font-bold text-[#eed98d] tracking-wider">
                          {HERO_DATA.fullName}
                        </div>
                        <div className="text-[10px] font-mono text-[#d4af37]/80 tracking-widest mt-0.5">
                          AI & DATA SCIENCE
                        </div>
                      </div>
                      <div className="text-[10px] font-mono px-2.5 py-1 rounded-md border border-[#d4af37]/40 text-[#e5c158] bg-[#d4af37]/10 font-medium uppercase tracking-wider">
                        ALL SYSTEMS NOMINAL
                      </div>
                    </div>
                  </div>
                </div>

                {/* Archival Details under Portrait */}
                <div className="mt-3.5 px-2 flex items-center justify-between text-[11px] font-mono text-[#eed98d]/90">
                  <span className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e5c158] animate-pulse shrink-0" />
                    <span>{HERO_DATA.location}</span>
                  </span>
                  <span className="text-[#d4af37]/80 font-bold uppercase">ONLINE</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column (lg:col-span-7): Haute-Couture Typography & Architecture */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left pointer-events-none">
            
            {/* Archival Classification Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-black/40 border border-[#d4af37]/40 backdrop-blur-md text-xs font-serif text-[#eed98d] tracking-widest uppercase shadow-[0_0_20px_rgba(212,175,55,0.15)] pointer-events-auto"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#e5c158]" />
              <span>AUBERGINE & GOLD NEURAL EDITION // 2026 ARCHIVE</span>
            </motion.div>

            {/* Oversized Editorial Name & Epithet */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.2 }}
                className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-normal tracking-tight text-white leading-[1.12] pb-2"
              >
                <span className="inline-block pb-2 bg-gradient-to-r from-[#fcf8e8] via-[#e5c158] to-[#d4af37] bg-clip-text text-transparent italic font-light drop-shadow-[0_2px_20px_rgba(212,175,55,0.3)]">
                  {HERO_DATA.name}
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg sm:text-xl font-serif text-[#eed98d]/90 tracking-wide font-light max-w-xl mx-auto lg:mx-0"
              >
                <TypewriterText text={HERO_DATA.role} speed={30} cursorClassName="text-[#e5c158]" />
              </motion.div>
            </div>

            {/* Curated Statement */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-base sm:text-lg text-slate-300 font-light font-sans max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              {HERO_DATA.summary}
            </motion.p>

            {/* Luxury Action Tier */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 pointer-events-auto"
            >
              <a
                href="#contact-v5"
                className="px-8 py-3.5 rounded-full font-serif text-xs font-bold tracking-[0.18em] text-[#07020d] bg-gradient-to-r from-[#d4af37] via-[#e5c158] to-[#eed98d] hover:brightness-110 transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.35)] flex items-center space-x-2 uppercase"
              >
                <Sparkles className="w-4 h-4" />
                <span>{HERO_DATA.ctaPrimary}</span>
              </a>

              <a
                href="#projects-v5"
                className="px-8 py-3.5 rounded-full font-serif text-xs font-bold tracking-[0.18em] text-white hover:text-[#eed98d] bg-black/70 hover:bg-black/90 border border-[#d4af37]/60 backdrop-blur-md transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)] flex items-center space-x-2 uppercase"
              >
                <ArrowDown className="w-4 h-4 text-[#e5c158]" />
                <span>{HERO_DATA.ctaSecondary}</span>
              </a>
            </motion.div>

            {/* Social & Pedigree Indicators - GitHub, LinkedIn, Email */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="pt-4 flex items-center justify-center lg:justify-start space-x-5 text-[#d4af37]/80 pointer-events-auto"
            >
              <a
                href={HERO_DATA.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#eed98d] transition-colors p-2.5 rounded-full bg-black/40 hover:bg-black/80 border border-[#d4af37]/30 hover:border-[#eed98d]/60 shadow-sm"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={HERO_DATA.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#eed98d] transition-colors p-2.5 rounded-full bg-black/40 hover:bg-black/80 border border-[#d4af37]/30 hover:border-[#eed98d]/60 shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${HERO_DATA.email}`}
                className="hover:text-[#eed98d] transition-colors p-2.5 rounded-full bg-black/40 hover:bg-black/80 border border-[#d4af37]/30 hover:border-[#eed98d]/60 shadow-sm"
                aria-label="Email Transmission"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${HERO_DATA.phone.replace(/\s+/g, '')}`}
                className="hover:text-[#eed98d] transition-colors p-2.5 rounded-full bg-black/40 hover:bg-black/80 border border-[#d4af37]/30 hover:border-[#eed98d]/60 shadow-sm"
                aria-label="Phone Call"
              >
                <Phone className="w-4 h-4" />
              </a>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Downward Navigation Hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none">
        <a
          href="#about-v5"
          className="flex flex-col items-center space-y-2 text-[#d4af37]/70 hover:text-[#eed98d] transition-colors pointer-events-auto"
          aria-label="Scroll to About section"
        >
          <span className="text-[10px] font-serif tracking-[0.25em] uppercase">SCROLL TO EXPLORE</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#e5c158]" />
        </a>
      </div>
    </section>
  );
};

export default HeroSectionV5;
