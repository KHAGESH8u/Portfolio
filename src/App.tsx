import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GripVertical,
  Columns,
  ChevronDown,
  ChevronUp,
  ArrowLeftRight,
  Check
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

export interface VersionMeta {
  key: VersionKey;
  label: string;
  name: string;
  subtitle: string;
  accent: string;
  badgeClass: string;
  component: React.ComponentType;
}

export interface VersionGroup {
  id: string;
  label: string;
  name: string;
  accent: string;
  subversions: VersionMeta[];
}

const VERSION_GROUPS: VersionGroup[] = [
  {
    id: 'v1',
    label: 'V1',
    name: 'Cyber Blue',
    accent: '#00f2fe',
    subversions: [
      {
        key: 'v1',
        label: 'V1',
        name: 'Cyber Blue Architecture',
        subtitle: 'Original High-Tech Cybernetic Interface',
        accent: '#00f2fe',
        badgeClass: 'border-cyan-500/50 text-cyan-300 shadow-[0_0_15px_rgba(0,242,254,0.3)]',
        component: PortfolioV1
      }
    ]
  },
  {
    id: 'v2',
    label: 'V2',
    name: 'Aubergine & Gold',
    accent: '#d4af37',
    subversions: [
      {
        key: 'v2.1',
        label: 'V2.1',
        name: 'Aubergine Classic',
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
      }
    ]
  },
  {
    id: 'v3',
    label: 'V3',
    name: 'Neon Violet',
    accent: '#a855f7',
    subversions: [
      {
        key: 'v3.1',
        label: 'V3.1',
        name: 'Neon Violet Original',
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
      }
    ]
  },
  {
    id: 'v4',
    label: 'V4',
    name: 'Teal & Porcelain',
    accent: '#2dd4bf',
    subversions: [
      {
        key: 'v4.1',
        label: 'V4.1',
        name: 'Teal & Porcelain Original',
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
      }
    ]
  },
  {
    id: 'v6',
    label: 'V6',
    name: 'Bio-Digital',
    accent: '#10b981',
    subversions: [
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
    ]
  }
];

// Flat list for quick lookup
const ALL_VERSIONS: VersionMeta[] = VERSION_GROUPS.flatMap((g) => g.subversions);

