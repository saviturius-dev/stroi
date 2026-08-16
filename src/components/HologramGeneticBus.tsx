import React, { useState, useEffect } from 'react';
import {
  Dna,
  Radio,
  Sparkles,
  GitMerge,
  Cpu,
  RefreshCw,
  Zap,
  Activity,
  Heart,
  Shield,
  Eye,
  Sliders,
  Share2,
  ChevronRight,
  Flame
} from 'lucide-react';
import type {
  CompleteStoryProject,
  HoloGenomeBusState,
  DramaticGene,
  ChronoHologramFrame
} from '../types';

interface HologramGeneticBusProps {
  project: CompleteStoryProject;
  onUpdateProject: (project: CompleteStoryProject) => void;
  isGenerating: boolean;
  setIsGenerating: (val: boolean) => void;
}

export const HologramGeneticBus: React.FC<HologramGeneticBusProps> = ({
  project,
  onUpdateProject,
  isGenerating,
  setIsGenerating
}) => {
  const [bus, setBus] = useState<HoloGenomeBusState | null>(project.holoGenomeBus || null);
  const [phaseAngle, setPhaseAngle] = useState<number>(90);
  const [catalyst, setCatalyst] = useState<string>('');
  const [selectedLocusA, setSelectedLocusA] = useState<string>('LOC_MORTAL_MIND_01');
  const [selectedLocusB, setSelectedLocusB] = useState<string>('LOC_GUARDIAN_DEVOTION_02');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'hologram' | 'genome_loci' | 'crossover_lab'>('hologram');

  const syncGenomeState = async () => {
    try {
      const res = await fetch('/api/agent/genome/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project })
      });
      if (res.ok) {
        const data = await res.json();
        setBus(data.bus);
        if (data.project) onUpdateProject(data.project);
      }
    } catch (err) {
      console.warn('Error syncing genome state:', err);
    }
  };

  useEffect(() => {
    if (!project.holoGenomeBus) {
      syncGenomeState();
    } else {
      setBus(project.holoGenomeBus);
    }
  }, [project]);

  const handleTranscribeHologram = async () => {
    setIsGenerating(true);
    setStatusMessage(`Transcribing Holographic Chrono-Frame (Phase Angle: ${phaseAngle}°)...`);
    try {
      const res = await fetch('/api/agent/genome/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project,
          phaseAngle,
          epigeneticCatalyst: catalyst
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Transcription failed');

      onUpdateProject(data.project);
      setBus(data.project.holoGenomeBus);
      setStatusMessage(`Hologram Transcribed: "${data.generatedScene.title}" materialized into active timeline!`);
    } catch (err: any) {
      alert(`Error transcribing hologram: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setStatusMessage(''), 7000);
    }
  };

  const handleCrossoverRecombine = async () => {
    if (!selectedLocusA || !selectedLocusB) return;
    setIsGenerating(true);
    setStatusMessage('Recombining Dramatic Gene Loci: synthesizing somatic symbiosis...');
    try {
      const res = await fetch('/api/agent/genome/crossover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project,
          locusA: selectedLocusA,
          locusB: selectedLocusB
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Crossover failed');

      onUpdateProject(data.project);
      setBus(data.project.holoGenomeBus);
      setStatusMessage(`Genetic Crossover Complete: ${data.evolvedGene.locus} synthesized!`);
    } catch (err: any) {
      alert(`Error performing crossover: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setStatusMessage(''), 7000);
    }
  };

  if (!bus) {
    return (
      <div className="bg-[#121214] border border-[#27272A] rounded-2xl p-12 text-center space-y-4">
        <Dna className="w-8 h-8 text-teal-400 animate-spin mx-auto" />
        <p className="text-sm font-medium text-slate-300">Sequencing Holographic Dramatic Genome...</p>
      </div>
    );
  }

  const activeHologram = bus.chronoHolograms[0];

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-teal-950/40 via-[#121214] to-cyan-950/30 border border-teal-500/30 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-teal-500/20 text-teal-300 border border-teal-500/30 font-mono flex items-center gap-1.5">
                <Dna className="w-3.5 h-3.5 animate-pulse text-teal-400" />
                Holographic Chrono-Genome
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Cycle: <strong className="text-white">#{bus.generationCycle}</strong> | Fitness: <strong className="text-emerald-400">{bus.fitnessScore}%</strong>
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Biomimetic Dramatic Genome & Holographic Chrono-Register
            </h2>
            <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">
              Discards the document-file paradigm entirely. Stories are living genetic transcripts encoded into 5-beat nucleotides (Notice-React-Decide-Act-Consequence) and reconstructed across quantum holographic phase angles.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center space-x-4 bg-[#18181b]/80 border border-[#27272A] rounded-xl p-3 shrink-0">
            <div className="text-center px-3 border-r border-[#27272A]">
              <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Active Loci</div>
              <div className="text-base font-bold text-teal-400 font-mono">{bus.activeGenome.length}</div>
            </div>
            <div className="text-center px-3 border-r border-[#27272A]">
              <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Holograms</div>
              <div className="text-base font-bold text-cyan-400 font-mono">{bus.chronoHolograms.length}</div>
            </div>
            <div className="text-center px-3">
              <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Homeostasis</div>
              <div className="text-base font-bold text-emerald-400 font-mono">{bus.homeostasisRate}%</div>
            </div>
          </div>
        </div>

        {/* Status Toast */}
        {statusMessage && (
          <div className="mt-4 p-3 bg-teal-950/70 border border-teal-500/40 rounded-xl text-xs font-semibold text-teal-200 flex items-center space-x-2 animate-fadeIn">
            <Sparkles className="w-4 h-4 text-teal-400 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}
      </div>

      {/* Holographic Phase Tuner & Transcription Controls */}
      <div className="bg-[#121214] border border-[#27272A] rounded-2xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 grow">
            <div className="flex items-center justify-between text-xs font-mono mb-1">
              <span className="text-slate-400 uppercase font-bold flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-teal-400" />
                Quantum Hologram Phase Angle: {phaseAngle}°
              </span>
              <span className="text-teal-300 font-bold">{phaseAngle === 90 ? 'Orthogonal (Direct Collision)' : 'Interference Wave'}</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="15"
              value={phaseAngle}
              onChange={(e) => setPhaseAngle(parseInt(e.target.value))}
              className="w-full h-2 bg-[#18181b] rounded-lg appearance-none cursor-pointer accent-teal-500"
            />
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <input
              type="text"
              placeholder="Epigenetic catalyst trigger (e.g. frost relapse during siege)..."
              value={catalyst}
              onChange={(e) => setCatalyst(e.target.value)}
              className="bg-[#18181b] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 w-64 focus:border-teal-500/60 focus:outline-none"
            />
            <button
              id="btn-genome-transcribe"
              onClick={handleTranscribeHologram}
              disabled={isGenerating}
              className="px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-teal-900/30 flex items-center space-x-1.5 transition-all disabled:opacity-50"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Transcribe Hologram</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-[#27272A] pb-2">
        <button
          onClick={() => setActiveTab('hologram')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
            activeTab === 'hologram'
              ? 'bg-teal-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
          }`}
        >
          Holographic Chrono-Register ({bus.chronoHolograms.length})
        </button>
        <button
          onClick={() => setActiveTab('genome_loci')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
            activeTab === 'genome_loci'
              ? 'bg-cyan-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
          }`}
        >
          Dramatic Genome Loci ({bus.activeGenome.length})
        </button>
        <button
          onClick={() => setActiveTab('crossover_lab')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
            activeTab === 'crossover_lab'
              ? 'bg-emerald-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
          }`}
        >
          Epigenetic Crossover Lab
        </button>
      </div>

      {/* Tab 1: Holographic Chrono-Register */}
      {activeTab === 'hologram' && (
        <div className="space-y-4">
          {bus.chronoHolograms.map((frame, idx) => (
            <div key={idx} className="bg-[#121214] border border-teal-500/30 rounded-2xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#27272A] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 font-mono text-[10px] font-bold uppercase">
                    Chapter Frame #{frame.chapterIndex}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    Phase Angle: <strong className="text-white">{frame.quantumPhaseAngle}°</strong> | Tension: <strong className="text-amber-400">{frame.tensionPressureBar}%</strong>
                  </span>
                </div>
                <div className="text-[10px] font-mono text-slate-500">
                  Transcribed via 5-Beat Nucleotide Engine
                </div>
              </div>

              {/* Sensory Spectrum */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 bg-[#18181b] p-3 rounded-xl border border-[#27272A] text-xs">
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Scent Spectrum</div>
                  <div className="text-slate-200 font-medium mt-0.5">{frame.sensorySpectrum.scent}</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Temperature</div>
                  <div className="text-slate-200 font-medium mt-0.5">{frame.sensorySpectrum.temperature}</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Light Cadence</div>
                  <div className="text-slate-200 font-medium mt-0.5">{frame.sensorySpectrum.lightCadence}</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Unspoken Subtext</div>
                  <div className="text-rose-300 font-medium mt-0.5">{frame.sensorySpectrum.unspokenSubtext}</div>
                </div>
              </div>

              {/* The Prose Transcription */}
              <div className="p-5 bg-[#18181b]/90 border-l-2 border-teal-500 rounded-r-xl text-slate-200 text-sm leading-relaxed font-serif">
                "{frame.geneticTranscription}"
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Dramatic Genome Loci */}
      {activeTab === 'genome_loci' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bus.activeGenome.map((gene) => (
            <div key={gene.locus} className="bg-[#121214] border border-[#27272A] rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/40">
                  {gene.marker}
                </span>
                <span className="text-[11px] font-mono text-emerald-400 font-bold">
                  Expression: {gene.expressionLevel}%
                </span>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold text-white">{gene.locus}</h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {gene.phenotype}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#27272A] text-xs">
                <span className="text-[11px] text-slate-400 font-mono">
                  Nucleotides: <strong className="text-teal-400">{gene.nucleotideSequence.join(' -> ')}</strong>
                </span>
                <span className="text-[11px] text-slate-400">
                  Carrier: <strong className="text-white">{gene.carrierCharacter}</strong>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Epigenetic Crossover Lab */}
      {activeTab === 'crossover_lab' && (
        <div className="bg-[#121214] border border-[#27272A] rounded-2xl p-6 space-y-5">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <GitMerge className="w-4 h-4 text-emerald-400" />
              Genetic Recombination & Somatic Symbiosis Lab
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Cross-pollinate two dramatic loci to generate unexpected hybrid narrative behaviors (e.g. channeling sword qi through silver medical needles).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#18181b] p-4 rounded-xl border border-[#27272A] space-y-2">
              <label className="text-xs font-mono text-slate-400 uppercase font-bold">Parent Gene A:</label>
              <select
                value={selectedLocusA}
                onChange={(e) => setSelectedLocusA(e.target.value)}
                className="w-full bg-[#121214] border border-[#27272A] rounded-lg p-2 text-xs text-white focus:outline-none"
              >
                {bus.activeGenome.map((g) => (
                  <option key={g.locus} value={g.locus}>
                    [{g.marker}] {g.locus} - {g.carrierCharacter}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-[#18181b] p-4 rounded-xl border border-[#27272A] space-y-2">
              <label className="text-xs font-mono text-slate-400 uppercase font-bold">Parent Gene B:</label>
              <select
                value={selectedLocusB}
                onChange={(e) => setSelectedLocusB(e.target.value)}
                className="w-full bg-[#121214] border border-[#27272A] rounded-lg p-2 text-xs text-white focus:outline-none"
              >
                {bus.activeGenome.map((g) => (
                  <option key={g.locus} value={g.locus}>
                    [{g.marker}] {g.locus} - {g.carrierCharacter}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={handleCrossoverRecombine}
            disabled={isGenerating}
            className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-emerald-900/30 flex items-center justify-center space-x-2"
          >
            <GitMerge className="w-4 h-4" />
            <span>Execute Crossover Recombination</span>
          </button>

          {/* Recombination Logs */}
          <div className="space-y-2 pt-2 border-t border-[#27272A]">
            <div className="text-[11px] font-mono text-slate-500 uppercase">Crossover Evolution History</div>
            {bus.crossoverRecombinationLog.map((log) => (
              <div key={log.id} className="p-3 bg-[#18181b] border border-[#27272A] rounded-xl flex items-center justify-between text-xs">
                <div>
                  <span className="font-mono text-teal-400 font-bold">{log.parentA}</span> ⨉ <span className="font-mono text-cyan-400 font-bold">{log.parentB}</span>
                  <p className="text-slate-300 text-[11px] mt-0.5">{log.mutationStrain}</p>
                </div>
                <span className="text-emerald-400 font-mono font-bold">+{log.fitnessDelta}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
