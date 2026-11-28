import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface BootSequenceProps {
  onComplete: () => void;
}

export const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isStabilized, setIsStabilized] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2400;

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentPct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(currentPct);

      if (elapsed > 1600) {
        setIsStabilized(true);
      }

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
        scale: 1.05,
        filter: 'blur(10px)',
        transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
      }}
      className="fixed inset-0 z-[999] bg-[#030712] flex flex-col items-center justify-center p-6 select-none overflow-hidden"
    >
      {/* Deep Cyber Radial Glow */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-cyan-500/15 blur-[160px] pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-blue-600/10 blur-[130px] pointer-events-none" />

      {/* Hologram Scanlines Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,242,254,0.03)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />

      {/* Neural Synapse "K" Constellation Container */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center pointer-events-none">
        
        {/* Outer Rotating Calibration Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-cyan-500/20 border-dashed"
        />

        {/* Primary Neural "K" Synapse Network (Cyber Neon Blue) */}
        <motion.div
          animate={{
            scale: isStabilized ? [1, 1.03, 1] : 1,
            filter: isStabilized
              ? 'drop-shadow(0 0 25px rgba(0, 242, 254, 0.9)) drop-shadow(0 0 50px rgba(0, 242, 254, 0.45))'
              : 'drop-shadow(0 0 15px rgba(0, 242, 254, 0.6))'
          }}
          transition={{ duration: 1.6, repeat: isStabilized ? Infinity : 0, ease: 'easeInOut' }}
          className="relative z-10 flex items-center justify-center text-cyan-300"
        >
          <svg viewBox="0 0 200 200" className="w-44 h-44 sm:w-52 sm:h-52 fill-none">
            <defs>
              <linearGradient id="v1NeuralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#00f2fe" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
              <radialGradient id="v1NodeGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="40%" stopColor="#00f2fe" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Neural Cross-Axon Webbing Lines */}
            <motion.line
              x1="65" y1="68" x2="96" y2="76"
              stroke="#00f2fe" strokeWidth="1.2" strokeOpacity="0.4"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            <motion.line
              x1="65" y1="132" x2="94" y2="116"
              stroke="#00f2fe" strokeWidth="1.2" strokeOpacity="0.4"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            <motion.line
              x1="96" y1="76" x2="94" y2="116"
              stroke="#00f2fe" strokeWidth="1.2" strokeOpacity="0.5"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />

            {/* Main Neural Axon Pathways Forming "K" */}
            {/* 1. Vertical Neural Trunk */}
            <motion.path
              d="M 65 36 L 65 68 L 65 100 L 65 132 L 65 164"
              stroke="url(#v1NeuralGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.0, ease: 'easeOut' }}
            />

            {/* 2. Upper Synaptic Branch */}
            <motion.path
              d="M 65 100 L 96 76 L 122 54 L 148 36"
              stroke="url(#v1NeuralGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.25, ease: 'easeOut' }}
            />

            {/* 3. Lower Synaptic Branch */}
            <motion.path
              d="M 65 100 L 94 116 L 120 140 L 148 164"
              stroke="url(#v1NeuralGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
            />

            {/* Secondary Parallel Axon Fibers */}
            <motion.path
              d="M 59 48 L 59 152"
              stroke="#00f2fe"
              strokeWidth="1"
              strokeDasharray="3 3"
              strokeOpacity="0.4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.5 }}
            />

            {/* Central Nexus Synaptic Pulse Ring */}
            <motion.circle
              cx="65" cy="100" r="14"
              stroke="#00f2fe" strokeWidth="1" strokeOpacity="0.6"
              animate={{ r: [10, 18, 10], opacity: [0.8, 0.2, 0.8] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Synaptic Nodes along the Vertical Trunk */}
            <circle cx="65" cy="36" r="5" fill="url(#v1NodeGlow)" />
            <circle cx="65" cy="36" r="2" fill="#ffffff" />
            <circle cx="65" cy="68" r="3.5" fill="#00f2fe" />
            <circle cx="65" cy="100" r="6.5" fill="url(#v1NodeGlow)" />
            <circle cx="65" cy="100" r="2.5" fill="#ffffff" />
            <circle cx="65" cy="132" r="3.5" fill="#00f2fe" />
            <circle cx="65" cy="164" r="5" fill="url(#v1NodeGlow)" />
            <circle cx="65" cy="164" r="2" fill="#ffffff" />

            {/* Synaptic Nodes along the Upper Branch */}
            <circle cx="96" cy="76" r="3.5" fill="#00f2fe" />
            <circle cx="122" cy="54" r="3.5" fill="#00f2fe" />
            <circle cx="148" cy="36" r="5" fill="url(#v1NodeGlow)" />
            <circle cx="148" cy="36" r="2" fill="#ffffff" />

            {/* Synaptic Nodes along the Lower Branch */}
            <circle cx="94" cy="116" r="3.5" fill="#00f2fe" />
            <circle cx="120" cy="140" r="3.5" fill="#00f2fe" />
            <circle cx="148" cy="164" r="5" fill="url(#v1NodeGlow)" />
            <circle cx="148" cy="164" r="2" fill="#ffffff" />
          </svg>
        </motion.div>

        {/* Pulse Ripple Wave on Stabilization */}
        {isStabilized && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0.8 }}
            animate={{ scale: 1.4, opacity: 0 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
            className="absolute inset-0 rounded-full border border-cyan-400 pointer-events-none"
          />
        )}
      </div>

      {/* Cybernetic Telemetry Indicator */}
      <div className="mt-8 text-center space-y-2 pointer-events-none z-10">
        <div className="font-mono text-xs tracking-[0.3em] text-cyan-300 font-bold uppercase drop-shadow-[0_0_12px_rgba(0,242,254,0.6)]">
          {isStabilized ? 'NEURAL SIGNATURE [K] // SYNAPSE LOCKED' : 'CONSTRUCTING SYNAPTIC DATA MESH...'}
        </div>

        {/* Progress Bar */}
        <div className="w-56 sm:w-64 h-1 bg-cyan-950/80 rounded-full overflow-hidden border border-cyan-500/30 mx-auto">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-cyan-200"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* System Diagnostics Counter */}
        <div className="font-mono text-[10px] text-cyan-400/60 tracking-widest">
          NEURAL CORES ONLINE: {progress}% // SYSTEM READY
        </div>
      </div>
    </motion.div>
  );
};

export default BootSequence;
