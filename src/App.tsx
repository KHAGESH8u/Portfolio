import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GripVertical,
  Columns,
  ChevronDown,
  ChevronUp,
  ArrowLeftRight
} from 'lucide-react';

import { PortfolioV1 } from './components/PortfolioV1';
import { PortfolioV2_1 } from './components/PortfolioV2_1';
import { PortfolioV2_2 } from './components/PortfolioV2_2';
import { PortfolioV3_1 } from './components/PortfolioV3_1';
import { PortfolioV3_2 } from './components/PortfolioV3_2';
import { PortfolioV4_1 } from './components/PortfolioV4_1';
import { PortfolioV4_2 } from './components/PortfolioV4_2';
import { PortfolioV6_1 } from './components/PortfolioV6_1';
import { PortfolioV6_2 } from './components/PortfolioV6_2';

export type VersionKey =
  | 'v1'
  | 'v2.1'
  | 'v2.2'
  | 'v3.1'
  | 'v3.2'
  | 'v4.1'
  | 'v4.2'
  | 'v6.1'
  | 'v6.2';

interface VersionMeta {
  key: VersionKey;
  label: string;
  name: string;
  subtitle: string;
  accent: string;
  badgeClass: string;
  component: React.ComponentType;
}

const VERSIONS: VersionMeta[] = [
  {
    key: 'v1',
    label: 'V1',
    name: 'Cyber Blue',
    subtitle: 'Original High-Tech Cybernetic Interface',
    accent: '#00f2fe',
    badgeClass: 'border-cyan-500/50 text-cyan-300 shadow-[0_0_15px_rgba(0,242,254,0.3)]',
    component: PortfolioV1
  },
  {
    key: 'v2.1',
    label: 'V2.1',
    name: 'Aubergine Gold',
    subtitle: 'Editorial Luxury // Classical Geometry',
    accent: '#d4af37',
    badgeClass: 'border-[#d4af37]/50 text-[#eed98d] font-serif shadow-[0_0_15px_rgba(212,175,55,0.3)]',
    component: PortfolioV2_1
  },
  {
    key: 'v2.2',
    label: 'V2.2',
    name: 'Aubergine Neural',
    subtitle: 'Antique Gold Synapse Mesh // AI Core',
    accent: '#d4af37',
    badgeClass: 'border-[#d4af37]/60 text-[#eed98d] font-serif shadow-[0_0_15px_rgba(212,175,55,0.35)]',
    component: PortfolioV2_2
  },
  {
    key: 'v3.1',
    label: 'V3.1',
    name: 'Neon Violet',
    subtitle: 'Cybernetic AI // Glassmorphic Architecture',
    accent: '#a855f7',
    badgeClass: 'border-purple-500/50 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.3)]',
    component: PortfolioV3_1
  },
  {
    key: 'v3.2',
    label: 'V3.2',
    name: 'Violet + V1 Font',
    subtitle: 'Neon Violet with V1 Bold Typography Stack',
    accent: '#c084fc',
    badgeClass: 'border-purple-400/50 text-purple-200 shadow-[0_0_15px_rgba(192,132,252,0.3)]',
    component: PortfolioV3_2
  },
  {
    key: 'v4.1',
    label: 'V4.1',
    name: 'Teal & Porcelain',
    subtitle: 'High-Contrast Angular Tensor Graph',
    accent: '#2dd4bf',
    badgeClass: 'border-teal-400/50 text-teal-200 shadow-[0_0_15px_rgba(45,212,191,0.35)]',
    component: PortfolioV4_1
  },
  {
    key: 'v4.2',
    label: 'V4.2',
    name: 'Subdued Teal',
    subtitle: 'Soft Ice Silver / Cyan-Grey Ambient Synapse',
    accent: '#67e8f9',
    badgeClass: 'border-cyan-400/50 text-cyan-200 shadow-[0_0_15px_rgba(103,232,249,0.3)]',
    component: PortfolioV4_2
  },
  {
    key: 'v6.1',
    label: 'V6.1',
    name: 'Volcanic Ivy',
    subtitle: 'Volcanic Black & Toxic Ivy Cyber-Vines',
    accent: '#10b981',
    badgeClass: 'border-emerald-500/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.35)]',
    component: PortfolioV6_1
  },
  {
    key: 'v6.2',
    label: 'V6.2',
    name: 'Fresh Bio-Digital',
    subtitle: 'Lush Spring Mint & Blooming Eco-System',
    accent: '#34d399',
    badgeClass: 'border-emerald-400/50 text-emerald-200 shadow-[0_0_15px_rgba(52,211,153,0.35)]',
    component: PortfolioV6_2
  }
];

