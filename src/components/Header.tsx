import React, { useState } from 'react';
import { Sparkles, BookOpen, Download, RotateCcw, Feather, Layers, Key, Compass, Cpu, Play, Square, RefreshCw, Flame, Trash2, Globe, ShieldCheck, Users, Zap, Atom, Dna } from 'lucide-react';
import { CompleteStoryProject } from '../types';
import { KeyStatusModal } from './KeyStatusModal';
import { CraftGuidelinesModal } from './CraftGuidelinesModal';
import { FullResetModal } from './FullResetModal';

interface HeaderProps {
  project: CompleteStoryProject;
  onOpenPresetModal: () => void;
  onOpenExportModal: () => void;
  onResetProject: () => void;
  onFullReset?: (mode: 'blank' | 'preset') => void;
  isGenerating: boolean;
  isAutoGenerating?: boolean;
  onToggleAutoGeneration?: () => void;
  activeView: 'pipeline' | 'bible' | 'prose' | 'discovery' | 'os' | 'world_model' | 'overseer' | 'reader_community' | 'organism' | 'loom' | 'genome';
  setActiveView: (view: 'pipeline' | 'bible' | 'prose' | 'discovery' | 'os' | 'world_model' | 'overseer' | 'reader_community' | 'organism' | 'loom' | 'genome') => void;
}

