import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Brain, Cloud, Sparkles, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { GlassCard } from '../ui/GlassCard';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

export const BentoMatrix: React.FC = () => {
  const [neural, spatial, backend] = SKILL_CATEGORIES;

  const disciplines = [
    {
      data: neural,
      glowColor: 'cyan' as const,
      icon: Brain,
      tag: 'DEEP LEARNING // PYTORCH',
      highlight: 'SigLIP + Causal BERT & U-Net',
      footerBadge: 'PyTorch Native',
      badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30'
    },
    {
      data: spatial,
      glowColor: 'purple' as const,
      icon: Palette,
      tag: 'SPATIAL & REAL-TIME 3D',
      highlight: 'WebGL & Three.js Ecosystem',
      footerBadge: '60 FPS Shaders',
      badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30'
    },
    {
      data: backend,
      glowColor: 'emerald' as const,
      icon: Cloud,
      tag: 'DISTRIBUTED & CLOUD INFRA',
      highlight: 'FastAPI, Docker & FRR (OSPF)',
      footerBadge: 'Async Microservices',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
    }
  ];

  return (
    <section id="skills" className="relative w-full min-h-screen snap-start flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <SectionHeader
        badge="TECHNICAL DISCIPLINES"
        title="Technical Disciplines"
        subtitle="Bridging applied deep learning research with spatial web applications and resilient containerized infrastructure."
      />

      {/* 3-Column Glassmorphic Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {disciplines.map(({ data, glowColor, icon: IconComp, tag, highlight, footerBadge, badgeColor }, index) => (
          <motion.div
            key={data.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: index * 0.1 }}
            className="flex flex-col"
          >
            <GlassCard glowColor={glowColor} interactive className="p-8 h-full flex flex-col justify-between">
              <div>
                {/* Header inside card */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${badgeColor}`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white tracking-tight">
                        {data.title}
                      </h3>
                      <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                        {tag}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-300 mb-8 leading-relaxed font-normal">
                  {data.description}
                </p>

                {/* Skill Chips with glowing metric indicators */}
                <div className="flex flex-wrap gap-2.5">
                  {data.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center space-x-2.5 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-white/10 hover:border-cyan-400/40 text-slate-200 text-xs font-mono font-medium transition-all duration-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{skill.name}</span>
                      <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-500/30">
                        {skill.level}%
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  {highlight}
                </span>
                <span className="text-slate-300">{footerBadge}</span>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
