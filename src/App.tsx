import React, { useState, useEffect, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GripVertical,
  ChevronDown,
  ChevronUp,
  Check
} from 'lucide-react';

import { PortfolioV1 } from './components/PortfolioV1';
import { PortfolioV2_1 } from './components/PortfolioV2_1';
import { PortfolioV2_2 } from './components/PortfolioV2_2';
import { PortfolioV3_1 } from './components/PortfolioV3_1';
import { PortfolioV3_2 } from './components/PortfolioV3_2';
import { PortfolioV4_1 } from './components/PortfolioV4_1';
import { PortfolioV4_2 } from './components/PortfolioV4_2';
import { PortfolioV5_1 } from './components/PortfolioV5_1';
import { PortfolioV5_2 } from './components/PortfolioV5_2';

export type VersionKey =
  | 'v1'
  | 'v2.1'
  | 'v2.2'
  | 'v3.1'
  | 'v3.2'
  | 'v4.1'
  | 'v4.2'
  | 'v5.1'
  | 'v5.2';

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
    id: 'v5',
    label: 'V5',
    name: 'Bio-Digital',
    accent: '#10b981',
    subversions: [
      {
        key: 'v5.1',
        label: 'V5.1',
        name: 'Volcanic Ivy',
        subtitle: 'Volcanic Black & Toxic Ivy Cyber-Vines',
        accent: '#10b981',
        badgeClass: 'border-emerald-500/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]',
        component: PortfolioV5_1
      },
      {
        key: 'v5.2',
        label: 'V5.2',
        name: 'Fresh Bio-Digital',
        subtitle: 'Lush Spring Mint & Blooming Eco-System',
        accent: '#34d399',
        badgeClass: 'border-emerald-400/50 text-emerald-200 shadow-[0_0_15px_rgba(52,211,153,0.35)]',
        component: PortfolioV5_2
      }
    ]
  }
];

// Flat list for quick lookup
const ALL_VERSIONS: VersionMeta[] = VERSION_GROUPS.flatMap((g) => g.subversions);

export const App: React.FC = () => {
  // 1. Single Active Version State
  const [activeVersion, setActiveVersion] = useState<VersionKey>(() => {
    const saved = localStorage.getItem('portfolio_active_version');
    const valid = ALL_VERSIONS.some((v) => v.key === saved);
    return valid ? (saved as VersionKey) : 'v5.2';
  });

  // 2. Accordion Group State (Collapsed or expanded category group)
  const [openGroupId, setOpenGroupId] = useState<string | null>(() => {
    // Open the group containing the active version by default
    const saved = localStorage.getItem('portfolio_active_version') || 'v5.2';
    const group = VERSION_GROUPS.find((g) => g.subversions.some((s) => s.key === saved));
    return group ? group.id : 'v5';
  });

  // 3. Panel Minimized/Expanded State
  const [isMinimized, setIsMinimized] = useState<boolean>(false);

  // Set active version and persist to localStorage
  const handleSelectVersion = (key: VersionKey) => {
    setActiveVersion(key);
    localStorage.setItem('portfolio_active_version', key);
  };

  const toggleGroup = (groupId: string) => {
    setOpenGroupId((prev) => (prev === groupId ? null : groupId));
  };

  // Force top of page synchronously before paint on reload and mount
  useLayoutEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      window.scrollTo(0, 0);
    }
  }, []);

  // Sync document title
  useEffect(() => {
    const current = ALL_VERSIONS.find((v) => v.key === activeVersion);
    if (current) {
      document.title = `Khagesh // ${current.label} (${current.name})`;
    }
  }, [activeVersion]);

  const activeMeta = ALL_VERSIONS.find((v) => v.key === activeVersion) || ALL_VERSIONS[0];
  const ActiveComponent = activeMeta.component;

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
        <div className="w-[320px] sm:w-[350px] max-h-[88vh] flex flex-col rounded-2xl bg-black/85 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-4 text-xs transition-all duration-200">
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
                    style={{ backgroundColor: activeMeta.accent }}
                  />
                  <span>
                    {activeMeta.label} // {activeMeta.name}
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

          {/* Palette Content (Accordion Group Menu) */}
          <AnimatePresence initial={false}>
            {!isMinimized && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-y-auto pr-1 mt-3 space-y-2 scrollbar-none"
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-white/60 px-1 tracking-wider uppercase mb-1">
                  <span>ARCHITECTURAL CATEGORIES</span>
                  <span>5 SERIES</span>
                </div>

                {VERSION_GROUPS.map((group) => {
                  const isOpen = openGroupId === group.id;
                  const hasActive = group.subversions.some((s) => s.key === activeVersion);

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

                          {/* Active Dot indicator */}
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
                              const isCurrentActive = activeVersion === sub.key;

                              return (
                                <div
                                  key={sub.key}
                                  onClick={() => handleSelectVersion(sub.key)}
                                  className={`p-2 rounded-lg border transition-all cursor-pointer select-none ${
                                    isCurrentActive
                                      ? 'border-current bg-white/[0.08] shadow-[0_0_12px_rgba(255,255,255,0.2)]'
                                      : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/20'
                                  }`}
                                  style={{
                                    borderColor: isCurrentActive ? sub.accent : undefined,
                                    color: isCurrentActive ? sub.accent : '#ffffff'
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
                                    {isCurrentActive && (
                                      <span className="inline-flex items-center space-x-1 text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-white">
                                        <Check className="w-2.5 h-2.5 text-emerald-400" />
                                        <span>ACTIVE</span>
                                      </span>
                                    )}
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
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* =========================================================================
          2. PORTFOLIO VIEWPORT RENDERING (Clean 1:1 Full-Screen Single-View)
          ========================================================================= */}
      <div className="w-screen h-screen overflow-hidden bg-black text-white">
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
    </div>
  );
};

export default App;
