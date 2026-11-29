import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface BootSequenceV2Props {
  onComplete: () => void;
}

export const BootSequenceV2: React.FC<BootSequenceV2Props> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2300;

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentPct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(currentPct);

      if (currentPct >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          onComplete();
        }, 300);
      }
    }, 25);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: 'blur(8px)',
        transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
      }}
      className="fixed inset-0 z-[999] bg-[#07020d] flex flex-col items-center justify-center p-6 select-none overflow-hidden"
    >
      {/* Deep Imperial Aubergine & Antique Gold Radial Halos */}
      <div className="absolute w-[650px] h-[650px] rounded-full bg-[#581c87]/25 blur-[160px] pointer-events-none" />
      <div className="absolute w-[450px] h-[450px] rounded-full bg-[#d4af37]/15 blur-[140px] pointer-events-none" />

      {/* Central Neural Synapse "K" Constellation */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center pointer-events-none">
        
        {/* Outer Orbiting Celestial Gold Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-[#d4af37]/25 border-dashed"
        />

        {/* Middle Expanding Aura Ring */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [0.85, 1.05, 1], opacity: [0.3, 0.7, 0.5] }}
          transition={{ duration: 2.4, ease: 'easeInOut' }}
          className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full border border-[#eed98d]/30 shadow-[0_0_35px_rgba(212,175,55,0.2)]"
        />

        {/* Neural Antique Gold Synapse SVG */}
        <svg viewBox="0 0 200 200" className="w-44 h-44 sm:w-52 sm:h-52 fill-none drop-shadow-[0_0_25px_rgba(212,175,55,0.65)]">
          <defs>
            <linearGradient id="v2GoldNeuralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="45%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#996515" />
            </linearGradient>
            <radialGradient id="v2GoldNodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#eed98d" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Inter-synaptic cross-linking threads */}
          <motion.line
            x1="68" y1="68" x2="96" y2="76"
            stroke="#d4af37" strokeWidth="1.2" strokeOpacity="0.4"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          />
          <motion.line
            x1="68" y1="132" x2="94" y2="116"
            stroke="#d4af37" strokeWidth="1.2" strokeOpacity="0.4"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
          />
          <motion.line
            x1="96" y1="76" x2="94" y2="116"
            stroke="#d4af37" strokeWidth="1.2" strokeOpacity="0.5"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: 0.4 }}
          />

          {/* 1. Vertical Classical Neural Spine */}
          <motion.path
            d="M 68 36 L 68 68 L 68 100 L 68 132 L 68 164"
            stroke="url(#v2GoldNeuralGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
          />

          {/* 2. Upper Synaptic Branch */}
          <motion.path
            d="M 68 100 L 96 76 L 122 54 L 148 36"
            stroke="url(#v2GoldNeuralGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, delay: 0.25, ease: 'easeInOut' }}
          />

          {/* 3. Lower Synaptic Branch */}
          <motion.path
            d="M 68 100 L 94 116 L 120 140 L 148 164"
            stroke="url(#v2GoldNeuralGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, delay: 0.45, ease: 'easeInOut' }}
          />

          {/* Golden Synaptic Nexus Pulse Ring */}
          <motion.circle
            cx="68" cy="100" r="15"
            stroke="#eed98d" strokeWidth="1" strokeOpacity="0.7"
            animate={{ r: [10, 19, 10], opacity: [0.8, 0.2, 0.8] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Glowing Golden Synaptic Nodes */}
          <circle cx="68" cy="36" r="5" fill="url(#v2GoldNodeGlow)" />
          <circle cx="68" cy="36" r="2" fill="#ffffff" />
          <circle cx="68" cy="68" r="3.5" fill="#eed98d" />
          <circle cx="68" cy="100" r="6.5" fill="url(#v2GoldNodeGlow)" />
          <circle cx="68" cy="100" r="2.5" fill="#ffffff" />
          <circle cx="68" cy="132" r="3.5" fill="#eed98d" />
          <circle cx="68" cy="164" r="5" fill="url(#v2GoldNodeGlow)" />
          <circle cx="68" cy="164" r="2" fill="#ffffff" />

          {/* Upper Branch Nodes */}
          <circle cx="96" cy="76" r="3.5" fill="#eed98d" />
          <circle cx="122" cy="54" r="3.5" fill="#eed98d" />
          <circle cx="148" cy="36" r="5" fill="url(#v2GoldNodeGlow)" />
          <circle cx="148" cy="36" r="2" fill="#ffffff" />

          {/* Lower Branch Nodes */}
          <circle cx="94" cy="116" r="3.5" fill="#eed98d" />
          <circle cx="120" cy="140" r="3.5" fill="#eed98d" />
          <circle cx="148" cy="164" r="5" fill="url(#v2GoldNodeGlow)" />
          <circle cx="148" cy="164" r="2" fill="#ffffff" />
        </svg>
      </div>

      {/* Royal Editorial Telemetry Indicator */}
      <div className="mt-8 text-center space-y-2 pointer-events-none z-10">
        <div className="font-serif text-sm tracking-[0.25em] text-[#eed98d] font-bold uppercase drop-shadow-[0_0_12px_rgba(212,175,55,0.45)]">
          NEURAL MONOGRAM [K] // CALIBRATING SYNAPSE
        </div>

        {/* Fine Gold Progress Bar */}
        <div className="w-56 sm:w-64 h-[2px] bg-[#2e1065] rounded-full overflow-hidden border border-[#d4af37]/30 mx-auto">
          <motion.div
            className="h-full bg-gradient-to-r from-[#996515] via-[#d4af37] to-[#fef3c7]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Section Designation */}
        <div className="font-mono text-[9px] text-[#d4af37]/60 tracking-widest uppercase">
          EDITION 2.1 // AUBERGINE CLASSIC // {progress}%
        </div>
      </div>
    </motion.div>
  );
};

export default BootSequenceV2;
