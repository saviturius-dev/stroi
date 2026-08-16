import React, { useEffect, useState } from 'react';
import { Key, ShieldCheck, Cpu, RefreshCw, CheckCircle2, AlertCircle, X, Zap } from 'lucide-react';

interface KeyStatus {
  keyIndex: number;
  maskedKey: string;
  provider: 'groq' | 'cerebras' | 'mistral';
  successCount: number;
  errorCount: number;
  requestsInLastMinute: number;
  maxRequestsPerMinute: number;
  lastUsed?: string;
  cooldownUntil?: number;
  disabled?: boolean;
}

interface KeyPoolStats {
  groqKeysCount: number;
  cerebrasKeysCount: number;
  mistralKeysCount: number;
  totalRequests: number;
  groqRequests: number;
  cerebrasRequests: number;
  mistralRequests: number;
  activeGroqIndex: number;
  activeMistralIndex: number;
  groqKeys: KeyStatus[];
  cerebrasKeys: KeyStatus[];
  mistralKeys: KeyStatus[];
}

interface KeyStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyStatusModal: React.FC<KeyStatusModalProps> = ({ isOpen, onClose }) => {
  const [stats, setStats] = useState<KeyPoolStats | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'cerebras' | 'mistral' | 'groq'>('cerebras');

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/agent/keys-status');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Failed to fetch key stats', err);
    } finally {
      setLoading(false);
    }
  };

  const handleResetKeys = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/agent/reset-keys', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        if (data.stats) setStats(data.stats);
      }
    } catch (err) {
      console.error('Failed to reset key pools', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchStats();
      const interval = setInterval(fetchStats, 5000);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const totalActiveKeys = (stats?.groqKeysCount || 10) + (stats?.cerebrasKeysCount || 1) + (stats?.mistralKeysCount || 16);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#09090B] border border-[#27272A] rounded-xl max-w-2xl w-full shadow-2xl overflow-hidden text-slate-200">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#27272A] flex items-center justify-between bg-[#121214]">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-lg bg-emerald-950/60 border border-emerald-800/50 text-emerald-400">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight flex items-center space-x-2">
                <span>Multi-Agent Key Pool</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase font-semibold">
                  {totalActiveKeys} Keys Active
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Cerebras + 16 Mistral keys + 10 Groq keys multi-provider failover
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-[#18181b] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Top Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <div className="bg-[#121214] border border-[#27272A] rounded-lg p-3">
              <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider flex items-center justify-between">
                <span>Cerebras</span>
                <Zap className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <div className="text-lg font-bold text-white mt-1">
                {stats?.cerebrasKeysCount ?? 1} <span className="text-[10px] font-normal text-amber-400">Key</span>
              </div>
              <p className="text-[9px] text-slate-500 mt-0.5">Primary Llama-3.3</p>
            </div>

            <div className="bg-[#121214] border border-[#27272A] rounded-lg p-3">
              <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider flex items-center justify-between">
                <span>Mistral Pool</span>
                <Cpu className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <div className="text-lg font-bold text-white mt-1">
                {stats?.mistralKeysCount ?? 16} <span className="text-[10px] font-normal text-purple-400">Keys</span>
              </div>
              <p className="text-[9px] text-slate-500 mt-0.5">Active #{stats?.activeMistralIndex ?? 1}</p>
            </div>

            <div className="bg-[#121214] border border-[#27272A] rounded-lg p-3">
              <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider flex items-center justify-between">
                <span>Groq Pool</span>
                <Cpu className="w-3.5 h-3.5 text-indigo-400" />
              </div>
              <div className="text-lg font-bold text-white mt-1">
                {stats?.groqKeysCount ?? 10} <span className="text-[10px] font-normal text-indigo-400">Keys</span>
              </div>
              <p className="text-[9px] text-slate-500 mt-0.5">Active #{stats?.activeGroqIndex ?? 1}</p>
            </div>

            <div className="bg-[#121214] border border-[#27272A] rounded-lg p-3">
              <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider flex items-center justify-between">
                <span>Total Calls</span>
                <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${loading ? 'animate-spin' : ''}`} />
              </div>
              <div className="text-lg font-bold text-white mt-1">
                {stats?.totalRequests ?? 0}
              </div>
              <p className="text-[9px] text-slate-500 mt-0.5">Across 3 Providers</p>
            </div>
          </div>

          {/* Provider Tabs */}
          <div className="flex items-center space-x-2 border-b border-[#27272A] pb-2">
            <button
              onClick={() => setActiveTab('cerebras')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1.5 ${
                activeTab === 'cerebras'
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-[#121214]'
              }`}
            >
              <span>Cerebras ({stats?.cerebrasKeysCount ?? 1})</span>
            </button>
            <button
              onClick={() => setActiveTab('mistral')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1.5 ${
                activeTab === 'mistral'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-[#121214]'
              }`}
            >
              <span>Mistral Pool ({stats?.mistralKeysCount ?? 16})</span>
            </button>
            <button
              onClick={() => setActiveTab('groq')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1.5 ${
                activeTab === 'groq'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-[#121214]'
              }`}
            >
              <span>Groq Pool ({stats?.groqKeysCount ?? 10})</span>
            </button>
          </div>

          {/* Key List Grid */}
          <div className="space-y-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(activeTab === 'cerebras' ? stats?.cerebrasKeys : activeTab === 'mistral' ? stats?.mistralKeys : stats?.groqKeys)?.map((k) => {
                const isOnCooldown = k.cooldownUntil && k.cooldownUntil > Date.now();
                return (
                  <div
                    key={k.keyIndex}
                    className={`p-2.5 rounded-lg border text-xs flex items-center justify-between ${
                      k.disabled
                        ? 'bg-rose-950/30 border-rose-900/60 text-rose-300'
                        : isOnCooldown
                        ? 'bg-amber-950/20 border-amber-900/40 text-amber-300'
                        : k.successCount > 0
                        ? 'bg-emerald-950/20 border-emerald-900/40 text-emerald-300'
                        : 'bg-[#121214] border-[#27272A] text-slate-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-[10px] text-slate-500 font-bold">
                        #{k.keyIndex.toString().padStart(2, '0')}
                      </span>
                      <span className="font-mono text-xs">{k.maskedKey}</span>
                    </div>

                    <div className="flex items-center space-x-2 font-mono text-[10px]">
                      {k.disabled ? (
                        <span className="flex items-center space-x-1 text-rose-400 bg-rose-950 px-1.5 py-0.5 rounded border border-rose-800">
                          <AlertCircle className="w-3 h-3 text-rose-400" />
                          <span>Disabled (2 Fails)</span>
                        </span>
                      ) : isOnCooldown ? (
                        <span className="flex items-center space-x-1 text-amber-400 bg-amber-950 px-1.5 py-0.5 rounded border border-amber-800/50">
                          <AlertCircle className="w-3 h-3" />
                          <span>Cooldown</span>
                        </span>
                      ) : (
                        <span className="flex items-center space-x-1 text-emerald-400">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Ready</span>
                        </span>
                      )}
                      {k.successCount > 0 && (
                        <span className="text-slate-400">({k.successCount} ok)</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-[#121214] border-t border-[#27272A] flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Automatic failover active (keys disabled after 2 fails till total reset)</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleResetKeys}
              className="px-3 py-1 bg-rose-950/60 hover:bg-rose-900/80 border border-rose-800/80 text-rose-200 rounded text-xs font-semibold flex items-center space-x-1 transition-colors"
              title="Reset all API key error counters and re-enable disabled keys"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset Key Pools</span>
            </button>
            <button
              onClick={fetchStats}
              className="px-3 py-1 bg-[#18181b] hover:bg-[#27272a] text-white rounded text-xs font-semibold flex items-center space-x-1 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Refresh Status</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
