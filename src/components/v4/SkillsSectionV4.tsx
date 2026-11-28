import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Brain, Palette, Cloud } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

export const SkillsSectionV4: React.FC = () => {
  const [neural, spatial, backend] = SKILL_CATEGORIES;

  const disciplines = [
    {
      data: neural,
      tag: 'DEEP LEARNING // PYTORCH',
      icon: Brain,
      highlight: 'SigLIP + Causal BERT & U-Net',
      footerBadge: 'PyTorch Native'
    },
    {
      data: spatial,
      tag: 'SPATIAL & REAL-TIME 3D',
      icon: Palette,
      highlight: 'WebGL & Three.js Ecosystem',
      footerBadge: 'Cinematic 60 FPS'
    },
    {
      data: backend,
      tag: 'DISTRIBUTED & CLOUD INFRA',
      icon: Cloud,
      highlight: 'FastAPI, Docker & FRR (OSPF)',
      footerBadge: 'Async Microservices'
    }
  ];

  return (
    <section id="skills-v4" className="relative w-full min-h-screen snap-start flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-auto">
      {/* Background ambient light */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-teal-500/15 rounded-full blur-[160px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-20 pointer-events-none">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#042626] border border-white/30 text-xs font-serif text-white tracking-widest uppercase mb-4 pointer-events-auto">
          <span>TECHNICAL DISCIPLINES</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-white">
          <span className="bg-gradient-to-r from-white via-slate-100 to-teal-200 bg-clip-text text-transparent">
            Technical Disciplines
          </span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-teal-50 font-light font-sans max-w-xl mx-auto leading-relaxed">
          The engineering disciplines utilized to construct enduring, intelligent digital systems.
        </p>
      </div>

      {/* 3-Column Glassmorphic Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pointer-events-none">
        {disciplines.map(({ data, tag, icon: IconComp, highlight, footerBadge }, index) => (
          <motion.div
            key={data.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 20, delay: index * 0.1 }}
            className="flex flex-col pointer-events-auto"
          >
            <div className="rounded-3xl bg-[#021b1b]/85 backdrop-blur-3xl border border-white/20 p-8 h-full flex flex-col justify-between hover:border-white/50 hover:shadow-[0_0_25px_rgba(45,212,191,0.2)] transition-all duration-300 shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/15">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#042626] border border-white/30 flex items-center justify-center text-white">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-white font-normal">
                        {data.title}
                      </h3>
                      <span className="text-[10px] font-mono tracking-widest text-teal-300 uppercase mt-0.5 block">
                        {tag}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-teal-50 text-sm font-light leading-relaxed mb-8 font-sans">
                  {data.description}
                </p>

                {/* Porcelain & teal bordered skill chips with metric levels */}
                <div className="flex flex-wrap gap-2.5">
                  {data.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-xl bg-[#042626]/90 border border-white/20 hover:border-white/50 text-white text-xs font-serif tracking-wider transition-all duration-200"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-300 shrink-0" />
                      <span>{skill.name}</span>
                      <span className="text-[10px] font-mono text-teal-200 bg-teal-900/60 px-1.5 py-0.5 rounded border border-teal-400/30">
                        {skill.level}%
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/15 flex items-center justify-between text-xs font-serif text-teal-200">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-teal-300" />
                  {highlight}
                </span>
                <span>{footerBadge}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
