import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface BootSequenceV6_2Props {
  onComplete: () => void;
}

const ECO_TERMINAL_LOGS = [
  'INITIALIZING PHOTOSYNTHETIC DIGITAL SEED (V6.2 ECO-SYSTEM)...',
  'UNFOLDING DAYLIGHT BIOLUMINESCENT PETALS (8-LEAF EXPANSION)...',
  'PROPAGATING SPRING MINT CELLULAR NETWORK (72 FRESH PATHWAYS)...',
  'SYNTHESIZING VIBRANT CHLOROPHYLL TENSOR BUS...',
  'DAYLIGHT BIOLUMINESCENCE CALIBRATED // MINT HARMONICS 100%...',
  'ORGANIC TENSOR EQUILIBRIUM ACHIEVED (LATENCY: 0.04ms)...',
  'SYSTEM V6.2 // FRESH ECO-SYSTEM ONLINE.'
];

export const BootSequenceV6_2: React.FC<BootSequenceV6_2Props> = ({ onComplete }) => {
  const targetText = 'SYSTEM V6.2 // FRESH ECO-SYSTEM ONLINE';
  const [displayText, setDisplayText] = useState('');
  const [isDecrypted, setIsDecrypted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [seedLanded, setSeedLanded] = useState(false);
  const [activeLogs, setActiveLogs] = useState<string[]>([]);
  const logsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seedTimer = setTimeout(() => {
      setSeedLanded(true);
    }, 400);

    return () => clearTimeout(seedTimer);
  }, []);

  useEffect(() => {
    if (!seedLanded) return;

    const chars = '0189XZAQKV#$&%0123456789';
    let frame = 0;
    const totalFrames = 50;

    const interval = setInterval(() => {
      frame++;
      const currentProgress = Math.min(frame / totalFrames, 1);
      const pct = Math.round(currentProgress * 100);
      setProgress(pct);

      const logIndex = Math.min(
        Math.floor(currentProgress * ECO_TERMINAL_LOGS.length),
        ECO_TERMINAL_LOGS.length - 1
      );
      setActiveLogs(ECO_TERMINAL_LOGS.slice(0, logIndex + 1));

      const revealedChars = Math.floor(currentProgress * targetText.length);
      let scrambled = '';
      for (let i = 0; i < targetText.length; i++) {
        if (targetText[i] === ' ' || targetText[i] === '/' || targetText[i] === '.') {
          scrambled += targetText[i];
        } else if (i < revealedChars) {
          scrambled += targetText[i];
        } else {
          scrambled += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      setDisplayText(scrambled);

      if (logsContainerRef.current) {
        logsContainerRef.current.scrollTop = logsContainerRef.current.scrollHeight;
      }

      if (frame >= totalFrames) {
        clearInterval(interval);
        setDisplayText(targetText);
        setIsDecrypted(true);
        setActiveLogs(ECO_TERMINAL_LOGS);

        setTimeout(() => {
          onComplete();
        }, 1500);
      }
    }, 32);

    return () => clearInterval(interval);
  }, [seedLanded, onComplete, targetText]);

  // 8 Blooming organic leaf petals radiating outward from center
  const bloomingPetals = [
    // 0 deg (North)
    'M 200 200 C 180 150 170 110 200 60 C 230 110 220 150 200 200',
    // 45 deg (North-East)
    'M 200 200 C 220 160 260 140 300 100 C 280 145 250 180 200 200',
    // 90 deg (East)
    'M 200 200 C 250 180 290 170 340 200 C 290 230 250 220 200 200',
    // 135 deg (South-East)
    'M 200 200 C 250 220 280 255 300 300 C 260 280 220 240 200 200',
    // 180 deg (South)
    'M 200 200 C 220 250 230 290 200 340 C 170 290 180 250 200 200',
    // 225 deg (South-West)
    'M 200 200 C 180 240 140 260 100 300 C 120 255 150 220 200 200',
    // 270 deg (West)
    'M 200 200 C 150 220 110 230 60 200 C 110 170 150 180 200 200',
    // 315 deg (North-West)
    'M 200 200 C 150 180 120 145 100 100 C 140 120 180 160 200 200'
  ];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#040a08] overflow-hidden select-none"
    >
      {/* Spring Mint Radiant Bloom */}
      <div className="absolute w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.24)_0%,rgba(16,185,129,0.12)_45%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute w-[440px] h-[440px] rounded-full bg-teal-400/10 blur-[130px] pointer-events-none" />

      {/* Bio-Digital Seed Dropping and Blooming Petal Animation */}
      <div className="relative w-72 h-72 sm:w-84 sm:h-84 flex items-center justify-center">
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full filter drop-shadow-[0_0_24px_rgba(52,211,153,0.55)]"
        >
          <defs>
            <linearGradient id="mintPetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a7f3d0" />
              <stop offset="50%" stopColor="#6ee7b7" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <radialGradient id="freshSeedGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f0fdf4" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#6ee7b7" stopOpacity="0.7" />
              <stop offset="80%" stopColor="#34d399" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#040a08" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* 1. Dropping Digital Seed Animation */}
          <motion.g
            initial={{ y: -160, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeIn' }}
          >
            <polygon
              points="200,184 216,200 200,216 184,200"
              fill="url(#freshSeedGlow)"
              stroke="#a7f3d0"
              strokeWidth="1.5"
            />
          </motion.g>

          {/* Touchdown Shockwave Ripple Ring */}
          {seedLanded && (
            <motion.circle
              cx="200"
              cy="200"
              r="40"
              fill="none"
              stroke="#6ee7b7"
              strokeWidth="1.2"
              initial={{ r: 8, opacity: 1 }}
              animate={{ r: 180, opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          )}

          {/* 2. Blooming Petals / Leaves Unfolding Outward */}
          {seedLanded &&
            bloomingPetals.map((d, index) => (
              <motion.path
                key={`petal-${index}`}
                d={d}
                fill="rgba(52,211,153,0.06)"
                stroke="url(#mintPetalGrad)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, scale: 0.3, opacity: 0 }}
                animate={{ pathLength: 1, scale: 1, opacity: 0.9 }}
                transition={{
                  duration: 1.1,
                  delay: index * 0.08,
                  ease: 'easeOut'
                }}
                style={{ originX: '200px', originY: '200px' }}
              />
            ))}

          {/* Endpoint Blooming Spore Nodes */}
          {seedLanded && (
            <g>
              {[
                [200, 60], [300, 100], [340, 200], [300, 300],
                [200, 340], [100, 300], [60, 200], [100, 100]
              ].map(([bx, by], i) => (
                <motion.circle
                  key={`node-${i}`}
                  cx={bx}
                  cy={by}
                  r="3.5"
                  fill="#040a08"
                  stroke="#a7f3d0"
                  strokeWidth="1.6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.8 + i * 0.06, duration: 0.4 }}
                />
              ))}
            </g>
          )}

          {/* 3. Concentric Floral Ring Guides */}
          {seedLanded && (
            <>
              <motion.circle
                cx="200"
                cy="200"
                r="135"
                fill="none"
                stroke="#34d399"
                strokeWidth="0.8"
                strokeOpacity="0.4"
                strokeDasharray="6 8"
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '200px', originY: '200px' }}
              />

              <motion.circle
                cx="200"
                cy="200"
                r="75"
                fill="none"
                stroke="#a7f3d0"
                strokeWidth="1.2"
                strokeOpacity="0.6"
                strokeDasharray="14 10"
                animate={{ rotate: -360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '200px', originY: '200px' }}
              />
            </>
          )}

          {/* 4. Central Converged Core */}
          {seedLanded && (
            <motion.circle
              cx="200"
              cy="200"
              r="24"
              fill="url(#freshSeedGlow)"
              initial={{ scale: 0 }}
              animate={{ scale: isDecrypted ? [1, 1.25, 1] : 1 }}
              transition={{ duration: 0.8 }}
              style={{ originX: '200px', originY: '200px' }}
            />
          )}
        </svg>

        {/* Ambient Pulsing Glow */}
        {seedLanded && (
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.35, 0.65, 0.35]
            }}
            transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-44 h-44 rounded-full bg-emerald-400/20 blur-xl pointer-events-none"
          />
        )}
      </div>

      {/* Decrypted Header */}
      <div className="mt-5 text-center max-w-lg px-4 space-y-2 z-10">
        <div className="flex items-center justify-center space-x-2 text-[10px] font-mono tracking-[0.25em] text-emerald-300 uppercase">
          <span>FRESH ECO-SYSTEM GERMINATION</span>
          <span>//</span>
          <span>{progress}%</span>
        </div>

        {/* Target Decrypted String */}
        <div className="text-sm sm:text-base font-mono font-bold tracking-[0.2em] text-emerald-200 h-7 flex items-center justify-center">
          <span className="drop-shadow-[0_0_12px_rgba(110,231,183,0.65)]">
            {displayText}
          </span>
        </div>

        {/* Precision Progress Hairline */}
        <div className="w-64 sm:w-80 h-[1.5px] bg-emerald-950 mx-auto overflow-hidden relative rounded-full">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 via-mint-300 to-teal-200 shadow-[0_0_10px_#6ee7b7]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Rapid Stream of Technical Terminal Logs */}
      <div className="mt-4 w-full max-w-md sm:max-w-lg px-4 z-10">
        <div
          ref={logsContainerRef}
          className="h-24 sm:h-28 overflow-y-auto rounded-xl bg-black/60 border border-emerald-400/30 backdrop-blur-md p-3 font-mono text-[10px] sm:text-[11px] space-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.8)] scrollbar-none"
        >
          {activeLogs.map((log, index) => (
            <div
              key={index}
              className={`flex items-start space-x-2 leading-tight ${
                index === activeLogs.length - 1 ? 'text-emerald-100 font-bold' : 'text-emerald-400/80'
              }`}
            >
              <span className="text-emerald-300 select-none">&gt;</span>
              <span>{log}</span>
            </div>
          ))}
          {activeLogs.length < ECO_TERMINAL_LOGS.length && (
            <div className="inline-block w-2 h-3.5 bg-emerald-300 animate-pulse ml-4" />
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default BootSequenceV6_2;
