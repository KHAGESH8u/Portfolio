import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { HERO_DATA } from '../../data/portfolioData';
import { TypewriterText } from '../ui/TypewriterText';

interface HeroSectionProps {
  isCanvasReady?: boolean;
  isUiReady?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  isUiReady = true
}) => {
  return (
    <section id="hero" className="relative w-full min-h-screen snap-start flex items-center justify-center overflow-hidden py-16">
      {/* Radiant ambient glow spots */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Foreground Container: Substantial top padding prevents navbar collision and breathes */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{
          opacity: isUiReady ? 1 : 0,
          y: isUiReady ? 0 : 25
        }}
        transition={{
          type: 'spring',
          stiffness: 70,
          damping: 18,
          delay: 0.15
        }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pointer-events-none pt-28 sm:pt-32 pb-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pointer-events-none">
          
          {/* Left Column: Personal Narrative & Call to Action */}
          <div className="lg:col-span-7 flex flex-col items-start text-left pointer-events-none">
            {/* Status & Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 180, damping: 20 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 backdrop-blur-xl mb-6 shadow-[0_0_20px_rgba(0,242,254,0.15)] pointer-events-auto"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-xs text-cyan-300 font-medium">
                {HERO_DATA.statusBadge}
              </span>
            </motion.div>

            {/* Greeting & Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 140, damping: 20, delay: 0.1 }}
              className="pointer-events-none select-none"
            >
              <p className="text-sm font-mono text-cyan-400 uppercase tracking-widest mb-1">
                {HERO_DATA.greeting}
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight text-white leading-[1.12] pb-2">
                <span className="inline-block pb-2 bg-gradient-to-r from-white via-cyan-100 to-slate-300 bg-clip-text text-transparent">
                  {HERO_DATA.name}
                </span>
              </h1>
            </motion.div>

            {/* Role & Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 140, damping: 20, delay: 0.2 }}
              className="mt-3 pointer-events-none select-none"
            >
              <h2 className="text-lg sm:text-xl lg:text-2xl font-mono font-bold tracking-wider text-cyan-300">
                <TypewriterText text={HERO_DATA.role} speed={30} cursorClassName="text-cyan-400" />
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-xl">
                {HERO_DATA.summary}
              </p>
            </motion.div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 140, damping: 20, delay: 0.3 }}
              className="mt-4 pointer-events-none"
            >
              <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 mb-1">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>{HERO_DATA.location}</span>
              </div>
            </motion.div>

            {/* CTA Buttons & Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 140, damping: 20, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-4 pointer-events-none"
            >
              <a
                href="#contact"
                className="group inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-mono text-xs font-bold tracking-wider text-black bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 transition-all duration-300 shadow-[0_0_25px_rgba(0,242,254,0.35)] hover:shadow-[0_0_35px_rgba(0,242,254,0.5)] hover:scale-[1.02] pointer-events-auto"
              >
                <Sparkles className="w-4 h-4 text-black group-hover:rotate-12 transition-transform duration-300" />
                <span>{HERO_DATA.ctaPrimary}</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-mono text-xs font-bold tracking-wider text-white bg-slate-900/90 hover:bg-slate-800 border border-white/20 hover:border-cyan-400 backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] shadow-[0_0_15px_rgba(0,0,0,0.5)] pointer-events-auto"
              >
                <ArrowDown className="w-4 h-4 text-cyan-400" />
                <span>{HERO_DATA.ctaSecondary}</span>
              </a>

              {/* Three circular social icons: GitHub, LinkedIn, Email */}
              <div className="flex items-center space-x-2.5 ml-1 pointer-events-none">
                <a
                  href={HERO_DATA.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-300 hover:text-white hover:border-cyan-400/50 transition-all duration-200 pointer-events-auto shadow-sm"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={HERO_DATA.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 transition-all duration-200 pointer-events-auto shadow-sm"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${HERO_DATA.email}`}
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 transition-all duration-200 pointer-events-auto shadow-sm"
                  aria-label="Email Transmission"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${HERO_DATA.phone.replace(/\s+/g, '')}`}
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 transition-all duration-200 pointer-events-auto shadow-sm"
                  aria-label="Phone Call"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Stylized Headshot Container */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.25 }}
              className="relative w-72 sm:w-80 md:w-96 pointer-events-auto"
            >
              {/* Outer Radiant Glowing Ring */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-cyan-500/40 via-purple-600/30 to-blue-500/40 blur-xl opacity-75 animate-pulse pointer-events-none" />

              {/* Card Container */}
              <div className="relative rounded-3xl bg-slate-950/80 backdrop-blur-2xl border border-white/15 p-3.5 shadow-2xl overflow-hidden">
                {/* Specular highlight */}
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent pointer-events-none" />

                {/* Portrait Image Frame */}
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-white/10">
                  <img
                    src={HERO_DATA.avatarUrl}
                    alt={HERO_DATA.name}
                    className="w-full h-full object-cover object-top grayscale-[20%] contrast-[105%] hover:grayscale-0 transition-all duration-700"
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                  />
                  {/* Subtle gradient vignette over photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />

                  {/* Corner Accent Badge */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-950/90 backdrop-blur-md border border-white/10 flex items-center justify-between pointer-events-none">
                    <div>
                      <div className="text-xs font-bold text-white font-mono">
                        {HERO_DATA.fullName}
                      </div>
                      <div className="text-[10px] text-cyan-400 font-mono tracking-wider mt-0.5">
                        AI & DATA SCIENCE
                      </div>
                    </div>
                    <div className="px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-400/30 text-[10px] font-mono text-cyan-300 font-semibold uppercase">
                      ALL SYSTEMS NOMINAL
                    </div>
                  </div>
                </div>

                {/* Archival metadata under Portrait */}
                <div className="mt-3 flex items-center justify-between text-[11px] font-mono px-2 py-1 text-slate-300 pointer-events-none">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span>{HERO_DATA.location}</span>
                  </span>
                  <span className="text-cyan-400/80 font-semibold uppercase">ONLINE</span>
                </div>
              </div>

              {/* Floating Pill Tag 1 */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -top-4 -left-4 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-cyan-500/40 backdrop-blur-xl text-xs font-mono text-cyan-300 shadow-xl hidden sm:flex items-center space-x-2 pointer-events-none"
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>AI & LLM SYSTEMS</span>
              </motion.div>

              {/* Floating Pill Tag 2 */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -right-4 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-purple-500/40 backdrop-blur-xl text-xs font-mono text-purple-300 shadow-xl hidden sm:flex items-center space-x-2 pointer-events-none"
              >
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                <span>REACT & THREE.JS</span>
              </motion.div>
            </motion.div>
          </div>

        </div>

        {/* Scroll down indicator */}
        <div className="mt-16 flex justify-center pointer-events-none">
          <motion.a
            href="#about"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="flex flex-col items-center text-slate-500 hover:text-cyan-400 transition-colors pointer-events-auto"
            aria-label="Scroll to About Me section"
          >
            <span className="text-[11px] font-mono tracking-widest uppercase mb-1">
              DISCOVER MORE
            </span>
            <ArrowDown className="w-4 h-4" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};
