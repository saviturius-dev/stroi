import React, { useState, useEffect } from 'react';
import {
  Zap,
  Activity,
  Compass,
  Flame,
  GitPullRequest,
  Heart,
  Shield,
  Sparkles,
  RefreshCw,
  Sliders,
  ChevronRight,
  TrendingUp,
  Radio,
  Eye,
  Layers,
  Atom,
  Feather,
  Cpu,
  Share2,
  Minimize2,
  Maximize2
} from 'lucide-react';
import type {
  CompleteStoryProject,
  HyperGraphLoomState,
  HyperGraphNode,
  HyperGraphEdge,
  LoomCollisionEvent
} from '../types';

interface TopologicalResonanceLoomProps {
  project: CompleteStoryProject;
  onUpdateProject: (project: CompleteStoryProject) => void;
  isGenerating: boolean;
  setIsGenerating: (val: boolean) => void;
}

export const TopologicalResonanceLoom: React.FC<TopologicalResonanceLoomProps> = ({
  project,
  onUpdateProject,
  isGenerating,
  setIsGenerating
}) => {
  const [loom, setLoom] = useState<HyperGraphLoomState | null>(project.hyperGraphLoom || null);
  const [selectedNodeA, setSelectedNodeA] = useState<string>('node_mortal_limit');
  const [selectedNodeB, setSelectedNodeB] = useState<string>('node_devotion_anchor');
  const [customCatalyst, setCustomCatalyst] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'topology' | 'prose_stream' | 'triad_chamber' | 'retro_causality'>('topology');
  const [futureSeed, setFutureSeed] = useState<string>('');

  const syncLoomState = async () => {
    try {
      const res = await fetch('/api/agent/loom/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project })
      });
      if (res.ok) {
        const data = await res.json();
        setLoom(data.loom);
        if (data.project) onUpdateProject(data.project);
      }
    } catch (err) {
      console.warn('Error syncing loom state:', err);
    }
  };

  useEffect(() => {
    if (!project.hyperGraphLoom) {
      syncLoomState();
    } else {
      setLoom(project.hyperGraphLoom);
    }
  }, [project]);

  const handleIgniteCollision = async () => {
    if (!selectedNodeA || !selectedNodeB) {
      alert('Please select two nodes to collide in the Loom.');
      return;
    }
    setIsGenerating(true);
    setStatusMessage('Igniting Dialectical Triad Collision (Architect ⚔️ Anarchist ⚔️ Oracle)...');
    try {
      const res = await fetch('/api/agent/loom/ignite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project,
          nodeAId: selectedNodeA,
          nodeBId: selectedNodeB,
          customCatalyst
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Collision failed');

      onUpdateProject(data.project);
      setLoom(data.project.hyperGraphLoom);
      setStatusMessage(`Collision Synthesized: New node "${data.newNode.label}" crystallized into narrative mesh!`);
    } catch (err: any) {
      alert(`Error during Loom collision: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setStatusMessage(''), 7000);
    }
  };

  const handleCellularStep = async () => {
    setIsGenerating(true);
    setStatusMessage('Executing Cellular Automaton Step: recalculating thermodynamic flux & spin...');
    try {
      const res = await fetch('/api/agent/loom/step', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Cellular step failed');

      onUpdateProject(data.project);
      setLoom(data.project.hyperGraphLoom);
      setStatusMessage(`Automaton Stepped: Entropy Flux at ${data.fluxMetrics.entropyOscillation}%, Density: ${data.fluxMetrics.entanglementDensity}%`);
    } catch (err: any) {
      alert(`Error stepping automaton: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setStatusMessage(''), 5000);
    }
  };

  const handleInjectRetroSingularity = async () => {
    setIsGenerating(true);
    setStatusMessage('Injecting Retro-Causal Climax Horizon: casting backward shadows onto present scenes...');
    try {
      const res = await fetch('/api/agent/loom/retro-inject', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project, futureSeed })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Retro-causal injection failed');

      onUpdateProject(data.project);
      setLoom(data.project.hyperGraphLoom);
      setStatusMessage(`Retro-Causal Horizon "${data.singularityNode.label}" anchored with ${data.retroEdges.length} backward entanglement links!`);
      setFutureSeed('');
    } catch (err: any) {
      alert(`Error injecting retro horizon: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setStatusMessage(''), 7000);
    }
  };

  if (!loom) {
    return (
      <div className="bg-[#121214] border border-[#27272A] rounded-2xl p-12 text-center space-y-4">
        <Atom className="w-8 h-8 text-violet-400 animate-spin mx-auto" />
        <p className="text-sm font-medium text-slate-300">Awakening Autonomic Hyper-Graph Story Loom...</p>
      </div>
    );
  }

  const nodeList = Object.values(loom.nodes || {});

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'DEVOTION_ANCHOR': return 'text-rose-400 border-rose-500/40 bg-rose-950/40';
      case 'MORTAL_LIMIT': return 'text-sky-400 border-sky-500/40 bg-sky-950/40';
      case 'TENSION_SINGULARITY': return 'text-amber-400 border-amber-500/40 bg-amber-950/40';
      case 'SECRECY_NUCLEUS': return 'text-violet-400 border-violet-500/40 bg-violet-950/40';
      default: return 'text-emerald-400 border-emerald-500/40 bg-emerald-950/40';
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-violet-950/50 via-[#121214] to-rose-950/40 border border-violet-500/30 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-violet-500/20 text-violet-300 border border-violet-500/30 font-mono flex items-center gap-1.5">
                <Atom className="w-3.5 h-3.5 animate-spin text-violet-400" />
                Autonomic Story Loom
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Nodes: <strong className="text-white">{nodeList.length}</strong> | Edges: <strong className="text-white">{loom.edges.length}</strong>
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Topological Resonance Hyper-Graph & Adversarial Triad Loom
            </h2>
            <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">
              Stories are entangled particle fields. Characters and secrets have mass, charge, and spin. When two narrative nodes collide under the adversarial tension of the Architect, Anarchist, and Oracle, fresh prose crystallizes naturally without linear outlines.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center space-x-4 bg-[#18181b]/80 border border-[#27272A] rounded-xl p-3 shrink-0">
            <div className="text-center px-3 border-r border-[#27272A]">
              <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Entropy Flux</div>
              <div className="text-base font-bold text-amber-400 font-mono">{loom.entropyFlux}%</div>
            </div>
            <div className="text-center px-3 border-r border-[#27272A]">
              <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Oracle Bias</div>
              <div className="text-base font-bold text-rose-400 font-mono">{loom.triad.oracleSynthesis}%</div>
            </div>
            <div className="text-center px-3">
              <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Collisions</div>
              <div className="text-base font-bold text-emerald-400 font-mono">{loom.collisionHistory.length}</div>
            </div>
          </div>
        </div>

        {/* Status Toast */}
        {statusMessage && (
          <div className="mt-4 p-3 bg-violet-950/70 border border-violet-500/40 rounded-xl text-xs font-semibold text-violet-200 flex items-center space-x-2 animate-fadeIn">
            <Sparkles className="w-4 h-4 text-violet-400 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}
      </div>

      {/* Triad Collider Quick Bar */}
      <div className="bg-[#121214] border border-[#27272A] rounded-2xl p-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 grow">
            <div className="flex items-center space-x-2 bg-[#18181b] border border-[#27272A] rounded-xl px-3 py-2">
              <span className="text-[11px] font-mono text-slate-500 uppercase font-bold">Node A:</span>
              <select
                value={selectedNodeA}
                onChange={(e) => setSelectedNodeA(e.target.value)}
                className="bg-transparent text-xs text-white font-medium focus:outline-none cursor-pointer"
              >
                {nodeList.map((n) => (
                  <option key={n.id} value={n.id} className="bg-[#18181b] text-white">
                    [{n.type}] {n.label}
                  </option>
                ))}
              </select>
            </div>

            <span className="text-violet-400 font-bold text-sm px-1">⚔️</span>

            <div className="flex items-center space-x-2 bg-[#18181b] border border-[#27272A] rounded-xl px-3 py-2">
              <span className="text-[11px] font-mono text-slate-500 uppercase font-bold">Node B:</span>
              <select
                value={selectedNodeB}
                onChange={(e) => setSelectedNodeB(e.target.value)}
                className="bg-transparent text-xs text-white font-medium focus:outline-none cursor-pointer"
              >
                {nodeList.map((n) => (
                  <option key={n.id} value={n.id} className="bg-[#18181b] text-white">
                    [{n.type}] {n.label}
                  </option>
                ))}
              </select>
            </div>

            <input
              type="text"
              placeholder="Optional catalyst (e.g. poison flare under midnight rain)..."
              value={customCatalyst}
              onChange={(e) => setCustomCatalyst(e.target.value)}
              className="bg-[#18181b] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 grow min-w-[200px] focus:border-violet-500/60 focus:outline-none"
            />
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              id="btn-loom-ignite"
              onClick={handleIgniteCollision}
              disabled={isGenerating}
              className="px-4 py-2 bg-gradient-to-r from-violet-600 to-rose-600 hover:from-violet-500 hover:to-rose-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-violet-900/30 flex items-center space-x-1.5 transition-all disabled:opacity-50"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Ignite Collision</span>
            </button>

            <button
              id="btn-loom-step"
              onClick={handleCellularStep}
              disabled={isGenerating}
              className="px-3 py-2 bg-[#18181b] hover:bg-[#27272A] border border-[#27272A] text-slate-300 text-xs font-bold rounded-xl flex items-center space-x-1.5 transition-all"
            >
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span>Step Flux</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-[#27272A] pb-2">
        <button
          onClick={() => setActiveTab('topology')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
            activeTab === 'topology'
              ? 'bg-violet-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
          }`}
        >
          Topological Field Visualizer
        </button>
        <button
          onClick={() => setActiveTab('prose_stream')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
            activeTab === 'prose_stream'
              ? 'bg-rose-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
          }`}
        >
          Synthesized Prose Stream ({loom.collisionHistory.length})
        </button>
        <button
          onClick={() => setActiveTab('triad_chamber')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
            activeTab === 'triad_chamber'
              ? 'bg-amber-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
          }`}
        >
          Adversarial Triad Chamber
        </button>
        <button
          onClick={() => setActiveTab('retro_causality')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
            activeTab === 'retro_causality'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
          }`}
        >
          Retro-Causal Horizons
        </button>
      </div>

      {/* Tab 1: Topological Field Visualizer */}
      {activeTab === 'topology' && (
        <div className="space-y-4">
          {/* Nodes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {nodeList.map((n) => (
              <div
                key={n.id}
                className={`border rounded-2xl p-4 transition-all space-y-3 ${getNodeColor(n.type)} ${
                  selectedNodeA === n.id || selectedNodeB === n.id ? 'ring-2 ring-violet-500 scale-[1.01]' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/40 border border-current">
                    {n.type}
                  </span>
                  <div className="flex items-center space-x-1.5 text-[10px] font-mono text-slate-400">
                    <span>Mass: <strong className="text-white">{n.mass}</strong></span>
                    <span>•</span>
                    <span>Spin: <strong className="text-white">{n.spin}°</strong></span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white">{n.label}</h4>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                    {n.semanticPayload}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                  <span className="text-[11px] text-slate-400">
                    Characters: <strong className="text-white">{n.associatedCharacters.join(', ')}</strong>
                  </span>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => setSelectedNodeA(n.id)}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        selectedNodeA === n.id ? 'bg-violet-600 text-white' : 'bg-black/40 text-slate-400 hover:text-white'
                      }`}
                    >
                      Set A
                    </button>
                    <button
                      onClick={() => setSelectedNodeB(n.id)}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        selectedNodeB === n.id ? 'bg-rose-600 text-white' : 'bg-black/40 text-slate-400 hover:text-white'
                      }`}
                    >
                      Set B
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Entangled Topological Edges */}
          <div className="bg-[#121214] border border-[#27272A] rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Share2 className="w-4 h-4 text-violet-400" />
              Active Entanglement & Causal Edges ({loom.edges.length})
            </h3>
            <div className="space-y-2">
              {loom.edges.map((e) => (
                <div key={e.id} className="p-3 bg-[#18181b] border border-[#27272A] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 font-mono text-[10px] font-bold">
                      {e.type}
                    </span>
                    <span className="text-slate-300 font-medium">{e.tensionVector}</span>
                  </div>
                  <div className="text-[11px] font-mono text-emerald-400 shrink-0">
                    Strength: <strong>{e.strength}%</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Synthesized Prose Stream */}
      {activeTab === 'prose_stream' && (
        <div className="space-y-4">
          {loom.collisionHistory.map((c) => (
            <div key={c.id} className="bg-[#121214] border border-[#27272A] rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono font-bold text-[10px]">
                    {c.triadConsensus}
                  </span>
                  <span className="text-slate-400">
                    Collision: <strong className="text-white">{c.nodeA}</strong> ⚔️ <strong className="text-white">{c.nodeB}</strong>
                  </span>
                </div>
                <span className="text-emerald-400 font-mono font-bold text-xs">Energy: {c.reactionEnergy}%</span>
              </div>

              <div className="p-4 bg-[#18181b] border-l-2 border-rose-500 rounded-r-xl text-slate-200 text-sm leading-relaxed font-serif">
                "{c.emergentProse}"
              </div>

              <div className="text-[10px] font-mono text-slate-500 text-right">
                Synthesized at {new Date(c.timestamp).toLocaleTimeString()}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Adversarial Triad Chamber */}
      {activeTab === 'triad_chamber' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#121214] border border-sky-500/30 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-sky-400">The Architect</h3>
              <Shield className="w-4 h-4 text-sky-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">{loom.triad.architectOrder}%</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Enforces structural discipline, 5-beat scene rhythm (Notice-React-Decide-Act-Consequence), and the non-cultivator constraint (Haneul never uses qi).
            </p>
          </div>

          <div className="bg-[#121214] border border-amber-500/30 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-amber-400">The Anarchist</h3>
              <Flame className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">{loom.triad.anarchistRupture}%</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Injects sudden Murim assassinations, ticking poison clocks, irreparable injuries, and unexpected ruptures to break narrative stagnation.
            </p>
          </div>

          <div className="bg-[#121214] border border-rose-500/30 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-rose-400">The Oracle</h3>
              <Heart className="w-4 h-4 text-rose-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">{loom.triad.oracleSynthesis}%</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Injects slow-burn Korean BL emotional gravity, unspoken devotion, pulse checks, mutual breath cadence, and subtextual intimacy.
            </p>
          </div>
        </div>
      )}

      {/* Tab 4: Retro-Causal Horizons */}
      {activeTab === 'retro_causality' && (
        <div className="bg-[#121214] border border-indigo-500/30 rounded-2xl p-5 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-indigo-400" />
              Retro-Causal Horizon Singularity Injector
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Anchor an inevitable catastrophe from Chapter 150/200 into the story field. The Loom will calculate backward causality and weave foreshadowing details backwards into earlier chapters.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch gap-2">
            <input
              type="text"
              placeholder="e.g. Baek Yul breaks his master's seal to seal the burning ice cave..."
              value={futureSeed}
              onChange={(e) => setFutureSeed(e.target.value)}
              className="bg-[#18181b] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 grow focus:border-indigo-500/60 focus:outline-none"
            />
            <button
              onClick={handleInjectRetroSingularity}
              disabled={isGenerating}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all disabled:opacity-50 shrink-0"
            >
              Anchor Future Horizon
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
