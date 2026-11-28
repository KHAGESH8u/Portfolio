import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, CheckCircle2 } from 'lucide-react';
import { TIMELINE_DATA } from '../../data/portfolioData';

interface TrajectoryHonorsProps {
  theme?: 'cyan' | 'gold' | 'violet' | 'teal' | 'emerald';
  id?: string;
}

export const TrajectoryHonorsSection: React.FC<TrajectoryHonorsProps> = ({
  theme = 'cyan',
  id = 'trajectory'
}) => {
  const themeStyles = {
    cyan: {
      badge: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10 shadow-[0_0_15px_rgba(0,242,254,0.2)]',
      spine: 'from-cyan-400/20 via-cyan-400 to-blue-500/20 shadow-[0_0_12px_rgba(0,242,254,0.4)]',
      nodeRing: 'border-cyan-400 bg-slate-950 text-cyan-400 shadow-[0_0_15px_rgba(0,242,254,0.4)]',
      pill: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300',
      highlightBorder: 'border-white/10 hover:border-cyan-500/40',
      accentText: 'text-cyan-400',
      headingGradient: 'from-white via-cyan-100 to-blue-300'
    },
    gold: {
      badge: 'border-[#d4af37]/40 text-[#eed98d] bg-[#150826] font-serif shadow-[0_0_15px_rgba(212,175,55,0.2)]',
      spine: 'from-[#d4af37]/20 via-[#e5c158] to-[#d4af37]/20 shadow-[0_0_12px_rgba(212,175,55,0.4)]',
      nodeRing: 'border-[#d4af37] bg-[#07020d] text-[#e5c158] shadow-[0_0_15px_rgba(212,175,55,0.4)]',
      pill: 'bg-[#150826] border-[#d4af37]/30 text-[#eed98d]',
      highlightBorder: 'border-[#d4af37]/25 hover:border-[#eed98d]/60',
      accentText: 'text-[#eed98d]',
      headingGradient: 'from-[#fcf8e8] via-[#e5c158] to-[#d4af37]'
    },
    violet: {
      badge: 'border-purple-500/40 text-purple-200 bg-purple-950/60 shadow-[0_0_15px_rgba(168,85,247,0.2)]',
      spine: 'from-purple-500/20 via-purple-400 to-fuchsia-500/20 shadow-[0_0_12px_rgba(168,85,247,0.4)]',
      nodeRing: 'border-purple-400 bg-black text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.4)]',
      pill: 'bg-purple-950/60 border-purple-500/30 text-purple-200',
      highlightBorder: 'border-purple-500/25 hover:border-purple-400/60',
      accentText: 'text-purple-300',
      headingGradient: 'from-white via-purple-100 to-fuchsia-300'
    },
    teal: {
      badge: 'border-white/30 text-white bg-[#042626] shadow-[0_0_15px_rgba(45,212,191,0.2)]',
      spine: 'from-teal-400/20 via-teal-300 to-white/20 shadow-[0_0_12px_rgba(45,212,191,0.4)]',
      nodeRing: 'border-white bg-[#011414] text-teal-200 shadow-[0_0_15px_rgba(45,212,191,0.4)]',
      pill: 'bg-[#042626] border-white/20 text-white',
      highlightBorder: 'border-white/20 hover:border-white/50',
      accentText: 'text-teal-200',
      headingGradient: 'from-white via-slate-100 to-teal-200'
    },
    emerald: {
      badge: 'border-emerald-500/30 text-emerald-300 bg-black/40 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.2)]',
      spine: 'from-emerald-500/20 via-emerald-400 to-teal-400/20 shadow-[0_0_12px_rgba(16,185,129,0.4)]',
      nodeRing: 'border-emerald-400 bg-black text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]',
      pill: 'bg-black/40 border-emerald-500/30 text-emerald-300',
      highlightBorder: 'border-emerald-500/20 hover:border-emerald-400/50',
      accentText: 'text-emerald-300',
      headingGradient: 'from-emerald-200 via-emerald-400 to-teal-300'
    }
  };

  const currentTheme = themeStyles[theme];

  return (
    <section
      id={id}
      className="relative w-full min-h-screen py-24 snap-start flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-auto"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className={`inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border text-xs tracking-widest uppercase mb-4 ${currentTheme.badge}`}>
          <span>TRAJECTORY & HONORS</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          <span className={`bg-gradient-to-r ${currentTheme.headingGradient} bg-clip-text text-transparent`}>
            Trajectory & Honors
          </span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
          Chronological systems engineering trajectory, applied research milestones, and academic foundation.
        </p>
      </div>

      {/* Centered 3-Column Horizontal Timeline Grid */}
      <div className="relative">
        {/* Horizontal Glowing Timeline Spine (Desktop) */}
        <div className={`hidden lg:block absolute left-16 right-16 top-5 h-[2px] bg-gradient-to-r ${currentTheme.spine} pointer-events-none`} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch relative z-10">
          {TIMELINE_DATA.map((item, index) => {
            const isEdu = item.type === 'education';
            const IconComp = isEdu ? GraduationCap : Briefcase;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ type: 'spring', stiffness: 90, damping: 20, delay: index * 0.1 }}
                className="flex flex-col group"
              >
                {/* Node Marker Header */}
                <div className="flex items-center justify-center lg:justify-start mb-4">
                  <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${currentTheme.nodeRing}`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                </div>

                {/* Card Container */}
                <div className={`flex-1 flex flex-col justify-between rounded-2xl bg-black/65 backdrop-blur-2xl border p-6 shadow-xl transition-all duration-300 ${currentTheme.highlightBorder}`}>
                  <div>
                    {/* Period & Crisp High-Contrast Location Metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg border ${currentTheme.pill}`}>
                        {item.period}
                      </span>
                      <span className="inline-flex items-center space-x-1.5 text-xs font-mono font-medium text-slate-100">
                        <MapPin className={`w-3.5 h-3.5 shrink-0 ${currentTheme.accentText}`} />
                        <span>{item.location}</span>
                      </span>
                    </div>

                    {/* Role & Organization */}
                    <h3 className="text-lg font-bold text-white tracking-tight leading-snug">
                      {item.role}
                    </h3>
                    <p className={`text-xs font-mono tracking-wider uppercase mt-1.5 mb-3 ${currentTheme.accentText}`}>
                      {item.organization}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-slate-300 leading-relaxed font-normal mb-5">
                      {item.description}
                    </p>
                  </div>

                  {/* Highlight Items */}
                  <ul className="space-y-2 pt-4 border-t border-white/10 mt-auto">
                    {item.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start space-x-2 text-xs text-slate-200 font-mono leading-relaxed">
                        <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${currentTheme.accentText}`} />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
