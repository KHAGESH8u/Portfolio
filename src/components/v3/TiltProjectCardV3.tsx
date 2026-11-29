import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { GitBranch, ArrowUpRight, Lock, ExternalLink } from 'lucide-react';
import { ProjectItem } from '../../types';

interface TiltProjectCardV3Props {
  project: ProjectItem;
  index: number;
}

export const TiltProjectCardV3: React.FC<TiltProjectCardV3Props> = ({ project, index }) => {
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
        className="group relative flex-1 flex flex-col rounded-3xl bg-black/85 backdrop-blur-3xl border border-purple-500/25 p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.85)] hover:border-purple-400/50 hover:shadow-[0_0_40px_rgba(168,85,247,0.25)] transition-all duration-300 h-full overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/50 to-transparent pointer-events-none" />

        {/* Header Row: Category Pill + Action Icons + Large Project Title */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[10px] font-mono tracking-widest px-2.5 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 uppercase">
              {project.subtitle}
            </span>
            <div className="flex items-center space-x-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-purple-950/50 hover:bg-purple-900/60 text-purple-300 hover:text-white border border-purple-500/25 transition-colors"
                aria-label="Source Code"
              >
                <GitBranch className="w-4 h-4" />
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-purple-950/50 hover:bg-purple-900/60 text-purple-300 hover:text-white border border-purple-500/25 transition-colors"
                aria-label="Launch System"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-normal text-white group-hover:text-purple-200 transition-colors flex items-center justify-between">
            <span>{project.title}</span>
            <ArrowUpRight className="w-5 h-5 text-purple-400 shrink-0" />
          </h3>
        </div>

        {/* Realistic Browser Mockup Container (Fixed Aspect Video) */}
        <div className="relative rounded-2xl overflow-hidden border border-purple-500/30 bg-black shadow-[0_15px_35px_rgba(0,0,0,0.7)] mb-5">
          <div className="h-8 bg-black/90 border-b border-purple-500/20 px-3.5 flex items-center justify-between">
            <div className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500/80" />
              <span className="w-2 h-2 rounded-full bg-amber-500/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
            </div>

            <div className="flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-purple-950/40 border border-purple-500/20 text-[10px] font-mono text-purple-200">
              <Lock className="w-2.5 h-2.5 text-purple-400" />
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
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Description */}
        <p className="text-sm md:text-base text-gray-300 font-light font-sans leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Footer Tech Pills */}
        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-purple-500/15">
          {project.tags.map((tag, tIdx) => (
            <span
              key={tIdx}
              className="px-3 py-1 rounded-lg text-xs font-serif bg-purple-950/40 border border-purple-500/20 text-purple-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default TiltProjectCardV3;
