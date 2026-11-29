import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface BootSequenceV4_2Props {
  onComplete: () => void;
}

export const BootSequenceV4_2: React.FC<BootSequenceV4_2Props> = ({ onComplete }) => {
  // Stages: 'expanding' (0-1.0s) -> 'holding' (1.0-2.4s, 1.4s frozen hold) -> 'dissolving' (2.4-2.8s)
  const [stage, setStage] = useState<'expanding' | 'holding' | 'dissolving'>('expanding');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const totalDuration = 2700;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / totalDuration) * 100));
      setProgress(pct);

      if (elapsed < 1000) {
        setStage('expanding');
      } else if (elapsed < 2400) {
        setStage('holding');
      } else {
        setStage('dissolving');
      }

      if (elapsed >= totalDuration) {
        clearInterval(interval);
        onComplete();
      }
    }, 20);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: 'blur(10px)',
        transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
      }}
      className="fixed inset-0 z-[999] bg-[#011112] flex flex-col items-center justify-center p-6 select-none overflow-hidden"
    >
      {/* Subdued Teal Atmospheric Core Glow */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(15,118,110,0.16)_0%,rgba(8,51,51,0.1)_45%,transparent_75%)] blur-3xl pointer-events-none" />

      {/* Centerpiece: Sharp Circuit PCB Tensor Graph converging to geometric 'K' */}
      <div className="relative w-72 h-72 sm:w-84 sm:h-84 flex items-center justify-center pointer-events-none">
        
        {/* Subtle Outer Octagonal PCB Boundary */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 240 240">
          {/* Outer Octagon Frame */}
          <motion.polygon
            points="60,20 180,20 220,60 220,180 180,220 60,220 20,180 20,60"
            fill="none"
            stroke="#0d9488"
            strokeWidth="1.2"
            strokeOpacity={stage === 'holding' ? 0.55 : 0.25}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />

          {/* Precision 45° and 90° Circuit Feed Traces */}
          {[
            "M 120 20 L 120 45 L 95 70",
            "M 60 20 L 60 40 L 80 60",
            "M 180 20 L 180 40 L 160 60",
            "M 120 220 L 120 195 L 95 170",
            "M 60 220 L 60 200 L 80 180",
            "M 180 220 L 180 200 L 160 180",
            "M 20 120 L 45 120 L 70 95",
            "M 220 120 L 195 120 L 170 145",
            "M 20 60 L 50 60 L 70 80",
            "M 220 180 L 190 180 L 170 160"
          ].map((d, idx) => (
            <motion.path
              key={idx}
              d={d}
              fill="none"
              stroke="#14b8a6"
              strokeWidth="1.2"
              strokeOpacity={0.45}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, delay: idx * 0.02, ease: 'easeOut' }}
            />
          ))}

          {/* Central Converged Stylized Geometric 'K' in Soft Ice Silver */}
          {/* Central Nexus Synaptic Pulse Ring */}
          <motion.circle
            cx="88" cy="120" r="14"
            stroke="#67e8f9" strokeWidth="1" strokeOpacity="0.7"
            animate={{ r: [10, 18, 10], opacity: [0.8, 0.2, 0.8] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.line
            x1="88"
            y1="64"
            x2="88"
            y2="176"
            stroke="#cbd5e1"
            strokeWidth="3.2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
          />

          <motion.path
            d="M 88 120 L 115 120 L 152 74"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
          />

          <motion.path
            d="M 110 126 L 152 168"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="3.2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
          />

          <motion.line
            x1="152"
            y1="74"
            x2="164"
            y2="74"
            stroke="#cbd5e1"
            strokeWidth="3.2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay: 0.55 }}
          />

          <motion.line
            x1="152"
            y1="168"
            x2="164"
            y2="168"
            stroke="#cbd5e1"
            strokeWidth="3.2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay: 0.65 }}
          />

          {/* Soft Cyan-Grey Solder Nodes */}
          {[
            [88, 64], [88, 120], [88, 176],
            [164, 74], [164, 168], [115, 120],
            [60, 20], [180, 20], [220, 60], [220, 180],
            [180, 220], [60, 220], [20, 180], [20, 60],
            [95, 70], [95, 170], [160, 60], [160, 180]
          ].map(([cx, cy], idx) => (
            <motion.circle
              key={idx}
              cx={cx}
              cy={cy}
              r={idx < 6 ? "3" : "2"}
              fill={idx < 6 ? "#cbd5e1" : "#67e8f9"}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: stage === 'holding' ? (idx < 6 ? 1.2 : 1) : 1,
                opacity: 0.85
              }}
              transition={{ duration: 0.4, delay: 0.3 + idx * 0.02 }}
            />
          ))}
        </svg>

        {/* Ambient Pulsing Glow */}
        <motion.div
          animate={{
            scale: stage === 'holding' ? [1, 1.04, 1] : 1,
            opacity: stage === 'holding' ? [0.4, 0.65, 0.4] : 0.25
          }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-28 h-28 rounded-2xl bg-teal-400/10 blur-xl pointer-events-none"
        />
      </div>

      {/* Subdued Ice Silver Status Typography */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-8 text-center pointer-events-none"
      >
        <div className="font-serif text-sm tracking-[0.35em] text-slate-300 uppercase font-medium mb-1.5 drop-shadow-[0_0_10px_rgba(203,213,225,0.4)]">
          V4.2 // MUTED NEURAL TENSOR GRAPH
        </div>
        <div className="text-[10px] font-mono tracking-[0.25em] text-cyan-200/80 uppercase">
          {stage === 'holding' ? 'TOPOLOGY STABILIZED // SUBDUED AMBIENCE' : `CALIBRATING SUBDUED SYNAPSES // ${progress}%`}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BootSequenceV4_2;
