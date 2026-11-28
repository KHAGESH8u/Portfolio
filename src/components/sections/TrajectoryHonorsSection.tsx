import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, CheckCircle2, Award, Sparkles } from 'lucide-react';
import { TIMELINE_DATA, ACHIEVEMENTS_DATA } from '../../data/portfolioData';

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
      nodeRing: 'border-cyan-400 bg-slate-950 text-cyan-400 shadow-[0_0_15px_rgba(0,242,254,0.4)]',
      pill: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300',
      highlightBorder: 'border-white/10 hover:border-cyan-500/40',
      accentText: 'text-cyan-400',
      headingGradient: 'from-white via-cyan-100 to-blue-300'
    },
    gold: {
      badge: 'border-[#d4af37]/40 text-[#eed98d] bg-[#150826] font-serif shadow-[0_0_15px_rgba(212,175,55,0.2)]',
      nodeRing: 'border-[#d4af37] bg-[#07020d] text-[#e5c158] shadow-[0_0_15px_rgba(212,175,55,0.4)]',
      pill: 'bg-[#150826] border-[#d4af37]/30 text-[#eed98d]',
      highlightBorder: 'border-[#d4af37]/25 hover:border-[#eed98d]/60',
      accentText: 'text-[#eed98d]',
      headingGradient: 'from-[#fcf8e8] via-[#e5c158] to-[#d4af37]'
    },
    violet: {
      badge: 'border-purple-500/40 text-purple-200 bg-purple-950/60 shadow-[0_0_15px_rgba(168,85,247,0.2)]',
      nodeRing: 'border-purple-400 bg-black text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.4)]',
      pill: 'bg-purple-950/60 border-purple-500/30 text-purple-200',
      highlightBorder: 'border-purple-500/25 hover:border-purple-400/60',
      accentText: 'text-purple-300',
      headingGradient: 'from-white via-purple-100 to-fuchsia-300'
    },
    teal: {
      badge: 'border-white/30 text-white bg-[#042626] shadow-[0_0_15px_rgba(45,212,191,0.2)]',
      nodeRing: 'border-white bg-[#011414] text-teal-200 shadow-[0_0_15px_rgba(45,212,191,0.4)]',
      pill: 'bg-[#042626] border-white/20 text-white',
      highlightBorder: 'border-white/20 hover:border-white/50',
      accentText: 'text-teal-200',
      headingGradient: 'from-white via-slate-100 to-teal-200'
    },
    emerald: {
      badge: 'border-emerald-500/30 text-emerald-300 bg-black/40 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.2)]',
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
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className={`inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border text-xs tracking-widest uppercase mb-4 ${currentTheme.badge}`}>
          <span>TRAJECTORY & HONORS</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          <span className={`bg-gradient-to-r ${currentTheme.headingGradient} bg-clip-text text-transparent`}>
            Experience, Education & Honors
          </span>
        </h2>
        <p className="mt-3 text-base sm:text-lg text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
          Industry internship leadership, academic background, and verified technical certifications.
        </p>
      </div>

      {/* Work Experience & Education Grid (2x2 for crisp readability without clipping) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch mb-10">
        {TIMELINE_DATA.map((item, index) => {
          const isEdu = item.type === 'education';
          const IconComp = isEdu ? GraduationCap : Briefcase;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 90, damping: 20, delay: index * 0.08 }}
              className={`flex flex-col justify-between rounded-2xl bg-black/65 backdrop-blur-2xl border p-6 shadow-xl transition-all duration-300 group ${currentTheme.highlightBorder}`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center space-x-2.5">
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 ${currentTheme.nodeRing}`}>
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg border ${currentTheme.pill}`}>
                      {item.period}
                    </span>
                  </div>
                  <span className="inline-flex items-center space-x-1.5 text-xs font-mono font-medium text-slate-100">
                    <MapPin className={`w-3.5 h-3.5 shrink-0 ${currentTheme.accentText}`} />
                    <span>{item.location}</span>
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white tracking-tight leading-snug">
                  {item.role}
                </h3>
                <p className={`text-xs font-mono tracking-wider uppercase mt-1 mb-3 ${currentTheme.accentText}`}>
                  {item.organization}
                </p>
                <p className="text-sm text-slate-300 leading-relaxed font-normal mb-4">
                  {item.description}
                </p>
              </div>

              <ul className="space-y-1.5 pt-3 border-t border-white/10 mt-auto">
                {item.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="flex items-start space-x-2 text-xs text-slate-200 font-mono leading-relaxed">
                    <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${currentTheme.accentText}`} />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      {/* Awards & Certifications Row (3 Columns) */}
      <div>
        <div className="flex items-center space-x-2 pb-2 border-b border-white/10 mb-5">
          <Award className={`w-4 h-4 ${currentTheme.accentText}`} />
          <h3 className="text-xs font-mono tracking-widest text-slate-200 uppercase font-bold">
            AWARDS & CERTIFICATIONS
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {ACHIEVEMENTS_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 90, damping: 20, delay: index * 0.08 }}
              className={`rounded-2xl bg-black/65 backdrop-blur-2xl border p-5 shadow-xl transition-all duration-300 flex flex-col justify-between ${currentTheme.highlightBorder}`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono tracking-wider uppercase ${currentTheme.pill}`}>
                    <Sparkles className="w-3 h-3" />
                    <span>{item.badge}</span>
                  </span>
                  <span className={`font-mono text-xs font-bold ${currentTheme.accentText}`}>
                    {item.year}
                  </span>
                </div>
                <h4 className="text-base font-bold text-white tracking-tight mb-1">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
