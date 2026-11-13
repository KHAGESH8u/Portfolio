import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface BootSequenceV3_2Props {
  onComplete: () => void;
}

const HEX_CHARS = '0123456789ABCDEF!@#$%&*<>[]{}~_+=';
const TARGET_TEXT = 'V3.2 // FONT OVERRIDE';

const CIPHER_STREAM = [
  '0x7FFF89A4 :: ALLOCATING MODERN SANS-SERIF PIPELINE',
  'SHA256: 9f86d081884c7d659a2feaa0c55ad015',
  'COMPUTING RESIDUAL SYNAPTIC ATTENTION WEIGHTS',
  'TYPOGRAPHY_OVERRIDE: INJECTING V1 INTER SANS STACK',
  'GLSL_SHADER_LINK: SUCCESSFUL [60FPS_LOCKED]',
  'FONT_FAMILY: INTER / JETBRAINS MONO MOUNTED',
  'DECRYPTING KERNEL SIGNATURES [VERIFIED]',
  'PARALLEL_BATCH_NORM: 512 THREADS MOUNTED',
  'BUFFER_CONCURRENCY: ZERO_LATENCY_ACTIVE',
  'SYSTEM V3.2: 100% OPERATIONAL'
];

export const BootSequenceV3_2: React.FC<BootSequenceV3_2Props> = ({ onComplete }) => {
  const [streamIndex, setStreamIndex] = useState(0);
  const [decryptedText, setDecryptedText] = useState('');
  const [isDecrypted, setIsDecrypted] = useState(false);
  const [progress, setProgress] = useState(0);
  const streamEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2200; // 2.2 seconds loading sequence

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      setStreamIndex(Math.min(CIPHER_STREAM.length, Math.floor((pct / 100) * CIPHER_STREAM.length) + 1));

      if (pct > 35 && pct < 85) {
        const revealedCount = Math.floor(((pct - 35) / 50) * TARGET_TEXT.length);
        let currentStr = TARGET_TEXT.slice(0, revealedCount);
        for (let i = revealedCount; i < TARGET_TEXT.length; i++) {
          currentStr += HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)];
        }
        setDecryptedText(currentStr);
      } else if (pct >= 85) {
        setDecryptedText(TARGET_TEXT);
        setIsDecrypted(true);
      } else {
        let randomStr = '';
        for (let i = 0; i < TARGET_TEXT.length; i++) {
          randomStr += HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)];
        }
        setDecryptedText(randomStr);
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

  useEffect(() => {
    streamEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [streamIndex]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black font-sans select-none overflow-hidden"
    >
      {/* Radiant Cyber Purple Ambient Glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[150px] pointer-events-none" />

      {/* Terminal Viewport */}
      <div className="relative w-full max-w-xl mx-4 p-6 sm:p-8 rounded-2xl bg-black/80 border border-purple-500/30 backdrop-blur-2xl shadow-[0_0_50px_rgba(168,85,247,0.25)]">
        {/* Window Topbar */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-purple-500/20">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500/20" />
            <span className="text-xs font-mono text-purple-400 font-semibold ml-2">
              TERMINAL // V3.2_FONT_OVERRIDE
            </span>
          </div>
          <span className="text-[10px] font-mono text-purple-400/80 uppercase">
            STATUS: {progress}%
          </span>
        </div>

        {/* Rapid Cipher Telemetry Log Stream */}
        <div className="h-32 overflow-hidden font-mono text-xs text-purple-300/80 space-y-1 mb-6">
          {CIPHER_STREAM.slice(0, streamIndex).map((line, idx) => (
            <div key={idx} className="flex items-center space-x-2">
              <span className="text-purple-500 select-none">&gt;</span>
              <span className="truncate">{line}</span>
            </div>
          ))}
          <div ref={streamEndRef} />
        </div>

        {/* Decrypted Identity Header (V1 Sans-Serif Font Stack) */}
        <div className="pt-2 text-center">
          <div className="text-xs font-mono tracking-widest text-purple-400 mb-1">
            TYPOGRAPHY OVERRIDE // SANS-SERIF KERNEL
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-sans h-9 flex items-center justify-center">
            <span className="bg-gradient-to-r from-white via-purple-200 to-fuchsia-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(168,85,247,0.6)]">
              {decryptedText}
            </span>
          </h2>
        </div>

        {/* Cyber Progress Line */}
        <div className="w-full h-[2px] bg-purple-950 mt-6 relative overflow-hidden rounded-full">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-purple-300 shadow-[0_0_12px_#c084fc]"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'linear' }}
          />
        </div>

        {/* Status Footer */}
        <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span>INTER SANS-SERIF LOADED</span>
          {isDecrypted && (
            <span className="text-purple-300 animate-pulse">LOCKED [OK]</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default BootSequenceV3_2;
