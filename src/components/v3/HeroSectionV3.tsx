import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { HERO_DATA } from '../../data/portfolioData';
import { TypewriterText } from '../ui/TypewriterText';

export const HeroSectionV3: React.FC = () => {
  return (
    <section
      id="hero-v3"
      className="relative w-full min-h-screen snap-start flex items-center justify-center overflow-hidden py-16 pointer-events-none"
    >
      {/* Radiant Neon Violet & Fuchsia Ambient Halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.25)_0%,rgba(88,28,135,0.18)_40%,transparent_70%)] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-purple-600/12 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-fuchsia-600/15 rounded-full blur-[160px] pointer-events-none" />

      {/* Foreground Container: Substantial top padding prevents navbar collision and breathes */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pointer-events-none pt-28 sm:pt-32 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center pointer-events-none">
          
          {/* Left Column (lg:col-span-5): High-Fashion Luxury Headshot Container */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 90, damping: 20, delay: 0.15 }}
              className="relative w-72 sm:w-84 md:w-96 pointer-events-auto"
            >
              {/* Outer Neon Violet Halo */}
              <div className="absolute -inset-3 rounded-[32px] bg-gradient-to-tr from-purple-600/30 via-fuchsia-600/25 to-purple-400/30 blur-2xl opacity-70 pointer-events-none" />

              {/* Frame Container */}
              <div className="relative rounded-[28px] bg-black/85 backdrop-blur-3xl border border-purple-500/30 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
                {/* Specular highlight edge */}
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-300 to-transparent pointer-events-none" />

                {/* Portrait container */}
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-purple-500/30">
                  <img
                    src={HERO_DATA.avatarUrl}
                    alt={HERO_DATA.name}
                    className="w-full h-full object-cover object-top filter contrast-[105%] hover:contrast-[115%] transition-all duration-700"
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                  />
                  {/* Subtle dark vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />

                  {/* Museum Placard Style Caption */}
                  <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-black/90 backdrop-blur-md border border-purple-500/30 pointer-events-none">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-serif font-bold text-white tracking-wider">
                          {HERO_DATA.fullName}
                        </div>
                        <div className="text-[10px] font-mono text-purple-300 tracking-widest mt-0.5">
                          AI & DATA SCIENCE
                        </div>
                      </div>
                      <div className="text-[10px] font-mono px-2.5 py-1 rounded-md border border-purple-500/40 text-purple-200 bg-purple-950/60 font-medium uppercase tracking-wider">
                        ALL SYSTEMS NOMINAL
                      </div>
                    </div>
                  </div>
                </div>

                {/* Archival metadata under Portrait */}
                <div className="mt-3.5 px-2 flex items-center justify-between text-[11px] font-mono text-purple-200">
                  <span className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse shrink-0" />
                    <span>{HERO_DATA.location}</span>
                  </span>
                  <span className="text-purple-400 font-bold uppercase">ONLINE</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column (lg:col-span-7): Haute-Couture Personal Typography */}
          <div className="lg:col-span-7 flex flex-col items-start text-left pointer-events-none pl-0 lg:pl-4">
            
            {/* Archival Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 140, damping: 20 }}
              className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/40 backdrop-blur-xl mb-6 shadow-[0_0_20px_rgba(168,85,247,0.2)] pointer-events-auto"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />
              <span className="font-serif text-xs tracking-widest text-purple-200 uppercase">
                {HERO_DATA.greeting}
              </span>
            </motion.div>

            {/* Oversized Editorial Name */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.1 }}
              className="pointer-events-none select-none"
            >
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-normal tracking-tight text-white leading-[1.12] pb-2">
                <span className="inline-block pb-2 bg-gradient-to-r from-white via-purple-100 to-fuchsia-300 bg-clip-text text-transparent drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]">
                  {HERO_DATA.name}
                </span>
              </h1>
            </motion.div>

            {/* Haute-Couture Subtitle & Mission */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2 }}
              className="mt-6 max-w-2xl pointer-events-none"
            >
              <h2 className="font-serif text-xl sm:text-2xl text-white font-light tracking-wide leading-snug">
                <TypewriterText text={HERO_DATA.role} speed={30} cursorClassName="text-fuchsia-400" />
              </h2>
              <p className="mt-4 text-base sm:text-lg text-gray-200 font-light font-sans leading-relaxed">
                {HERO_DATA.summary}
              </p>
            </motion.div>

            {/* Actions & Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6 pointer-events-none"
            >
              {/* Primary Luxury CTA */}
              <a
                href="#contact-v3"
                className="group relative inline-flex items-center space-x-3 px-8 py-4 rounded-full font-serif text-xs tracking-widest text-black bg-gradient-to-r from-purple-400 via-fuchsia-400 to-purple-500 font-bold uppercase transition-all duration-300 shadow-[0_0_30px_rgba(168,85,247,0.45)] hover:shadow-[0_0_45px_rgba(168,85,247,0.7)] hover:scale-[1.03] pointer-events-auto"
              >
                <Sparkles className="w-4 h-4 text-black group-hover:rotate-45 transition-transform duration-300" />
                <span>{HERO_DATA.ctaPrimary}</span>
              </a>

              {/* Secondary Archival CTA */}
              <a
                href="#projects-v3"
                className="inline-flex items-center space-x-2 px-8 py-4 rounded-full font-serif text-xs font-bold tracking-widest uppercase text-white hover:text-purple-200 bg-black/80 hover:bg-purple-950/60 border border-purple-400/60 backdrop-blur-xl transition-all duration-300 hover:border-purple-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:scale-[1.03] pointer-events-auto shadow-md"
              >
                <ArrowDown className="w-3.5 h-3.5 text-purple-300" />
                <span>{HERO_DATA.ctaSecondary}</span>
              </a>

              {/* Three circular social icons: GitHub, LinkedIn, Email */}
              <div className="flex items-center space-x-2.5 pt-2 sm:pt-0 pointer-events-none">
                <a
                  href={HERO_DATA.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-full bg-black/80 hover:bg-purple-950/60 border border-purple-500/40 text-gray-200 hover:text-white hover:border-purple-300 transition-all duration-200 pointer-events-auto shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={HERO_DATA.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-full bg-black/80 hover:bg-purple-950/60 border border-purple-500/40 text-gray-200 hover:text-white hover:border-purple-300 transition-all duration-200 pointer-events-auto shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${HERO_DATA.email}`}
                  className="p-3.5 rounded-full bg-black/80 hover:bg-purple-950/60 border border-purple-500/40 text-gray-200 hover:text-white hover:border-purple-300 transition-all duration-200 pointer-events-auto shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                  aria-label="Email Transmission"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${HERO_DATA.phone.replace(/\s+/g, '')}`}
                  className="p-3.5 rounded-full bg-black/80 hover:bg-purple-950/60 border border-purple-500/40 text-gray-200 hover:text-white hover:border-purple-300 transition-all duration-200 pointer-events-auto shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                  aria-label="Phone Call"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Scroll Prompt */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="mt-16 flex justify-center pointer-events-auto"
        >
          <a
            href="#about-v3"
            className="flex flex-col items-center text-purple-400/80 hover:text-white transition-colors"
            aria-label="Scroll down"
          >
            <span className="text-[9px] font-serif tracking-[0.3em] uppercase mb-1">
              SCROLL TO EXPLORE
            </span>
            <ArrowDown className="w-4 h-4 text-purple-400" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSectionV3;
