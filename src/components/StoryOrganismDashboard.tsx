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
  Eye
} from 'lucide-react';
import type {
  CompleteStoryProject,
  StoryOrganismState,
  TeleologicalSingularity,
  CharacterWavefunction,
  StoryOrganismMutationEntry
} from '../types';

interface StoryOrganismDashboardProps {
  project: CompleteStoryProject;
  onUpdateProject: (project: CompleteStoryProject) => void;
  isGenerating: boolean;
  setIsGenerating: (val: boolean) => void;
}

export const StoryOrganismDashboard: React.FC<StoryOrganismDashboardProps> = ({
  project,
  onUpdateProject,
  isGenerating,
  setIsGenerating
}) => {
  const [organism, setOrganism] = useState<StoryOrganismState | null>(project.storyOrganism || null);
  const [activeTab, setActiveTab] = useState<'wavefunctions' | 'singularities' | 'mutations' | 'synthesis'>('wavefunctions');
  const [actionMessage, setActionMessage] = useState<string>('');
  const [chaosIntensity, setChaosIntensity] = useState<number>(75);
  const [customDirective, setCustomDirective] = useState<string>('');

  // Fetch or ensure organism state
  const syncOrganismState = async () => {
    try {
      const res = await fetch('/api/agent/organism/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project })
      });
      if (res.ok) {
        const data = await res.json();
        setOrganism(data.organism);
        if (data.project) onUpdateProject(data.project);
      }
    } catch (err) {
      console.warn('Error syncing organism state:', err);
    }
  };

  useEffect(() => {
    if (!project.storyOrganism) {
      syncOrganismState();
    } else {
      setOrganism(project.storyOrganism);
    }
  }, [project]);

  // Actions
  const handleCollapseWavefunction = async () => {
    setIsGenerating(true);
    setActionMessage('Collapsing Quantum Wavefunction into high-tension scene...');
    try {
      const res = await fetch('/api/agent/organism/collapse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project, customDirective })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Collapse failed');

      onUpdateProject(data.project);
      setOrganism(data.project.storyOrganism);
      setActionMessage(`Wavefunction Collapsed: "${data.collapsedScene.title}" injected into roadmap!`);
    } catch (err: any) {
      alert(`Error collapsing wavefunction: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setActionMessage(''), 6000);
    }
  };

  const handleSingularityPull = async (singularityId: string) => {
    setIsGenerating(true);
    setActionMessage('Exerting Backward-Causality Pull from Future Climax...');
    try {
      const res = await fetch('/api/agent/organism/singularity-pull', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project, singularityId })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Singularity pull failed');

      onUpdateProject(data.project);
      setOrganism(data.project.storyOrganism);
      setActionMessage(`Future Gravitational Pull elevated to ${data.singularity.gravitationalPullScore}%!`);
    } catch (err: any) {
      alert(`Error pulling singularity: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setActionMessage(''), 6000);
    }
  };

  const handleInjectChaos = async () => {
    setIsGenerating(true);
    setActionMessage(`Injecting High-Entropy Dramatic Shockwave (${chaosIntensity}%)...`);
    try {
      const res = await fetch('/api/agent/organism/chaos-inject', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project, intensity: chaosIntensity })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Chaos injection failed');

      onUpdateProject(data.project);
      setOrganism(data.project.storyOrganism);
      setActionMessage(`Perturbation Injected: ${data.perturbationSummary}`);
    } catch (err: any) {
      alert(`Error injecting perturbation: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setActionMessage(''), 6000);
    }
  };

  const handleSynthesizeTension = async () => {
    setIsGenerating(true);
    setActionMessage('Measuring Dialectical Gravitational Field...');
    try {
      const res = await fetch('/api/agent/organism/synthesize-tension', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Tension synthesis failed');

      onUpdateProject(data.project);
      setOrganism(data.project.storyOrganism);
      setActionMessage(`Synthesis Complete! Gravitational Resonance: ${data.tensionMatrix.gravitationalFieldResonance}%`);
    } catch (err: any) {
      alert(`Error synthesizing tension: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setActionMessage(''), 6000);
    }
  };

  if (!organism) {
    return (
      <div className="bg-[#121214] border border-[#27272A] rounded-2xl p-12 text-center space-y-4">
        <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin mx-auto" />
        <p className="text-sm font-medium text-slate-300">Awakening Story Organism Wavefunction...</p>
      </div>
    );
  }

  const charWaveList = Object.values(organism.characterWavefunctions || {});

  return (
    <div className="space-y-6">
      {/* Hero Organism Header Banner */}
      <div className="bg-gradient-to-r from-violet-950/40 via-[#121214] to-indigo-950/30 border border-violet-500/30 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-violet-500/20 text-violet-300 border border-violet-500/30 font-mono flex items-center gap-1.5">
                <Radio className="w-3 h-3 animate-pulse text-violet-400" />
                Living Story Organism
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Wave State: <strong className="text-emerald-400">{organism.wavefunctionState}</strong>
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Quantum Dramaturgical Wavefunction & Teleological Matrix
            </h2>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
              Stories are not linear assembly lines. They are living thermodynamic fields where unspoken emotional gravity, backward causality from future climaxes, and dialectical friction pull prose out of latent space.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center space-x-4 bg-[#18181b]/80 border border-[#27272A] rounded-xl p-3 shrink-0">
            <div className="text-center px-3 border-r border-[#27272A]">
              <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Story Entropy</div>
              <div className="text-base font-bold text-amber-400 font-mono">{organism.entropyLevel}%</div>
            </div>
            <div className="text-center px-3 border-r border-[#27272A]">
              <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Future Pull</div>
              <div className="text-base font-bold text-indigo-400 font-mono">{organism.activeGravitationalPull}%</div>
            </div>
            <div className="text-center px-3">
              <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Mutations</div>
              <div className="text-base font-bold text-emerald-400 font-mono">{organism.mutationHistory.length}</div>
            </div>
          </div>
        </div>

        {/* Action Status Feed */}
        {actionMessage && (
          <div className="mt-4 p-3 bg-violet-950/60 border border-violet-500/40 rounded-xl text-xs font-semibold text-violet-200 flex items-center space-x-2 animate-fadeIn">
            <Sparkles className="w-4 h-4 text-violet-400 shrink-0" />
            <span>{actionMessage}</span>
          </div>
        )}
      </div>

      {/* Control Chamber */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          id="btn-organism-collapse"
          onClick={handleCollapseWavefunction}
          disabled={isGenerating}
          className="p-4 bg-[#121214] hover:bg-violet-950/30 border border-violet-500/30 hover:border-violet-500/60 rounded-xl text-left transition-all group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="w-8 h-8 rounded-lg bg-violet-500/20 text-violet-300 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Zap className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#18181b] text-slate-400">Quantum</span>
          </div>
          <div>
            <h4 className="text-xs font-bold text-white group-hover:text-violet-300 transition-colors">Collapse Wavefunction</h4>
            <p className="text-[11px] text-slate-400 mt-1 leading-snug">
              Convert latent tension into an immediate high-stakes collision scene.
            </p>
          </div>
        </button>

        <button
          id="btn-organism-singularity"
          onClick={() => handleSingularityPull(organism.singularities[0]?.id || '')}
          disabled={isGenerating}
          className="p-4 bg-[#121214] hover:bg-indigo-950/30 border border-indigo-500/30 hover:border-indigo-500/60 rounded-xl text-left transition-all group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Compass className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#18181b] text-slate-400">Backward Pull</span>
          </div>
          <div>
            <h4 className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">Future-Pull Singularity</h4>
            <p className="text-[11px] text-slate-400 mt-1 leading-snug">
              Exert backward-causality from Climax to magnetize present scenes.
            </p>
          </div>
        </button>

        <button
          id="btn-organism-chaos"
          onClick={handleInjectChaos}
          disabled={isGenerating}
          className="p-4 bg-[#121214] hover:bg-amber-950/30 border border-amber-500/30 hover:border-amber-500/60 rounded-xl text-left transition-all group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Flame className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#18181b] text-slate-400">{chaosIntensity}% Chaos</span>
          </div>
          <div>
            <h4 className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors">Inject Perturbation</h4>
            <p className="text-[11px] text-slate-400 mt-1 leading-snug">
              Rupture equilibrium with an unscripted crisis shockwave.
            </p>
          </div>
        </button>

        <button
          id="btn-organism-synthesis"
          onClick={handleSynthesizeTension}
          disabled={isGenerating}
          className="p-4 bg-[#121214] hover:bg-emerald-950/30 border border-emerald-500/30 hover:border-emerald-500/60 rounded-xl text-left transition-all group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Activity className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#18181b] text-slate-400">Resonance</span>
          </div>
          <div>
            <h4 className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">Synthesize Tension</h4>
            <p className="text-[11px] text-slate-400 mt-1 leading-snug">
              Calibrate the non-cultivator & guardian gravitational field.
            </p>
          </div>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-[#27272A] pb-2">
        <button
          onClick={() => setActiveTab('wavefunctions')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
            activeTab === 'wavefunctions'
              ? 'bg-violet-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
          }`}
        >
          Character Wavefunction Tensors
        </button>
        <button
          onClick={() => setActiveTab('singularities')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
            activeTab === 'singularities'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
          }`}
        >
          Teleological Singularity Horizons
        </button>
        <button
          onClick={() => setActiveTab('mutations')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
            activeTab === 'mutations'
              ? 'bg-emerald-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
          }`}
        >
          Mutation Audit Logs ({organism.mutationHistory.length})
        </button>
      </div>

      {/* Tab 1: Character Wavefunction Tensors */}
      {activeTab === 'wavefunctions' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {charWaveList.map((cw) => (
            <div key={cw.characterId} className="bg-[#121214] border border-[#27272A] rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    {cw.characterName}
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/40">
                      {cw.waveState}
                    </span>
                  </h3>
                </div>
                <div className="text-[10px] font-mono text-slate-500 uppercase">Tensor Matrix</div>
              </div>

              {/* Sliders / Metrics */}
              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">Internal Entropy / Grief</span>
                    <span className="font-mono text-amber-400 font-bold">{cw.internalEntropy}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#18181b] rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: `${cw.internalEntropy}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">Devotion Vector (BL Gravity)</span>
                    <span className="font-mono text-rose-400 font-bold">{cw.devotionVector}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#18181b] rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 rounded-full" style={{ width: `${cw.devotionVector}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">Dialectical Friction (Mind vs Blade)</span>
                    <span className="font-mono text-indigo-400 font-bold">{cw.dialecticalFriction}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#18181b] rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${cw.dialecticalFriction}%` }} />
                  </div>
                </div>
              </div>

              {/* Latent Potentials */}
              <div className="space-y-1.5 pt-2 border-t border-[#27272A]">
                <div className="text-[10px] uppercase font-mono tracking-wider text-slate-500">
                  Latent Quantum Potentials (Uncollapsed)
                </div>
                <ul className="space-y-1 text-xs text-slate-300">
                  {cw.latentPotentials.map((lp, idx) => (
                    <li key={idx} className="flex items-start space-x-1.5">
                      <span className="text-violet-400 font-bold">•</span>
                      <span>{lp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Collapsed Physical Acts */}
              {cw.collapsedPhysicalActs?.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-[#27272A]">
                  <div className="text-[10px] uppercase font-mono tracking-wider text-emerald-500">
                    Collapsed Physical Realities
                  </div>
                  <ul className="space-y-1 text-xs text-emerald-300">
                    {cw.collapsedPhysicalActs.map((act, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <span className="text-emerald-400">✓</span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Teleological Singularities */}
      {activeTab === 'singularities' && (
        <div className="space-y-4">
          {organism.singularities.map((sing) => (
            <div key={sing.id} className="bg-[#121214] border border-indigo-500/30 rounded-2xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-mono font-bold uppercase">
                      Horizon: Chapter {sing.targetChapterHorizon}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold uppercase">
                      {sing.collapseStatus}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1">{sing.climaxTitle}</h3>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <div className="text-[10px] font-mono uppercase text-slate-500">Gravitational Pull</div>
                    <div className="text-base font-bold text-indigo-400 font-mono">{sing.gravitationalPullScore}%</div>
                  </div>
                  <button
                    onClick={() => handleSingularityPull(sing.id)}
                    disabled={isGenerating}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-colors"
                  >
                    Exert Pull
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#27272A]">
                <div>
                  <h4 className="text-xs font-bold text-slate-300 mb-2">Inevitable Convergence Events</h4>
                  <ul className="space-y-1.5 text-xs text-slate-400">
                    {sing.inevitableConvergenceEvents.map((ev, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <ChevronRight className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                        <span>{ev}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-300 mb-2">Reverse Causality Shadows (Cast on Present)</h4>
                  <ul className="space-y-1.5 text-xs text-slate-400">
                    {sing.reverseCausalityTriggers.map((trig, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <GitPullRequest className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{trig}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Mutation Audit Logs */}
      {activeTab === 'mutations' && (
        <div className="bg-[#121214] border border-[#27272A] rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Story Organism Mutation Timeline</h3>
            <span className="text-xs text-slate-500 font-mono">Live Evolution Trace</span>
          </div>

          <div className="space-y-3">
            {organism.mutationHistory.map((m) => (
              <div key={m.id} className="p-3 bg-[#18181b] border border-[#27272A] rounded-xl flex items-start space-x-3">
                <div className="w-8 h-8 rounded-lg bg-violet-500/20 text-violet-300 flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="grow space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{m.mutationType}</span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">Impact: {m.impactScore}%</span>
                  </div>
                  <p className="text-xs text-slate-300">{m.description}</p>
                  <p className="text-[11px] text-slate-500 font-mono">{m.resultingShift}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