export const App: React.FC = () => {
  // 1. Single Version State
  const [activeVersion, setActiveVersion] = useState<VersionKey>(() => {
    const saved = localStorage.getItem('portfolio_active_version');
    const valid = ALL_VERSIONS.some((v) => v.key === saved);
    return valid ? (saved as VersionKey) : 'v6.2';
  });

  // 2. Compare Mode State
  const [isCompareMode, setIsCompareMode] = useState<boolean>(() => {
    return localStorage.getItem('portfolio_compare_mode') === 'true';
  });

  // 3. Side-by-Side Versions for Compare Mode
  const [leftVersion, setLeftVersion] = useState<VersionKey>(() => {
    const saved = localStorage.getItem('portfolio_compare_left');
    const valid = ALL_VERSIONS.some((v) => v.key === saved);
    return valid ? (saved as VersionKey) : 'v4.1';
  });

  const [rightVersion, setRightVersion] = useState<VersionKey>(() => {
    const saved = localStorage.getItem('portfolio_compare_right');
    const valid = ALL_VERSIONS.some((v) => v.key === saved);
    return valid ? (saved as VersionKey) : 'v4.2';
  });

  // 4. Compare Mode Active Target Slot (Which slot to assign next when clicking a subversion)
  const [targetSlot, setTargetSlot] = useState<'left' | 'right'>('left');

  // 5. Accordion Group State (Initially all collapsed, or group containing active version)
  const [openGroupId, setOpenGroupId] = useState<string | null>(null);

  // 6. Panel Minimized/Expanded State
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

  // Subversion selection handler depending on Compare Mode
  const handleSubversionClick = (key: VersionKey) => {
    if (!isCompareMode) {
      handleSelectVersion(key);
    } else {
      if (targetSlot === 'left') {
        handleSelectLeft(key);
        setTargetSlot('right');
      } else {
        handleSelectRight(key);
        setTargetSlot('left');
      }
    }
  };

  const toggleGroup = (groupId: string) => {
    setOpenGroupId((prev) => (prev === groupId ? null : groupId));
  };

  // Sync document title
  useEffect(() => {
    if (isCompareMode) {
      document.title = `Compare // ${leftVersion.toUpperCase()} vs ${rightVersion.toUpperCase()} // Khagesh Portfolio`;
    } else {
      const current = ALL_VERSIONS.find((v) => v.key === activeVersion);
      if (current) {
        document.title = `Khagesh // ${current.label} (${current.name})`;
      }
    }
  }, [isCompareMode, activeVersion, leftVersion, rightVersion]);

  const activeMeta = ALL_VERSIONS.find((v) => v.key === activeVersion) || ALL_VERSIONS[0];
  const leftMeta = ALL_VERSIONS.find((v) => v.key === leftVersion) || ALL_VERSIONS[5];
  const rightMeta = ALL_VERSIONS.find((v) => v.key === rightVersion) || ALL_VERSIONS[6];

  const ActiveComponent = activeMeta.component;
  const LeftComponent = leftMeta.component;
  const RightComponent = rightMeta.component;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black text-white select-none">
      {/* =========================================================================
          1. FLOATING DRAGGABLE GLASSMORPHIC ACCORDION CONTROL PALETTE
          ========================================================================= */}
      <motion.div
        drag
        dragMomentum={false}
        initial={{ x: 0, y: 0 }}
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[300] pointer-events-auto"
      >
        <div className="w-[330px] sm:w-[370px] max-h-[88vh] flex flex-col rounded-2xl bg-black/85 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-4 text-xs transition-all duration-200">
          {/* Header Bar & Drag Handle */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10 cursor-grab active:cursor-grabbing select-none shrink-0">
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

          {/* Palette Content (Collapsible) */}
          <AnimatePresence initial={false}>
            {!isMinimized && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-y-auto pr-1 mt-3 space-y-3 scrollbar-none"
              >
                {/* Compare Mode Toggle Switch */}
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 border border-white/10">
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

                {/* Compare Mode Target Slot Selector (Visible when Compare Mode is ON) */}
                {isCompareMode && (
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono text-white/60">
                      <span>ASSIGNING TARGET</span>
                      <button
                        onClick={handleSwapVersions}
                        className="inline-flex items-center space-x-1 text-cyan-400 hover:text-cyan-300 font-mono transition-colors"
                        title="Swap Left and Right"
                      >
                        <ArrowLeftRight className="w-3 h-3" />
                        <span>SWAP SLOTS</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
                      {/* Left Slot Button */}
                      <button
                        onClick={() => setTargetSlot('left')}
                        className={`p-2 rounded-lg border text-left transition-all ${
                          targetSlot === 'left'
                            ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200 shadow-[0_0_12px_rgba(0,242,254,0.25)]'
                            : 'border-white/10 bg-white/[0.02] text-white/60 hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[9px] uppercase tracking-wider mb-0.5">
                          <span>LEFT SLOT</span>
                          {targetSlot === 'left' && <span className="text-cyan-300 font-bold">ACTIVE</span>}
                        </div>
                        <div className="font-bold text-white truncate">{leftMeta.label}</div>
                        <div className="text-[9px] truncate opacity-80">{leftMeta.name}</div>
                      </button>

                      {/* Right Slot Button */}
                      <button
                        onClick={() => setTargetSlot('right')}
                        className={`p-2 rounded-lg border text-left transition-all ${
                          targetSlot === 'right'
                            ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.25)]'
                            : 'border-white/10 bg-white/[0.02] text-white/60 hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[9px] uppercase tracking-wider mb-0.5">
                          <span>RIGHT SLOT</span>
                          {targetSlot === 'right' && <span className="text-emerald-300 font-bold">ACTIVE</span>}
                        </div>
                        <div className="font-bold text-white truncate">{rightMeta.label}</div>
                        <div className="text-[9px] truncate opacity-80">{rightMeta.name}</div>
                      </button>
                    </div>

                    <div className="text-[9px] text-white/40 font-mono text-center">
                      Click any sub-version below to assign to the active {targetSlot.toUpperCase()} slot.
                    </div>
                  </div>
                )}

                {/* ACCORDION CATEGORY GROUPS (V1, V2, V3, V4, V6) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-mono text-white/60 px-1 tracking-wider uppercase">
                    <span>ARCHITECTURAL CATEGORIES</span>
                    <span>5 SERIES</span>
                  </div>

                  {VERSION_GROUPS.map((group) => {
                    const isOpen = openGroupId === group.id;
                    const hasActive = isCompareMode
                      ? group.subversions.some((s) => s.key === leftVersion || s.key === rightVersion)
                      : group.subversions.some((s) => s.key === activeVersion);

                    return (
                      <div
                        key={group.id}
                        className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden transition-colors"
                      >
                        {/* Accordion Category Header */}
                        <button
                          onClick={() => toggleGroup(group.id)}
                          className="w-full px-3 py-2.5 flex items-center justify-between hover:bg-white/[0.05] transition-colors select-none text-left"
                        >
                          <div className="flex items-center space-x-2.5">
                            {/* Group Badge */}
                            <span
                              className="px-2 py-0.5 rounded font-mono text-[10px] font-bold border"
                              style={{
                                borderColor: `${group.accent}60`,
                                color: group.accent,
                                backgroundColor: `${group.accent}15`
                              }}
                            >
                              {group.label}
                            </span>

                            {/* Group Name */}
                            <span className="font-sans font-semibold text-xs text-white">
                              {group.name}
                            </span>

                            {/* Has Active Subversion Dot */}
                            {hasActive && (
                              <span
                                className="w-1.5 h-1.5 rounded-full animate-pulse"
                                style={{ backgroundColor: group.accent }}
                              />
                            )}
                          </div>

                          <div className="flex items-center space-x-2 text-white/50">
                            <span className="text-[9px] font-mono">
                              {group.subversions.length} {group.subversions.length === 1 ? 'Edition' : 'Editions'}
                            </span>
                            <motion.div
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="w-3.5 h-3.5 text-white/60" />
                            </motion.div>
                          </div>
                        </button>

                        {/* Accordion Body (Sub-versions) */}
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: 'easeInOut' }}
                              className="overflow-hidden border-t border-white/5 bg-black/40 px-2.5 py-2 space-y-1.5"
                            >
                              {group.subversions.map((sub) => {
                                const isCurrentActive = !isCompareMode && activeVersion === sub.key;
                                const isLeft = isCompareMode && leftVersion === sub.key;
                                const isRight = isCompareMode && rightVersion === sub.key;

                                return (
                                  <div
                                    key={sub.key}
                                    onClick={() => handleSubversionClick(sub.key)}
                                    className={`p-2 rounded-lg border transition-all cursor-pointer select-none ${
                                      isCurrentActive
                                        ? 'border-current bg-white/[0.08] shadow-[0_0_12px_rgba(255,255,255,0.2)]'
                                        : isLeft || isRight
                                        ? 'border-current bg-white/[0.06]'
                                        : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/20'
                                    }`}
                                    style={{
                                      borderColor:
                                        isCurrentActive || isLeft || isRight
                                          ? sub.accent
                                          : undefined,
                                      color:
                                        isCurrentActive || isLeft || isRight
                                          ? sub.accent
                                          : '#ffffff'
                                    }}
                                  >
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center space-x-1.5">
                                        <span className="font-mono text-xs font-bold">
                                          {sub.label}
                                        </span>
                                        <span className="text-white/40">//</span>
                                        <span className="font-sans font-semibold text-xs text-white">
                                          {sub.name}
                                        </span>
                                      </div>

                                      {/* Selection Status Badge */}
                                      <div className="flex items-center space-x-1">
                                        {!isCompareMode && isCurrentActive && (
                                          <span className="inline-flex items-center space-x-1 text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-white">
                                            <Check className="w-2.5 h-2.5 text-emerald-400" />
                                            <span>ACTIVE</span>
                                          </span>
                                        )}

                                        {isCompareMode && (
                                          <div className="flex items-center space-x-1">
                                            {/* Set to Left Slot button */}
                                            <button
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                handleSelectLeft(sub.key);
                                              }}
                                              className={`px-1.5 py-0.5 rounded text-[8px] font-mono border transition-colors ${
                                                isLeft
                                                  ? 'border-cyan-400 bg-cyan-400 text-black font-bold'
                                                  : 'border-white/20 text-white/60 hover:text-cyan-300 hover:border-cyan-400/50'
                                              }`}
                                              title="Assign to Left Viewport"
                                            >
                                              L
                                            </button>

                                            {/* Set to Right Slot button */}
                                            <button
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                handleSelectRight(sub.key);
                                              }}
                                              className={`px-1.5 py-0.5 rounded text-[8px] font-mono border transition-colors ${
                                                isRight
                                                  ? 'border-emerald-400 bg-emerald-400 text-black font-bold'
                                                  : 'border-white/20 text-white/60 hover:text-emerald-300 hover:border-emerald-400/50'
                                              }`}
                                              title="Assign to Right Viewport"
                                            >
                                              R
                                            </button>
                                          </div>
                                        )}
                                      </div>
                                    </div>

                                    {/* Subtitle */}
                                    <div className="text-[10px] text-white/60 font-sans mt-0.5">
                                      {sub.subtitle}
                                    </div>
                                  </div>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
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
        /* Split-Screen Compare Mode with CSS Scale Wrapper Fix */
        <div className="flex w-full h-screen overflow-hidden divide-x divide-white/20 select-none bg-black">
          {/* Left Viewport Pane */}
          <div className="w-1/2 h-screen overflow-hidden relative">
            {/* Viewport Indicator Badge */}
            <div className="absolute top-4 left-4 z-40 pointer-events-none inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-md border border-cyan-500/40 text-xs font-mono shadow-[0_0_20px_rgba(0,242,254,0.25)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-white font-bold">{leftMeta.label}</span>
              <span className="text-white/40">//</span>
              <span className="text-cyan-300">{leftMeta.name}</span>
            </div>

            {/* Scale Wrapper: renders at full desktop width & height then scales down 50% */}
            <div className="w-[200%] h-[200%] origin-top-left scale-50">
              <LeftComponent />
            </div>
          </div>

          {/* Right Viewport Pane */}
          <div className="w-1/2 h-screen overflow-hidden relative">
            {/* Viewport Indicator Badge */}
            <div className="absolute top-4 right-4 z-40 pointer-events-none inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-md border border-emerald-500/40 text-xs font-mono shadow-[0_0_20px_rgba(16,185,129,0.25)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white font-bold">{rightMeta.label}</span>
              <span className="text-white/40">//</span>
              <span className="text-emerald-300">{rightMeta.name}</span>
            </div>

            {/* Scale Wrapper: renders at full desktop width & height then scales down 50% */}
            <div className="w-[200%] h-[200%] origin-top-left scale-50">
              <RightComponent />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