export const App: React.FC = () => {
  // 1. Single Version State
  const [activeVersion, setActiveVersion] = useState<VersionKey>(() => {
    const saved = localStorage.getItem('portfolio_active_version');
    const valid = VERSIONS.some((v) => v.key === saved);
    return valid ? (saved as VersionKey) : 'v6.2';
  });

  // 2. Compare Mode State
  const [isCompareMode, setIsCompareMode] = useState<boolean>(() => {
    return localStorage.getItem('portfolio_compare_mode') === 'true';
  });

  // 3. Side-by-Side Versions for Compare Mode
  const [leftVersion, setLeftVersion] = useState<VersionKey>(() => {
    const saved = localStorage.getItem('portfolio_compare_left');
    const valid = VERSIONS.some((v) => v.key === saved);
    return valid ? (saved as VersionKey) : 'v4.1';
  });

  const [rightVersion, setRightVersion] = useState<VersionKey>(() => {
    const saved = localStorage.getItem('portfolio_compare_right');
    const valid = VERSIONS.some((v) => v.key === saved);
    return valid ? (saved as VersionKey) : 'v4.2';
  });

  // 4. Panel Minimized/Expanded State
  const [isMinimized, setIsMinimized] = useState<boolean>(false);

  // Save changes to localStorage
  const handleSelectVersion = (key: VersionKey) => {
    setActiveVersion(key);
    localStorage.setItem('portfolio_active_version', key);
  };

  const handleToggleCompare = () => {
    const next = !isCompareMode;
    setIsCompareMode(next);
    localStorage.setItem('portfolio_compare_mode', String(next));
  };

  const handleSelectLeft = (key: VersionKey) => {
    setLeftVersion(key);
    localStorage.setItem('portfolio_compare_left', key);
  };

  const handleSelectRight = (key: VersionKey) => {
    setRightVersion(key);
    localStorage.setItem('portfolio_compare_right', key);
  };

  const handleSwapVersions = () => {
    const temp = leftVersion;
    setLeftVersion(rightVersion);
    setRightVersion(temp);
    localStorage.setItem('portfolio_compare_left', rightVersion);
    localStorage.setItem('portfolio_compare_right', temp);
  };

  // Sync document title
  useEffect(() => {
    if (isCompareMode) {
      document.title = `Compare // ${leftVersion.toUpperCase()} vs ${rightVersion.toUpperCase()} // Khagesh Portfolio`;
    } else {
      const current = VERSIONS.find((v) => v.key === activeVersion);
      if (current) {
        document.title = `Khagesh // ${current.label} (${current.name})`;
      }
    }
  }, [isCompareMode, activeVersion, leftVersion, rightVersion]);

  const activeMeta = VERSIONS.find((v) => v.key === activeVersion) || VERSIONS[0];
  const leftMeta = VERSIONS.find((v) => v.key === leftVersion) || VERSIONS[5];
  const rightMeta = VERSIONS.find((v) => v.key === rightVersion) || VERSIONS[6];

  const ActiveComponent = activeMeta.component;
  const LeftComponent = leftMeta.component;
  const RightComponent = rightMeta.component;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black text-white select-none">
      {/* =========================================================================
          1. FLOATING DRAGGABLE GLASSMORPHIC CONTROL PALETTE (Framer Motion)
          ========================================================================= */}
      <motion.div
        drag
        dragMomentum={false}
        initial={{ x: 0, y: 0 }}
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[300] pointer-events-auto"
      >
        <div className="w-[320px] sm:w-[360px] rounded-2xl bg-black/85 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-4 text-xs transition-all duration-200">
          {/* Header Bar & Drag Handle */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10 cursor-grab active:cursor-grabbing select-none">
            <div className="flex items-center space-x-2">
              <GripVertical className="w-4 h-4 text-white/50 shrink-0" />
              <div className="flex flex-col">
                <span className="font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase font-semibold">
                  PORTFOLIO OS // VERSION MATRIX
                </span>
                <span className="text-[11px] font-sans font-bold text-white flex items-center space-x-1.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{
                      backgroundColor: isCompareMode ? '#34d399' : activeMeta.accent
                    }}
                  />
                  <span>
                    {isCompareMode
                      ? `SPLIT: ${leftMeta.label} VS ${rightMeta.label}`
                      : `${activeMeta.label} // ${activeMeta.name}`}
                  </span>
                </span>
              </div>
            </div>

            {/* Minimize / Expand Toggle Button */}
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              title={isMinimized ? 'Expand Palette' : 'Minimize Palette'}
              aria-label="Toggle Control Palette Size"
            >
              {isMinimized ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronUp className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Palette Content (collapsible) */}
          <AnimatePresence initial={false}>
            {!isMinimized && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                {/* Compare Mode Toggle Switch */}
                <div className="mt-3 flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center space-x-2 font-mono text-[11px] text-white/90">
                    <Columns className="w-3.5 h-3.5 text-cyan-400" />
                    <span>COMPARE MODE</span>
                  </div>

                  <button
                    onClick={handleToggleCompare}
                    className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      isCompareMode ? 'bg-cyan-500' : 'bg-white/20'
                    }`}
                    role="switch"
                    aria-checked={isCompareMode}
                    aria-label="Toggle Compare Mode"
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                        isCompareMode ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* MODE A: Single Version Selector Grid (When Compare Mode is OFF) */}
                {!isCompareMode ? (
                  <div className="mt-3 space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-mono text-white/60 tracking-wider">
                      <span>SELECT VERSION</span>
                      <span>9 EDITIONS</span>
                    </div>

                    {/* Version Buttons Grid */}
                    <div className="grid grid-cols-3 gap-1.5">
                      {VERSIONS.map((v) => {
                        const isCurrent = activeVersion === v.key;
                        return (
                          <button
                            key={v.key}
                            onClick={() => handleSelectVersion(v.key)}
                            style={{
                              borderColor: isCurrent ? v.accent : undefined,
                              backgroundColor: isCurrent ? `${v.accent}20` : undefined,
                              color: isCurrent ? '#ffffff' : undefined
                            }}
                            className={`px-2 py-1.5 rounded-lg border text-center transition-all duration-150 ${
                              isCurrent
                                ? 'border-current font-bold shadow-[0_0_12px_rgba(255,255,255,0.2)]'
                                : 'border-white/10 bg-white/[0.03] text-white/70 hover:bg-white/[0.08] hover:border-white/20'
                            }`}
                          >
                            <div className="font-mono text-xs">{v.label}</div>
                            <div className="text-[9px] truncate opacity-80">{v.name}</div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Active Version Details Card */}
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-white/50 uppercase">
                          ACTIVE ARCHITECTURE
                        </span>
                        <span
                          className="text-[10px] font-mono px-2 py-0.5 rounded-full border"
                          style={{
                            borderColor: `${activeMeta.accent}60`,
                            color: activeMeta.accent
                          }}
                        >
                          {activeMeta.label}
                        </span>
                      </div>
                      <div className="font-sans font-semibold text-white text-xs">
                        {activeMeta.name}
                      </div>
                      <div className="text-[10px] text-white/60 leading-tight">
                        {activeMeta.subtitle}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* MODE B: Dual Split-Screen Selectors (When Compare Mode is ON) */
                  <div className="mt-3 space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-mono text-white/60 tracking-wider">
                      <span>SPLIT-SCREEN COMPARISON</span>
                      <button
                        onClick={handleSwapVersions}
                        className="inline-flex items-center space-x-1 text-cyan-400 hover:text-cyan-300 font-mono transition-colors"
                        title="Swap Left and Right"
                      >
                        <ArrowLeftRight className="w-3 h-3" />
                        <span>SWAP</span>
                      </button>
                    </div>

                    {/* Selectors for Left and Right Viewports */}
                    <div className="grid grid-cols-2 gap-2">
                      {/* Left Viewport Selection */}
                      <div className="p-2 rounded-xl bg-white/[0.04] border border-white/10 space-y-1.5">
                        <div className="flex items-center space-x-1 text-[10px] font-mono text-cyan-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                          <span>LEFT PANE</span>
                        </div>
                        <select
                          value={leftVersion}
                          onChange={(e) => handleSelectLeft(e.target.value as VersionKey)}
                          className="w-full bg-black/90 border border-white/20 rounded-lg px-2 py-1 text-xs text-white outline-none cursor-pointer font-mono"
                          aria-label="Select Left Version"
                        >
                          {VERSIONS.map((v) => (
                            <option key={v.key} value={v.key} className="bg-black text-white">
                              {v.label} - {v.name}
                            </option>
                          ))}
                        </select>
                        <div className="text-[9px] text-white/50 truncate">
                          {leftMeta.subtitle}
                        </div>
                      </div>

                      {/* Right Viewport Selection */}
                      <div className="p-2 rounded-xl bg-white/[0.04] border border-white/10 space-y-1.5">
                        <div className="flex items-center space-x-1 text-[10px] font-mono text-emerald-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>RIGHT PANE</span>
                        </div>
                        <select
                          value={rightVersion}
                          onChange={(e) => handleSelectRight(e.target.value as VersionKey)}
                          className="w-full bg-black/90 border border-white/20 rounded-lg px-2 py-1 text-xs text-white outline-none cursor-pointer font-mono"
                          aria-label="Select Right Version"
                        >
                          {VERSIONS.map((v) => (
                            <option key={v.key} value={v.key} className="bg-black text-white">
                              {v.label} - {v.name}
                            </option>
                          ))}
                        </select>
                        <div className="text-[9px] text-white/50 truncate">
                          {rightMeta.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="text-[10px] text-white/40 font-mono text-center leading-tight">
                      Scroll and interact with each side independently to compare layouts, 3D
                      interactivity, and typography.
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* =========================================================================
          2. PORTFOLIO VIEWPORT RENDERING (Full-Screen or Split-Screen Compare Mode)
          ========================================================================= */}
      {!isCompareMode ? (
        /* Single Selected Version Full-Screen */
        <div className="w-full h-screen overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeVersion}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="w-full h-full"
            >
              <ActiveComponent />
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        /* Split-Screen Compare Mode (Side-by-Side Viewports) */
        <div className="flex w-full h-screen overflow-hidden divide-x divide-white/20 select-none bg-black">
          {/* Left Viewport Pane */}
          <div
            className="relative w-1/2 h-full overflow-y-auto"
            style={{ transform: 'translate3d(0, 0, 0)' }}
          >
            {/* Viewport Indicator Badge */}
            <div className="fixed top-4 left-4 z-40 pointer-events-none inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-md border border-cyan-500/40 text-xs font-mono shadow-[0_0_20px_rgba(0,242,254,0.25)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-white font-bold">{leftMeta.label}</span>
              <span className="text-white/40">//</span>
              <span className="text-cyan-300">{leftMeta.name}</span>
            </div>

            <LeftComponent />
          </div>

          {/* Right Viewport Pane */}
          <div
            className="relative w-1/2 h-full overflow-y-auto"
            style={{ transform: 'translate3d(0, 0, 0)' }}
          >
            {/* Viewport Indicator Badge */}
            <div className="fixed top-4 left-4 z-40 pointer-events-none inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-md border border-emerald-500/40 text-xs font-mono shadow-[0_0_20px_rgba(16,185,129,0.25)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white font-bold">{rightMeta.label}</span>
              <span className="text-white/40">//</span>
              <span className="text-emerald-300">{rightMeta.name}</span>
            </div>

            <RightComponent />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
