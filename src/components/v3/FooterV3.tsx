import React from 'react';
import { ArrowUp, Github, Linkedin, Shield } from 'lucide-react';
import { HERO_DATA } from '../../data/portfolioData';

export const FooterV3: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-purple-500/20 bg-black/40 backdrop-blur-lg py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-xl bg-purple-950/60 border border-purple-500/40 flex items-center justify-center text-purple-300 font-mono text-xs font-black shadow-[0_0_15px_rgba(168,85,247,0.3)]">
            K
          </div>
          <div>
            <div className="font-mono text-sm font-bold text-white tracking-widest">
              {HERO_DATA.name}
            </div>
            <div className="text-[10px] font-mono text-purple-400">
              TERMINAL // TRANSMISSION
            </div>
          </div>
        </div>

        {/* Transmission & Social Links */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="mailto:khagesh@khagesh.dev?subject=Transmission%20Initiative"
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-200 hover:bg-purple-900/60 text-xs font-serif tracking-widest uppercase transition-colors"
          >
            <Shield className="w-3.5 h-3.5 text-purple-400" />
            <span>[ SECURE EMAIL ]</span>
          </a>

          <a
            href="https://github.com/KHAGESH8u"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-1.5 p-2 px-3 rounded-full bg-black/40 hover:bg-purple-950/40 border border-purple-500/30 text-gray-300 hover:text-white text-xs font-mono transition-colors"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
            <span>@KHAGESH8u</span>
          </a>

          <a
            href={HERO_DATA.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 border border-purple-500/25 backdrop-blur-md text-gray-300 hover:text-purple-300 hover:border-purple-400/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-full bg-black/40 border border-purple-500/30 backdrop-blur-md hover:border-purple-400 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] text-xs font-mono text-purple-300 hover:text-white transition-all uppercase"
          aria-label="Back to top"
        >
          <span>BACK TO APEX</span>
          <ArrowUp className="w-3.5 h-3.5 text-purple-400" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-purple-500/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-gray-400 gap-2">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span>SYSTEM DESIGNED AND ENGINEERED BY KHAGESH. ALL SYSTEMS NOMINAL.</span>
        </div>
        <div>
          SAN FRANCISCO // GLOBAL REMOTE // 2026
        </div>
      </div>
    </footer>
  );
};
