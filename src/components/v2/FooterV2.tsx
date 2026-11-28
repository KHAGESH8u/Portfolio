import React from 'react';
import { ArrowUp, Github, Linkedin, Shield } from 'lucide-react';
import { HERO_DATA } from '../../data/portfolioData';

export const FooterV2: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#d4af37]/20 bg-[#07020d] py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand identity */}
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-full border border-[#d4af37]/60 flex items-center justify-center text-[#e5c158] font-serif text-sm font-bold">
            K
          </div>
          <div>
            <div className="font-serif text-sm font-semibold text-white tracking-wider">
              {HERO_DATA.name}
            </div>
            <div className="text-[10px] font-mono text-[#d4af37]">
              TERMINAL // TRANSMISSION
            </div>
          </div>
        </div>

        {/* Transmission & Social links */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="mailto:khagesh@khagesh.dev?subject=Transmission%20Initiative"
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#150826] border border-[#d4af37]/40 text-[#eed98d] hover:bg-[#261042] text-xs font-serif tracking-widest uppercase transition-colors"
          >
            <Shield className="w-3.5 h-3.5 text-[#e5c158]" />
            <span>[ SECURE EMAIL ]</span>
          </a>

          <a
            href="https://github.com/KHAGESH8u"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-1.5 p-2 px-3 rounded-full bg-[#150826]/80 hover:bg-[#261042] border border-[#d4af37]/25 text-slate-300 hover:text-[#e5c158] text-xs font-mono transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
            <span>@KHAGESH8u</span>
          </a>

          <a
            href={HERO_DATA.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full bg-[#150826]/80 hover:bg-[#261042] border border-[#d4af37]/25 text-slate-300 hover:text-[#e5c158] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="group flex items-center space-x-2 px-5 py-2 rounded-full bg-[#150826]/80 border border-[#d4af37]/30 hover:border-[#eed98d]/60 text-xs font-serif tracking-widest text-[#eed98d] hover:text-white transition-all duration-300 uppercase"
          aria-label="Return to top"
        >
          <span>RETURN TO APEX</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#e5c158] group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-[#d4af37]/10 flex flex-col sm:flex-row items-center justify-between text-xs font-serif text-[#d4af37]/75 gap-2">
        <div className="flex items-center space-x-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#e5c158] animate-ping" />
          <span>SYSTEM DESIGNED AND ENGINEERED BY KHAGESH. ALL SYSTEMS NOMINAL.</span>
        </div>
        <div className="font-mono text-[10px]">
          SAN FRANCISCO // GLOBAL REMOTE // 2026
        </div>
      </div>
    </footer>
  );
};
