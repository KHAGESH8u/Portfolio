import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface BootSequenceV5Props {
  onComplete: () => void;
}

export const BootSequenceV5: React.FC<BootSequenceV5Props> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isStabilized, setIsStabilized] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2400;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed > 1500) {
        setIsStabilized(true);
      }

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 300);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
        filter: 'blur(10px)',
        transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] }
      }}
      className="fixed inset-0 z-[999] bg-[#07020d] flex flex-col items-center justify-center p-6 select-none overflow-hidden"
    >
      {/* Deep Aubergine & Antique Gold Ambient Radial Depth */}
      <div className="absolute w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle_at_center,rgba(126,34,206,0.22)_0%,rgba(55,18,95,0.15)_45%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute w-[500px] h-[500px] rounded-full bg-[#d4af37]/10 blur-[160px] pointer-events-none" />

      {/* Centerpiece: Antique Gold Neural Synapse "K" Constellation */}
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center pointer-events-none">
        
        {/* Precision Concentric AI Circuit Rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-[#d4af37]/25 border-dashed"
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
          className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full border border-[#eed98d]/20 border-dotted"
        />

        {/* Primary Neural "K" Synapse Network (Antique Gold) */}
        <motion.div
          animate={{
            scale: isStabilized ? [1, 1.03, 1] : 1,
            filter: isStabilized
              ? 'drop-shadow(0 0 25px rgba(212, 175, 55, 0.9)) drop-shadow(0 0 50px rgba(212, 175, 55, 0.4))'
              : 'drop-shadow(0 0 15px rgba(212, 175, 55, 0.55))'
          }}
          transition={{ duration: 1.8, repeat: isStabilized ? Infinity : 0, ease: 'easeInOut' }}
          className="relative z-10 flex items-center justify-center text-[#eed98d]"
        >
          <svg viewBox="0 0 200 200" className="w-44 h-44 sm:w-52 sm:h-52 fill-none">
            <defs>
              <linearGradient id="v22NeuralGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef3c7" />
                <stop offset="45%" stopColor="#d4af37" />
                <stop offset="100%" stopColor="#92400e" />
              </linearGradient>
              <radialGradient id="v22NodeGoldGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="40%" stopColor="#eed98d" />
                <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Neural Cross-Axon Webbing Lines */}
            <motion.line
              x1="65" y1="68" x2="96" y2="76"
              stroke="#eed98d" strokeWidth="1.2" strokeOpacity="0.45"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            <motion.line
              x1="65" y1="132" x2="94" y2="116"
              stroke="#eed98d" strokeWidth="1.2" strokeOpacity="0.45"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            <motion.line
              x1="96" y1="76" x2="94" y2="116"
              stroke="#eed98d" strokeWidth="1.2" strokeOpacity="0.5"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />

            {/* Main Neural Axon Pathways Forming "K" */}
            {/* 1. Vertical Neural Trunk */}
            <motion.path
              d="M 65 36 L 65 68 L 65 100 L 65 132 L 65 164"
              stroke="url(#v22NeuralGoldGrad)"
              strokeWidth="2.8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.0, ease: 'easeOut' }}
            />

            {/* 2. Upper Synaptic Branch */}
            <motion.path
              d="M 65 100 L 96 76 L 122 54 L 148 36"
              stroke="url(#v22NeuralGoldGrad)"
              strokeWidth="2.8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.25, ease: 'easeOut' }}
            />

            {/* 3. Lower Synaptic Branch */}
            <motion.path
              d="M 65 100 L 94 116 L 120 140 L 148 164"
              stroke="url(#v22NeuralGoldGrad)"
              strokeWidth="2.8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
            />

            {/* Serif Terminals */}
            <motion.line
              x1="52" y1="36" x2="78" y2="36"
              stroke="#eed98d" strokeWidth="1.5" strokeOpacity="0.6"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            />
            <motion.line
              x1="52" y1="164" x2="78" y2="164"
              stroke="#eed98d" strokeWidth="1.5" strokeOpacity="0.6"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            />
            <motion.line
              x1="138" y1="36" x2="158" y2="36"
              stroke="#eed98d" strokeWidth="1.5" strokeOpacity="0.6"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            />

            {/* Central Nexus Synaptic Pulse Ring */}
            <motion.circle
              cx="65" cy="100" r="14"
              stroke="#eed98d" strokeWidth="1" strokeOpacity="0.7"
              animate={{ r: [10, 18, 10], opacity: [0.8, 0.2, 0.8] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Synaptic Nodes along the Vertical Trunk */}
            <circle cx="65" cy="36" r="5" fill="url(#v22NodeGoldGlow)" />
            <circle cx="65" cy="36" r="2" fill="#ffffff" />
            <circle cx="65" cy="68" r="3.5" fill="#eed98d" />
            <circle cx="65" cy="100" r="6.5" fill="url(#v22NodeGoldGlow)" />
            <circle cx="65" cy="100" r="2.5" fill="#ffffff" />
            <circle cx="65" cy="132" r="3.5" fill="#eed98d" />
            <circle cx="65" cy="164" r="5" fill="url(#v22NodeGoldGlow)" />
            <circle cx="65" cy="164" r="2" fill="#ffffff" />

            {/* Synaptic Nodes along the Upper Branch */}
            <circle cx="96" cy="76" r="3.5" fill="#eed98d" />
            <circle cx="122" cy="54" r="3.5" fill="#eed98d" />
            <circle cx="148" cy="36" r="5" fill="url(#v22NodeGoldGlow)" />
            <circle cx="148" cy="36" r="2" fill="#ffffff" />

            {/* Synaptic Nodes along the Lower Branch */}
            <circle cx="94" cy="116" r="3.5" fill="#eed98d" />
            <circle cx="120" cy="140" r="3.5" fill="#eed98d" />
            <circle cx="148" cy="164" r="5" fill="url(#v22NodeGoldGlow)" />
            <circle cx="148" cy="164" r="2" fill="#ffffff" />
          </svg>
        </motion.div>

        {/* Ambient Pulsing Core */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.35, 0.7, 0.35]
          }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-28 h-28 rounded-full bg-[#d4af37]/20 blur-xl pointer-events-none"
        />
      </div>

      {/* Classical Haute-Couture Status Typography */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-8 text-center pointer-events-none z-10"
      >
        <div className="font-serif text-sm tracking-[0.35em] text-[#eed98d] uppercase font-medium mb-1 drop-shadow-[0_0_15px_rgba(212,175,55,0.6)]">
          V2.2 // AUBERGINE NEURAL SIGNATURE [K]
        </div>
        <div className="text-[10px] font-mono tracking-[0.25em] text-[#d4af37]/80 uppercase">
          SYNAPSE CALIBRATED // MMXXVI // {progress}%
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BootSequenceV5;
