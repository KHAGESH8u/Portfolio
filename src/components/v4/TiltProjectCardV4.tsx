import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { GitBranch, ArrowUpRight, Lock, ExternalLink } from 'lucide-react';
import { ProjectItem } from '../../types';

interface TiltProjectCardV4Props {
  project: ProjectItem;
  index: number;
}

export const TiltProjectCardV4: React.FC<TiltProjectCardV4Props> = ({ project, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 22 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 22 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['5deg', '-5deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-5deg', '5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const getBrowserUrl = () => {
    switch (project.id) {
      case 'mystica':
        return 'mystica.ai/palmistry-tarot';
      case 'tracezero':
        return 'tracezero.dev/sanitization-engine';
      case 'safeflow':
        return 'safeflow.sec/hybrid-ai-waf';
      case 'feargo':
        return 'feargo.app/student-platform';
      default:
        return 'github.com/KHAGESH8u';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        type: 'spring',
        stiffness: 80,
        damping: 18,
        delay: index * 0.1
      }}
      style={{ perspective: 1200 }}
      className="w-full h-full flex flex-col pointer-events-auto"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d'
        }}
        className="group relative flex-1 flex flex-col rounded-3xl bg-[#021b1b]/85 backdrop-blur-3xl border border-white/25 p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,10,10,0.85)] hover:border-white/50 hover:shadow-[0_0_40px_rgba(45,212,191,0.25)] transition-all duration-300 h-full overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none" />

        {/* Header Row: Category Pill + Action Icons + Large Project Title */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[10px] font-mono tracking-widest px-2.5 py-1 rounded-full bg-[#042626] border border-white/25 text-teal-200 uppercase">
              {project.subtitle}
            </span>
            <div className="flex items-center space-x-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-[#042626] hover:bg-[#063838] text-teal-200 hover:text-white border border-white/20 transition-colors"
                aria-label="Source Code"
              >
                <GitBranch className="w-4 h-4" />
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-[#042626] hover:bg-[#063838] text-teal-200 hover:text-white border border-white/20 transition-colors"
                aria-label="Launch System"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-normal text-white group-hover:text-teal-100 transition-colors flex items-center justify-between">
            <span>{project.title}</span>
            <ArrowUpRight className="w-5 h-5 text-teal-300 shrink-0" />
          </h3>
        </div>

        {/* Realistic Browser Mockup Container (Fixed Aspect Video) */}
        <div className="relative rounded-2xl overflow-hidden border border-teal-500/30 bg-[#011414] shadow-[0_15px_35px_rgba(0,0,0,0.7)] mb-5">
          <div className="h-8 bg-[#021b1b]/90 border-b border-teal-500/20 px-3.5 flex items-center justify-between">
            <div className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500/80" />
              <span className="w-2 h-2 rounded-full bg-amber-500/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
            </div>

            <div className="flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-black/40 border border-teal-500/20 text-[10px] font-mono text-teal-200">
              <Lock className="w-2.5 h-2.5 text-teal-300" />
              <span>{getBrowserUrl()}</span>
            </div>

            <div className="w-8" />
          </div>

          <div className="relative aspect-video overflow-hidden bg-black/80">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#021b1b]/80 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Description */}
        <p className="text-sm md:text-base text-teal-100/90 font-light font-sans leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Footer Tech Pills */}
        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/15">
          {project.tags.map((tag, tIdx) => (
            <span
              key={tIdx}
              className="px-3 py-1 rounded-lg text-xs font-serif bg-[#042626] border border-white/20 text-teal-100"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};