export const Header: React.FC<HeaderProps> = ({
  project,
  onOpenPresetModal,
  onOpenExportModal,
  onResetProject,
  onFullReset,
  isGenerating,
  isAutoGenerating = false,
  onToggleAutoGeneration,
  activeView,
  setActiveView
}) => {
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [isCraftModalOpen, setIsCraftModalOpen] = useState(false);
  const [isFullResetModalOpen, setIsFullResetModalOpen] = useState(false);

  return (
    <header className="bg-[#09090B] border-b border-[#27272A] text-slate-400 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand & Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#121214] border border-[#27272A] flex items-center justify-center font-mono text-xs text-white font-bold shadow-sm">
            S01
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-bold text-lg text-white tracking-tight">
                {project.seed.title ? project.seed.title.toUpperCase() : "PAPYRUS"} <span className="text-indigo-500 font-light italic text-base">OS</span>
              </h1>
              <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-950/80 text-indigo-400 border border-indigo-800/60 font-mono font-bold">
                HUMAN MIMIC ENGINE
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500 truncate max-w-xs sm:max-w-md mt-0.5">
              HUMAN MIMIC STORY GENERATION PIPELINE • V1.4.0
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="hidden md:flex items-center space-x-1 bg-[#121214] p-1 rounded-lg border border-[#27272A]">
          <button
            id="nav-tab-pipeline"
            onClick={() => setActiveView('pipeline')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeView === 'pipeline'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="uppercase tracking-wider text-[11px] font-semibold">01. Agent Pipeline</span>
          </button>
          <button
            id="nav-tab-bible"
            onClick={() => setActiveView('bible')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeView === 'bible'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="uppercase tracking-wider text-[11px] font-semibold">02. Story Bible</span>
            {project.completedPhases.length > 0 && (
              <span className="ml-1 px-1.5 py-0.2 text-[10px] font-mono rounded bg-[#18181b] text-indigo-300 border border-[#27272A]">
                {project.completedPhases.length}
              </span>
            )}
          </button>
          <button
            id="nav-tab-prose"
            onClick={() => setActiveView('prose')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeView === 'prose'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]'
            }`}
          >
            <Feather className="w-3.5 h-3.5" />
            <span className="uppercase tracking-wider text-[11px] font-semibold">03. Prose Studio</span>
            {Object.keys(project.proseDrafts).length > 0 && (
              <span className="ml-1 px-1.5 py-0.2 text-[10px] rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 font-mono">
                {Object.keys(project.proseDrafts).length}
              </span>
            )}
          </button>
          <button
            id="nav-tab-discovery"
            onClick={() => setActiveView('discovery')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeView === 'discovery'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-emerald-400" />
            <span className="uppercase tracking-wider text-[11px] font-semibold">04. Discovery & Dual Memory</span>
          </button>
          <button
            id="nav-tab-os"
            onClick={() => setActiveView('os')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeView === 'os'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span className="uppercase tracking-wider text-[11px] font-semibold">05. Simulation OS</span>
          </button>
          <button
            id="nav-tab-world-model"
            onClick={() => setActiveView('world_model')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeView === 'world_model'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-indigo-400" />
            <span className="uppercase tracking-wider text-[11px] font-semibold">06. World Model</span>
          </button>
          <button
            id="nav-tab-overseer"
            onClick={() => setActiveView('overseer')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeView === 'overseer'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span className="uppercase tracking-wider text-[11px] font-semibold">07. Overseer</span>
          </button>
          <button
            id="nav-tab-reader-community"
            onClick={() => setActiveView('reader_community')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeView === 'reader_community'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span className="uppercase tracking-wider text-[11px] font-semibold">08. Reader Community</span>
          </button>
          <button
            id="nav-tab-organism"
            onClick={() => setActiveView('organism')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeView === 'organism'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
            <span className="uppercase tracking-wider text-[11px] font-semibold">09. Living Organism</span>
          </button>
          <button
            id="nav-tab-loom"
            onClick={() => setActiveView('loom')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeView === 'loom'
                ? 'bg-gradient-to-r from-rose-600 to-violet-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]'
            }`}
          >
            <Atom className="w-3.5 h-3.5 text-rose-400 animate-spin" />
            <span className="uppercase tracking-wider text-[11px] font-semibold">10. Autonomic Loom</span>
          </button>
          <button
            id="nav-tab-genome"
            onClick={() => setActiveView('genome')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeView === 'genome'
                ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]'
            }`}
          >
            <Dna className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
            <span className="uppercase tracking-wider text-[11px] font-semibold">11. Chrono-Genome</span>
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          {onToggleAutoGeneration && (
            <button
              id="btn-toggle-auto-generation"
              onClick={onToggleAutoGeneration}
              className={`flex items-center space-x-1.5 px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                isAutoGenerating
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 hover:bg-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)] animate-pulse'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500 shadow-sm'
              }`}
            >
              {isAutoGenerating ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span className="uppercase text-[10px] tracking-wider">Pause Auto Gen</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span className="uppercase text-[10px] tracking-wider">▶ Auto Generate Story</span>
                </>
              )}
            </button>
          )}

          <button
            id="btn-open-craft-rules"
            onClick={() => setIsCraftModalOpen(true)}
            title="View Inculcated Writing Craft Rules (Opening, Romance, Power Calibration)"
            className="flex items-center space-x-1.5 px-2.5 py-1.5 text-xs font-semibold text-indigo-300 bg-indigo-950/40 hover:bg-indigo-900/60 rounded-lg border border-indigo-800/60 transition-colors"
          >
            <Compass className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline uppercase text-[10px] tracking-wider font-mono font-bold">Craft Rules</span>
          </button>

          <button
            id="btn-open-key-pool"
            onClick={() => setIsKeyModalOpen(true)}
            title="View Multi-Agent API Key Pool (50 Keys Active)"
            className="flex items-center space-x-1.5 px-2.5 py-1.5 text-xs font-semibold text-emerald-400 bg-emerald-950/40 hover:bg-emerald-900/60 rounded-lg border border-emerald-800/60 transition-colors"
          >
            <Key className="w-3.5 h-3.5" />
            <span className="hidden sm:inline uppercase text-[10px] tracking-wider font-mono font-bold">50 Keys Pool</span>
          </button>

          <button
            id="btn-open-presets"
            onClick={onOpenPresetModal}
            disabled={isGenerating}
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-slate-300 bg-[#121214] hover:bg-[#18181b] hover:text-white rounded-lg border border-[#27272A] transition-colors disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline uppercase text-[10px] tracking-wider">Presets</span>
          </button>

          <button
            id="btn-export-story"
            onClick={onOpenExportModal}
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-slate-300 bg-[#121214] hover:bg-[#18181b] hover:text-white rounded-lg border border-[#27272A] transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline uppercase text-[10px] tracking-wider">Export</span>
          </button>

          <button
            id="btn-full-reset"
            onClick={() => setIsFullResetModalOpen(true)}
            disabled={isGenerating}
            title="Erase all stored data, chapters, and browser storage"
            className="flex items-center space-x-1 px-2.5 py-1.5 text-xs font-semibold text-rose-300 bg-rose-950/60 hover:bg-rose-900/80 hover:text-white rounded-lg border border-rose-700/60 transition-colors disabled:opacity-50 shadow-sm"
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-400" />
            <span className="hidden sm:inline uppercase text-[10px] font-bold tracking-wider">Full Reset</span>
          </button>
        </div>
      </div>

      {/* Modals */}
      <KeyStatusModal isOpen={isKeyModalOpen} onClose={() => setIsKeyModalOpen(false)} />
      <CraftGuidelinesModal isOpen={isCraftModalOpen} onClose={() => setIsCraftModalOpen(false)} />
      <FullResetModal
        isOpen={isFullResetModalOpen}
        onClose={() => setIsFullResetModalOpen(false)}
        onConfirmReset={(mode) => {
          if (onFullReset) {
            onFullReset(mode);
          } else {
            onResetProject();
          }
        }}
      />

      {/* Mobile view sub-bar */}
      <div className="md:hidden flex items-center justify-around border-t border-[#27272A] py-2 bg-[#09090B] px-2">
        <button
          onClick={() => setActiveView('pipeline')}
          className={`px-3 py-1 rounded text-xs uppercase tracking-wider font-semibold ${
            activeView === 'pipeline' ? 'bg-indigo-600 text-white' : 'text-slate-400'
          }`}
        >
          Pipeline
        </button>
        <button
          onClick={() => setActiveView('bible')}
          className={`px-3 py-1 rounded text-xs uppercase tracking-wider font-semibold ${
            activeView === 'bible' ? 'bg-indigo-600 text-white' : 'text-slate-400'
          }`}
        >
          Bible
        </button>
        <button
          onClick={() => setActiveView('prose')}
          className={`px-3 py-1 rounded text-xs uppercase tracking-wider font-semibold ${
            activeView === 'prose' ? 'bg-indigo-600 text-white' : 'text-slate-400'
          }`}
        >
          Prose
        </button>
        <button
          onClick={() => setActiveView('discovery')}
          className={`px-3 py-1 rounded text-xs uppercase tracking-wider font-semibold ${
            activeView === 'discovery' ? 'bg-emerald-600 text-white' : 'text-slate-400'
          }`}
        >
          Discovery
        </button>
      </div>
    </header>
  );
};

