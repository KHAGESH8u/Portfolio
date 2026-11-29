import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface BootSequenceV6_2Props {
  onComplete: () => void;
}

const ECO_TERMINAL_LOGS = [
  'GERMINATING FRESH PHOTOSYNTHETIC SEED...',
  'WEAVING SPRING MINT CYBER-VINES INTO MONOGRAM [K]...',
  'UNFOLDING DAYLIGHT BIOLUMINESCENT LEAF NODES...',
  'SYNTHESIZING VIBRANT CHLOROPHYLL TENSOR LATTICE...',
  'SYSTEM V5.2 // FRESH ECO-SYSTEM SIGNATURE [K] ONLINE.'
];

export const BootSequenceV6_2: React.FC<BootSequenceV6_2Props> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFormed, setIsFormed] = useState(false);
  const [activeLogs, setActiveLogs] = useState<string[]>([]);
  const logsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2400;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      const logIdx = Math.min(
        Math.floor((pct / 100) * ECO_TERMINAL_LOGS.length),
        ECO_TERMINAL_LOGS.length - 1
      );
      setActiveLogs(ECO_TERMINAL_LOGS.slice(0, logIdx + 1));

      if (elapsed > 1500) {
        setIsFormed(true);
      }

      if (logsContainerRef.current) {
        logsContainerRef.current.scrollTop = logsContainerRef.current.scrollHeight;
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
        scale: 1.04,
        filter: 'blur(10px)',
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
      }}
      className="fixed inset-0 z-[999] bg-[#040a08] flex flex-col items-center justify-center p-6 select-none overflow-hidden"
    >
      {/* Spring Mint Radiant Bloom */}
      <div className="absolute w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.22)_0%,rgba(16,185,129,0.12)_45%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute w-[440px] h-[440px] rounded-full bg-teal-400/10 blur-[130px] pointer-events-none" />

      {/* Centerpiece: Fresh Mint Vines Weaving into "K" */}
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center pointer-events-none">
        
        {/* Concentric Floral Ring Guides */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-emerald-400/25 border-dashed"
        />

        {/* Fresh Mint Vines Weaving into "K" SVG */}
        <svg viewBox="0 0 200 200" className="w-40 h-40 sm:w-48 sm:h-48 drop-shadow-[0_0_24px_rgba(52,211,153,0.65)]">
          <defs>
            <linearGradient id="mintKGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a7f3d0" />
              <stop offset="50%" stopColor="#6ee7b7" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>

          {/* 1. Main Vertical Trunk Tendril */}
          <motion.path
            d="M 68 35 C 66 65 70 95 68 125 C 67 145 69 160 68 165"
            fill="none"
            stroke="url(#mintKGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
          />
          {/* Secondary intertwined spring vine */}
          <motion.path
            d="M 72 38 C 74 68 66 98 72 128 C 73 148 70 162 72 165"
            fill="none"
            stroke="#a7f3d0"
            strokeWidth="1.8"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, delay: 0.2, ease: 'easeInOut' }}
          />

          {/* 2. Upper Blooming Branch Vine */}
          <motion.path
            d="M 70 105 C 85 100 115 75 142 42"
            fill="none"
            stroke="url(#mintKGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, delay: 0.35, ease: 'easeInOut' }}
          />
          <motion.path
            d="M 75 108 C 90 95 120 70 145 45"
            fill="none"
            stroke="#a7f3d0"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, delay: 0.45, ease: 'easeInOut' }}
          />

          {/* 3. Lower Root Arm Tendril */}
          <motion.path
            d="M 98 95 C 112 115 132 142 148 165"
            fill="none"
            stroke="url(#mintKGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, delay: 0.55, ease: 'easeInOut' }}
          />
          <motion.path
            d="M 102 98 C 115 118 135 145 152 165"
            fill="none"
            stroke="#6ee7b7"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, delay: 0.65, ease: 'easeInOut' }}
          />

          {/* Central Nexus Bio-Synaptic Pulse Ring */}
          <motion.circle
            cx="70" cy="105" r="14"
            stroke="#34d399" strokeWidth="1" strokeOpacity="0.75"
            animate={{ r: [10, 18, 10], opacity: [0.8, 0.2, 0.8] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Blooming Mint Leaves at Terminals */}
          <circle cx="68" cy="35" r="3.2" fill="#f0fdf4" />
          <circle cx="68" cy="165" r="3.2" fill="#f0fdf4" />
          <circle cx="142" cy="42" r="3.2" fill="#f0fdf4" />
          <circle cx="148" cy="165" r="3.2" fill="#f0fdf4" />
          <circle cx="70" cy="105" r="4.5" fill="#6ee7b7" />
          <circle cx="70" cy="105" r="2" fill="#ffffff" />
        </svg>

        {/* Ambient Daylight Mint Bloom */}
        <motion.div
          animate={{
            scale: isFormed ? [1, 1.12, 1] : 1,
            opacity: isFormed ? [0.45, 0.8, 0.45] : 0.25
          }}
          transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-36 h-36 rounded-full bg-emerald-400/20 blur-2xl pointer-events-none"
        />
      </div>

      {/* Decrypted Header */}
      <div className="mt-6 text-center max-w-lg px-4 space-y-1.5 z-10 pointer-events-none">
        <div className="text-[10px] font-mono tracking-[0.25em] text-emerald-300 uppercase">
          ECO-SYSTEM GERMINATION // {progress}%
        </div>
        <div className="text-sm font-mono font-bold tracking-[0.2em] text-emerald-100">
          <span className="drop-shadow-[0_0_12px_rgba(110,231,183,0.7)]">
            {isFormed ? 'V5.2 // FRESH ECO-SYSTEM SIGNATURE [K] ONLINE' : 'WEAVING SPRING MINT CYBER-VINES...'}
          </span>
        </div>

        {/* Precision Progress Hairline */}
        <div className="w-56 h-[1.5px] bg-emerald-950 mx-auto rounded-full overflow-hidden mt-2">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-500 via-mint-300 to-teal-200 shadow-[0_0_10px_#6ee7b7]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Terminal logs */}
      <div className="mt-4 w-full max-w-xs sm:max-w-sm px-4 z-10 pointer-events-none">
        <div
          ref={logsContainerRef}
          className="h-16 overflow-hidden rounded-xl bg-black/60 border border-emerald-400/30 backdrop-blur-md p-2 font-mono text-[9px] space-y-1"
        >
          {activeLogs.map((log, index) => (
            <div key={index} className="text-emerald-300/80 truncate">
              &gt; {log}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default BootSequenceV6_2;
