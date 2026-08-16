import React from 'react';
import { Trophy, Sparkles, CheckCircle2, ShieldCheck, Flame, Zap, ArrowRight, Trash2 } from 'lucide-react';
import { ResetPurgeAudit } from '../utils/factoryResetAuditor';

interface ResetRewardModalProps {
  isOpen: boolean;
  audit: ResetPurgeAudit | null;
  onClose: () => void;
}

export const ResetRewardModal: React.FC<ResetRewardModalProps> = ({
  isOpen,
  audit,
  onClose
}) => {
  if (!isOpen || !audit) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="bg-[#121215] border border-amber-500/40 rounded-2xl max-w-xl w-full p-6 shadow-2xl relative space-y-6 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Background Radial Glow */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="text-center space-y-2 relative border-b border-[#27272A] pb-4">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-950/80 border border-amber-500/50 text-amber-400 mb-1 shadow-lg shadow-amber-950/50 animate-bounce">
            <Trophy className="w-8 h-8" />
          </div>
          <div className="flex items-center justify-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              100% Factory Reset Complete
            </span>
          </div>
          <h2 className="text-xl font-black text-white tracking-tight uppercase font-mono">
            Clean Slate Purification Bounty
          </h2>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            All stored data, chapter names, plot beats, world settings, and browser caches have been detected, audited, and purged at once!
          </p>
        </div>

        {/* Big Score Header Box */}
        <div className="bg-gradient-to-br from-amber-950/40 via-[#18181B] to-indigo-950/40 border border-amber-500/30 rounded-xl p-4 text-center space-y-2 relative overflow-hidden">
          <div className="text-[10px] uppercase font-mono font-bold tracking-widest text-amber-300 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Purification Reward Points Earned</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-4xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-100 to-indigo-300">
            +{audit.totalPurgeScore.toLocaleString()} <span className="text-lg text-amber-400">PTS</span>
          </div>
          <div className="inline-block px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs font-bold uppercase font-mono">
            Rank: {audit.rewardRank}
          </div>
        </div>

        {/* Itemized Deletion Bounty Breakdown */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar">
          <h3 className="text-xs font-bold uppercase font-mono text-slate-300 tracking-wider flex items-center justify-between border-b border-[#27272A] pb-1.5">
            <span>Itemized Purge Audit</span>
            <span className="text-[10px] text-amber-400 font-normal">Every Item Deleted = Reward Granted</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {audit.bountyItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#18181B] border border-[#27272A] p-2.5 rounded-xl flex items-start justify-between space-x-2 text-xs"
              >
                <div className="space-y-0.5">
                  <div className="font-bold text-slate-200 flex items-center space-x-1.5">
                    <Trash2 className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span className="truncate">{item.category}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-tight">
                    {item.description}
                  </p>
                </div>
                <span className="font-mono font-bold text-amber-300 text-[11px] bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/60 shrink-0">
                  +{item.points}
                </span>
              </div>
            ))}
          </div>

          {/* Special Unlocked Badges */}
          <div className="pt-2 space-y-2">
            <h4 className="text-[11px] font-bold uppercase font-mono text-slate-400 tracking-wider">
              Unlocked Clean Slate Perks
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {audit.rewardBadges.map((badge, idx) => (
                <div
                  key={idx}
                  className="bg-emerald-950/30 border border-emerald-800/50 text-emerald-300 px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold flex items-center space-x-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="pt-2 border-t border-[#27272A] flex items-center justify-between">
          <div className="text-[11px] font-mono text-slate-400">
            Fresh Canvas Ready • Zero Legacy Artifacts
          </div>
          <button
            id="btn-close-reset-reward-modal"
            onClick={onClose}
            className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-400 hover:to-indigo-500 text-white font-mono text-xs font-bold rounded-xl shadow-lg transition-all flex items-center space-x-2"
          >
            <span>Start Clean Story</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
