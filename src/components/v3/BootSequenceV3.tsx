import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface BootSequenceV3Props {
  onComplete: () => void;
}

const CIPHER_BLOCKS = [
  '0x7F #9B &2A $8C %4E !1D ?3F',
  '#K8 $4F &9A %2C !7E ?0B *3D',
  '0x4A %8F !3C $7D &1E ?9B #5A',
  '*9C &3A $7F %1D !4E ?8B #0A',
  'DECRYPTING NEURAL SHARDS [K]',
  'CIPHER RESOLVED // 100% ONLINE'
];

export const BootSequenceV3: React.FC<BootSequenceV3Props> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDecrypted, setIsDecrypted] = useState(false);
  const [activeCipher, setActiveCipher] = useState(CIPHER_BLOCKS[0]);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2400;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < 1400) {
        const idx = Math.floor((elapsed / 250) % (CIPHER_BLOCKS.length - 2));
        setActiveCipher(CIPHER_BLOCKS[idx]);
      } else {
        setIsDecrypted(true);
        setActiveCipher(CIPHER_BLOCKS[CIPHER_BLOCKS.length - 1]);
      }

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 250);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
        filter: 'brightness(1.5) blur(12px)',
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
      }}
      className="fixed inset-0 z-[999] bg-[#020005] flex flex-col items-center justify-center p-6 select-none overflow-hidden"
    >
      {/* Piercing Neon Violet Flare Background */}
      <div className="absolute w-[650px] h-[650px] rounded-full bg-purple-600/20 blur-[180px] pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-fuchsia-600/15 blur-[140px] pointer-events-none" />

      {/* Cyber Grid Texture Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      {/* Centerpiece: Encrypted Block Decrypting into Glowing Purple Neural "K" */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center pointer-events-none">
        
        {/* Outer Hexagonal Cyber Frame */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full stroke-purple-500/30 fill-none" strokeWidth="1">
          <polygon points="50,4 90,26 90,74 50,96 10,74 10,26" />
        </svg>

        {/* Phase 1: Glitching Encrypted Matrix Block */}
        {!isDecrypted ? (
          <motion.div
            animate={{ opacity: [0.7, 1, 0.5, 0.9] }}
            transition={{ duration: 0.15, repeat: Infinity }}
            className="flex flex-col items-center justify-center font-mono text-xs sm:text-sm text-purple-400 space-y-1.5 p-4 rounded-xl bg-purple-950/20 border border-purple-500/40 backdrop-blur-md shadow-[0_0_25px_rgba(168,85,247,0.3)]"
          >
            <div className="text-[10px] text-purple-300 font-bold tracking-widest uppercase">
              DECRYPTING ENCRYPTED SHARDS
            </div>
            <div className="tracking-widest font-bold text-fuchsia-300">
              {activeCipher}
            </div>
            <div className="text-[9px] text-purple-400/70">
              HASH_0xK // RECONSTRUCTING...
            </div>
          </motion.div>
        ) : (
          /* Phase 2: Authentic Neural "K" Synapse Network in Neon Violet */
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{
              scale: [1, 1.04, 1],
              opacity: 1,
              filter: 'drop-shadow(0 0 25px rgba(168, 85, 247, 0.9)) drop-shadow(0 0 50px rgba(192, 132, 252, 0.5))'
            }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 flex items-center justify-center text-purple-300"
          >
            <svg viewBox="0 0 200 200" className="w-44 h-44 sm:w-52 sm:h-52 fill-none">
              <defs>
                <linearGradient id="v3NeuralVioletGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e9d5ff" />
                  <stop offset="45%" stopColor="#c084fc" />
                  <stop offset="100%" stopColor="#7e22ce" />
                </linearGradient>
                <radialGradient id="v3NodeVioletGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="40%" stopColor="#c084fc" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Neural Cross-Axon Webbing Lines */}
              <motion.line
                x1="65" y1="68" x2="96" y2="76"
                stroke="#c084fc" strokeWidth="1.2" strokeOpacity="0.45"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.6 }}
              />
              <motion.line
                x1="65" y1="132" x2="94" y2="116"
                stroke="#c084fc" strokeWidth="1.2" strokeOpacity="0.45"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              />
              <motion.line
                x1="96" y1="76" x2="94" y2="116"
                stroke="#c084fc" strokeWidth="1.2" strokeOpacity="0.5"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              />

              {/* Main Axons Forming "K" */}
              {/* Vertical Trunk */}
              <motion.path
                d="M 65 36 L 65 68 L 65 100 L 65 132 L 65 164"
                stroke="url(#v3NeuralVioletGrad)"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />

              {/* Upper Synaptic Branch */}
              <motion.path
                d="M 65 100 L 96 76 L 122 54 L 148 36"
                stroke="url(#v3NeuralVioletGrad)"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
              />

              {/* Lower Synaptic Branch */}
              <motion.path
                d="M 65 100 L 94 116 L 120 140 L 148 164"
                stroke="url(#v3NeuralVioletGrad)"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
              />

              {/* Central Nexus Synaptic Pulse Ring */}
              <motion.circle
                cx="65" cy="100" r="14"
                stroke="#c084fc" strokeWidth="1" strokeOpacity="0.7"
                animate={{ r: [10, 18, 10], opacity: [0.8, 0.2, 0.8] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Synaptic Nodes along the Vertical Trunk */}
              <circle cx="65" cy="36" r="5" fill="url(#v3NodeVioletGlow)" />
              <circle cx="65" cy="36" r="2" fill="#ffffff" />
              <circle cx="65" cy="68" r="3.5" fill="#c084fc" />
              <circle cx="65" cy="100" r="6.5" fill="url(#v3NodeVioletGlow)" />
              <circle cx="65" cy="100" r="2.5" fill="#ffffff" />
              <circle cx="65" cy="132" r="3.5" fill="#c084fc" />
              <circle cx="65" cy="164" r="5" fill="url(#v3NodeVioletGlow)" />
              <circle cx="65" cy="164" r="2" fill="#ffffff" />

              {/* Synaptic Nodes along the Upper Branch */}
              <circle cx="96" cy="76" r="3.5" fill="#c084fc" />
              <circle cx="122" cy="54" r="3.5" fill="#c084fc" />
              <circle cx="148" cy="36" r="5" fill="url(#v3NodeVioletGlow)" />
              <circle cx="148" cy="36" r="2" fill="#ffffff" />

              {/* Synaptic Nodes along the Lower Branch */}
              <circle cx="94" cy="116" r="3.5" fill="#c084fc" />
              <circle cx="120" cy="140" r="3.5" fill="#c084fc" />
              <circle cx="148" cy="164" r="5" fill="url(#v3NodeVioletGlow)" />
              <circle cx="148" cy="164" r="2" fill="#ffffff" />
            </svg>
          </motion.div>
        )}

        {/* Concentric Pulse Ring on Decrypt */}
        {isDecrypted && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0.9 }}
            animate={{ scale: 1.4, opacity: 0 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
            className="absolute inset-0 rounded-full border border-purple-400 pointer-events-none"
          />
        )}
      </div>

      {/* Haute-Couture Violet Status Typography */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-8 text-center pointer-events-none z-10"
      >
        <div className="font-mono text-sm tracking-[0.3em] text-purple-300 uppercase font-bold mb-1 drop-shadow-[0_0_15px_rgba(168,85,247,0.7)]">
          {isDecrypted ? 'V3.1 // NEON VIOLET SIGNATURE [K] ONLINE' : 'DECRYPTING CIPHER MATRIX...'}
        </div>
        <div className="text-[10px] font-mono tracking-widest text-purple-400/80 uppercase">
          CYBERNETIC AI ARCHITECTURE // {progress}%
        </div>

        {/* Progress Hairline */}
        <div className="w-56 h-[1.5px] bg-purple-950 mx-auto rounded-full overflow-hidden mt-3">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-600 via-fuchsia-400 to-purple-200 shadow-[0_0_10px_#a855f7]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BootSequenceV3;
