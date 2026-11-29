import React from 'react';
import { ArrowUp, Github, Linkedin, Shield } from 'lucide-react';
import { HERO_DATA } from '../../data/portfolioData';

export const FooterV6: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-emerald-500/20 bg-black/50 backdrop-blur-lg py-14 px-4 sm:px-6 lg:px-8 pointer-events-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand identity */}
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-full border border-emerald-500/60 flex items-center justify-center text-emerald-400 font-serif text-sm font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            K
          </div>
          <div>
            <div className="font-serif text-sm font-semibold text-white tracking-wider">
              {HERO_DATA.fullName}
            </div>
            <div className="text-[10px] font-mono text-emerald-400/80">
              {HERO_DATA.location}
            </div>
          </div>
        </div>

        {/* Transmission & Social links */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${HERO_DATA.email}?subject=Transmission%20Initiative`}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-black/40 border border-emerald-500/40 text-emerald-300 hover:bg-black/80 text-xs font-serif tracking-widest uppercase transition-colors"
          >
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>SECURE EMAIL</span>
          </a>

          <a
            href="https://github.com/KHAGESH8u"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-1.5 p-2 px-3 rounded-full bg-black/40 hover:bg-black/70 border border-emerald-500/20 text-slate-300 hover:text-emerald-400 text-xs font-mono transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
            <span>@KHAGESH8u</span>
          </a>

          <a
            href={HERO_DATA.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full bg-black/40 hover:bg-black/70 border border-emerald-500/20 text-slate-300 hover:text-emerald-400 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="group flex items-center space-x-2 px-5 py-2 rounded-full bg-black/40 border border-emerald-500/30 hover:border-emerald-400/60 text-xs font-serif tracking-widest text-emerald-300 hover:text-white transition-all duration-300 uppercase"
          aria-label="Return to top"
        >
          <span>RETURN TO APEX</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-emerald-400" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-emerald-500/10 flex flex-col sm:flex-row items-center justify-between text-xs font-serif text-slate-400 gap-2">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>SYSTEM DESIGNED AND ENGINEERED BY KHAGESH. ALL SYSTEMS NOMINAL.</span>
        </div>
        <div className="font-mono text-[10px] text-emerald-500/70">
          {HERO_DATA.location} // {HERO_DATA.phone}
        </div>
      </div>
    </footer>
  );
};

export default FooterV6;
