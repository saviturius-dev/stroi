import React from 'react';
import { AlertTriangle, Trash2, RefreshCw, X, ShieldAlert, Check } from 'lucide-react';

interface FullResetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmReset: (mode: 'blank' | 'preset') => void;
}

export const FullResetModal: React.FC<FullResetModalProps> = ({
  isOpen,
  onClose,
  onConfirmReset
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-[#121214] border border-rose-900/60 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative space-y-5 overflow-hidden">
        {/* Top Glow & Decorative Banner */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-rose-600/20 rounded-full blur-2xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#27272A] pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-rose-950/80 border border-rose-800/80 flex items-center justify-center shrink-0 shadow-inner">
              <Trash2 className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-bold text-white tracking-tight">Full Reset & Data Erase</h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 font-bold uppercase tracking-wider">
                  Irreversible
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Permanently purge all stored story data and browser storage caches.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-[#18181B] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Danger Warning Box */}
        <div className="bg-rose-950/30 border border-rose-900/50 p-4 rounded-xl space-y-2">
          <div className="flex items-center space-x-2 text-rose-300 font-bold text-xs uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>The following stored data will be completely erased:</span>
          </div>
          <ul className="text-xs text-slate-300 space-y-1.5 pl-5 list-disc font-sans">
            <li>All generated chapter prose, revisions, & word counts</li>
            <li>All Story Bible specifications (Characters, World, Conflict, Plot, Theme)</li>
            <li>All Beat Traces & Narrative Realizer mental states</li>
            <li>Simulation OS state vector & long-term cognitive memories</li>
            <li>Local browser caches (<code className="font-mono text-rose-300 text-[11px]">localStorage</code> & <code className="font-mono text-rose-300 text-[11px]">sessionStorage</code>)</li>
          </ul>
        </div>

        {/* Action Options */}
        <div className="space-y-3">
          <button
            id="btn-confirm-full-reset-blank"
            onClick={() => {
              onConfirmReset('blank');
              onClose();
            }}
            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-rose-900/40 hover:bg-rose-900/70 border border-rose-700/60 text-white transition-all group shadow-md"
          >
            <div className="flex items-center space-x-3 text-left">
              <Trash2 className="w-5 h-5 text-rose-400 group-hover:scale-110 transition-transform" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-rose-200">
                  Erase All Data (Blank Canvas)
                </div>
                <div className="text-[11px] text-slate-300">
                  Completely clear all data and start with an empty premise input.
                </div>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-rose-300 bg-rose-950 px-2 py-1 rounded border border-rose-800">
              Blank
            </span>
          </button>

          <button
            id="btn-confirm-full-reset-preset"
            onClick={() => {
              onConfirmReset('preset');
              onClose();
            }}
            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-[#18181B] hover:bg-[#202025] border border-[#27272A] text-slate-200 transition-all group"
          >
            <div className="flex items-center space-x-3 text-left">
              <RefreshCw className="w-5 h-5 text-amber-400 group-hover:rotate-180 transition-transform duration-500" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-100">
                  Reset to Default Preset
                </div>
                <div className="text-[11px] text-slate-400">
                  Erase stored data and reload the default preset.
                </div>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-slate-400 bg-[#09090B] px-2 py-1 rounded border border-[#27272A]">
              Preset
            </span>
          </button>
        </div>

        {/* Footer buttons */}
        <div className="pt-2 border-t border-[#27272A] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#18181B] hover:bg-[#27272A] text-slate-300 rounded-xl text-xs font-semibold transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
