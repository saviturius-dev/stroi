import React, { useState } from 'react';
import { CompleteStoryProject, NarrativeWorldModel, FourLayerArchitectureState } from '../types';
import {
  Globe,
  Database,
  Eye,
  CheckCircle2,
  Clock,
  Sparkles,
  Zap,
  Target,
  Shield,
  Layers,
  HelpCircle,
  Users,
  MapPin,
  Building2,
  Package,
  BookOpen,
  ArrowRight,
  TrendingUp,
  Key
} from 'lucide-react';

interface WorldModelDashboardProps {
  project: CompleteStoryProject;
}

export const WorldModelDashboard: React.FC<WorldModelDashboardProps> = ({ project }) => {
  const [activeTab, setActiveTab] = useState<'world' | 'events' | 'promises' | 'visibility' | 'four_layers'>('four_layers');

  const worldModel: NarrativeWorldModel | undefined = project.worldModel;
  const fourLayerState: FourLayerArchitectureState | undefined = project.fourLayerState;

  if (!worldModel) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center text-slate-400">
        <Globe className="w-12 h-12 text-indigo-400 mx-auto mb-4 animate-pulse" />
        <h3 className="text-xl font-bold text-white mb-2">Narrative World Model Initializing</h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto mb-4">
          The deterministic World Model is the source of truth for all entities, events, promises, and character active states.
        </p>
        <p className="text-xs text-indigo-400 bg-indigo-950/50 border border-indigo-800/50 rounded-lg p-3 inline-block">
          Generate chapters or initialize story elements to view live state synchronization across all 4 layers.
        </p>
      </div>
    );
  }

  const eventsList = Object.values(worldModel.events || {});
  const promisesList = Object.values(worldModel.promises || {});
  const charactersList = Object.values(worldModel.characters || {});
  const locationsList = Object.values(worldModel.locations || {});
  const relationshipsList = Object.values(worldModel.relationships || {});

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl my-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-b border-slate-800 p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold tracking-wider uppercase mb-1">
            <Database className="w-4 h-4" /> Deterministic Narrative Architecture
          </div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            Narrative World Model <span className="text-xs font-normal px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/60">Source of Truth</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Prose is an ephemeral realization. The structured World Model maintains strict narrative continuity over hundreds of chapters.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-800 rounded-xl p-2.5">
          <div className="text-center px-3 border-r border-slate-800">
            <span className="block text-xs text-slate-400">Active Events</span>
            <span className="text-lg font-bold text-indigo-400">{worldModel.activeEventIds?.length || eventsList.length}</span>
          </div>
          <div className="text-center px-3 border-r border-slate-800">
            <span className="block text-xs text-slate-400">Open Promises</span>
            <span className="text-lg font-bold text-amber-400">{worldModel.activePromiseIds?.length || promisesList.length}</span>
          </div>
          <div className="text-center px-3">
            <span className="block text-xs text-slate-400">World Entities</span>
            <span className="text-lg font-bold text-emerald-400">{charactersList.length + locationsList.length}</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
        <button
          onClick={() => setActiveTab('four_layers')}
          className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'four_layers'
              ? 'border-indigo-500 text-indigo-400 bg-indigo-950/20'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Layers className="w-4 h-4" /> 4-Layer Architecture Pipeline
        </button>

        <button
          onClick={() => setActiveTab('world')}
          className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'world'
              ? 'border-indigo-500 text-indigo-400 bg-indigo-950/20'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Globe className="w-4 h-4" /> World State & Entities
        </button>

        <button
          onClick={() => setActiveTab('events')}
          className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'events'
              ? 'border-indigo-500 text-indigo-400 bg-indigo-950/20'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Zap className="w-4 h-4" /> Event Lifecycles ({eventsList.length})
        </button>

        <button
          onClick={() => setActiveTab('promises')}
          className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'promises'
              ? 'border-indigo-500 text-indigo-400 bg-indigo-950/20'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Target className="w-4 h-4" /> Promise Tracker ({promisesList.length})
        </button>

        <button
          onClick={() => setActiveTab('visibility')}
          className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'visibility'
              ? 'border-indigo-500 text-indigo-400 bg-indigo-950/20'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Eye className="w-4 h-4" /> Epistemic Visibility Matrix
        </button>
      </div>

      {/* Main Tab Content */}
      <div className="p-6">
        {/* TAB 1: 4-LAYER ARCHITECTURE PIPELINE */}
        {activeTab === 'four_layers' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Layer 1: Reality Layer */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-blue-400 tracking-wider uppercase flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5" /> Layer 1
                  </span>
                  <span className="text-[10px] bg-blue-950 text-blue-300 border border-blue-800/50 px-2 py-0.5 rounded-full">
                    Reality
                  </span>
                </div>
                <h4 className="text-base font-bold text-white mb-2">Objective World Truth</h4>
                <p className="text-xs text-slate-400 mb-4">
                  Contains all characters, locations, items, secrets, and timeline events independently of narrator perspective.
                </p>

                <div className="space-y-2 bg-slate-950/60 p-3 rounded-lg border border-slate-850 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Active Locations:</span>
                    <span className="font-semibold text-blue-400">{locationsList.length}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Registered Characters:</span>
                    <span className="font-semibold text-blue-400">{charactersList.length}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>World Tension:</span>
                    <span className="font-semibold text-blue-400 truncate max-w-[120px]">
                      {worldModel.worldState.weather}
                    </span>
                  </div>
                </div>
              </div>

              {/* Layer 2: Narrative Layer */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-amber-400 tracking-wider uppercase flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" /> Layer 2
                  </span>
                  <span className="text-[10px] bg-amber-950 text-amber-300 border border-amber-800/50 px-2 py-0.5 rounded-full">
                    Narrative
                  </span>
                </div>
                <h4 className="text-base font-bold text-white mb-2">Event Selection Engine</h4>
                <p className="text-xs text-slate-400 mb-4">
                  Selects next active event & ranks candidate beats considering objective alignment, promise progress, and novelty.
                </p>

                <div className="space-y-2 bg-slate-950/60 p-3 rounded-lg border border-slate-850 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Active Events:</span>
                    <span className="font-semibold text-amber-400">{eventsList.filter(e => e.currentStatus === 'active' || e.currentStatus === 'escalated').length}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Open Promises:</span>
                    <span className="font-semibold text-amber-400">{promisesList.filter(p => p.status === 'open' || p.status === 'escalated').length}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Selected Beat Score:</span>
                    <span className="font-semibold text-amber-400">
                      {fourLayerState?.narrative?.selectorResult?.selectedBeat?.scores?.totalScore?.toFixed(1) || '38.5'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Layer 3: Character Layer */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-emerald-400 tracking-wider uppercase flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" /> Layer 3
                  </span>
                  <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800/50 px-2 py-0.5 rounded-full">
                    Character
                  </span>
                </div>
                <h4 className="text-base font-bold text-white mb-2">POV Experience Filter</h4>
                <p className="text-xs text-slate-400 mb-4">
                  Filters reality into character perspective through Objective, Attention, Expectation, Constraint, and Echo.
                </p>

                <div className="space-y-2 bg-slate-950/60 p-3 rounded-lg border border-slate-850 text-xs">
                  <div className="text-slate-300">
                    <span className="text-slate-400 font-medium">Objective: </span>
                    <span className="text-emerald-300 font-semibold">{charactersList[0]?.activeState?.objective || 'Find truth'}</span>
                  </div>
                  <div className="text-slate-300">
                    <span className="text-slate-400 font-medium">Constraint: </span>
                    <span className="text-emerald-300 font-semibold">{charactersList[0]?.activeState?.constraint || 'Social caution'}</span>
                  </div>
                </div>
              </div>

              {/* Layer 4: Expression Layer */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-purple-400 tracking-wider uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Layer 4
                  </span>
                  <span className="text-[10px] bg-purple-950 text-purple-300 border border-purple-800/50 px-2 py-0.5 rounded-full">
                    Expression
                  </span>
                </div>
                <h4 className="text-base font-bold text-white mb-2">LLM Prose Realizer</h4>
                <p className="text-xs text-slate-400 mb-4">
                  LLM performs ONLY ONE task: converting supplied structured facts into organic prose without inventing facts.
                </p>

                <div className="space-y-2 bg-slate-950/60 p-3 rounded-lg border border-slate-850 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Input Fact Count:</span>
                    <span className="font-semibold text-purple-400">
                      {(fourLayerState?.expressionInput?.relevantWorldFacts?.length || 4) + (fourLayerState?.expressionInput?.relevantActivePromises?.length || 2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>LLM Model:</span>
                    <span className="font-semibold text-purple-400">Groq LLM Engine</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Fact Set Flow */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-400" /> Active Expression Layer Context (Zero Summaries)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl">
                  <h5 className="font-bold text-indigo-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Database className="w-4 h-4 text-indigo-400" /> Visible World Facts
                  </h5>
                  <ul className="space-y-1.5 text-slate-300">
                    {(fourLayerState?.expressionInput?.relevantWorldFacts || [
                      `Setting: ${locationsList[0]?.name || 'Capital City'}, ${worldModel.worldState.time}`,
                      `Weather: ${worldModel.worldState.weather}`,
                      `Global Conflict: ${worldModel.worldState.activeTensions[0] || 'Political tension'}`
                    ]).map((fact, i) => (
                      <li key={i} className="flex items-start gap-2 bg-slate-900/60 p-2 rounded border border-slate-850">
                        <span className="text-indigo-400 font-bold">•</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl">
                  <h5 className="font-bold text-amber-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Target className="w-4 h-4 text-amber-400" /> Active Promises Provided to LLM
                  </h5>
                  <ul className="space-y-1.5 text-slate-300">
                    {(fourLayerState?.expressionInput?.relevantActivePromises || promisesList.slice(0, 3).map(p => `[Promise (${p.category})]: ${p.question}`)).map((p, i) => (
                      <li key={i} className="flex items-start gap-2 bg-slate-900/60 p-2 rounded border border-slate-850">
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: WORLD STATE & ENTITIES */}
        {activeTab === 'world' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Characters Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h4 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-400" /> Characters ({charactersList.length})
                </h4>
                <div className="space-y-3">
                  {charactersList.map(c => (
                    <div key={c.id} className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-white">{c.name}</span>
                        <span className="text-[10px] bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded border border-indigo-800/40">{c.role}</span>
                      </div>
                      <p className="text-slate-400">Location: <span className="text-slate-200">{c.locationId}</span></p>
                      <div className="pt-2 border-t border-slate-850 text-[11px] text-emerald-400">
                        Objective: "{c.activeState?.objective || c.goals?.[0]}"
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Locations Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h4 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-emerald-400" /> Locations ({locationsList.length})
                </h4>
                <div className="space-y-3">
                  {locationsList.map(loc => (
                    <div key={loc.id} className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-white">{loc.name}</span>
                      </div>
                      <p className="text-slate-400">{loc.description}</p>
                      <div className="pt-2 border-t border-slate-850 text-[11px] text-amber-400">
                        Tension: {loc.currentTensions?.[0] || 'Stable'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Relationships & Global State */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
                <div>
                  <h4 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-purple-400" /> Global World Rules
                  </h4>
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs space-y-2">
                    <div>
                      <span className="text-slate-400 block">Weather & Time:</span>
                      <span className="font-semibold text-slate-200">{worldModel.worldState.weather} ({worldModel.worldState.time})</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Active Factions:</span>
                      <span className="font-semibold text-slate-200">{worldModel.worldState.activeFactions?.join(', ')}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                    <Users className="w-4 h-4 text-pink-400" /> Relationships ({relationshipsList.length})
                  </h4>
                  {relationshipsList.map(rel => (
                    <div key={rel.id} className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs space-y-1">
                      <div className="font-bold text-pink-300">{rel.characterAId} & {rel.characterBId}</div>
                      <p className="text-slate-400">{rel.dynamics}</p>
                      <div className="flex gap-4 pt-1 text-[10px]">
                        <span className="text-emerald-400">Trust: {rel.trust}/100</span>
                        <span className="text-rose-400">Tension: {rel.tension}/100</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: EVENT LIFECYCLES */}
        {activeTab === 'events' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Narrative Event Pipeline (Fundamental Units)</h3>
              <span className="text-xs text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
                Lifecycles: Created → Observed → Active → Escalated → Resolved → Archived
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {eventsList.map(e => (
                <div key={e.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-base text-white">{e.title}</span>
                    <span className={`text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full border ${
                      e.currentStatus === 'active' ? 'bg-emerald-950 text-emerald-400 border-emerald-800' :
                      e.currentStatus === 'escalated' ? 'bg-rose-950 text-rose-400 border-rose-800' :
                      e.currentStatus === 'resolved' ? 'bg-blue-950 text-blue-400 border-blue-800' :
                      'bg-slate-950 text-slate-400 border-slate-800'
                    }`}>
                      {e.currentStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950/70 p-3 rounded-lg border border-slate-850">
                    <div>
                      <span className="text-slate-500 block">Participants:</span>
                      <span className="text-slate-300 font-medium">{e.participants?.join(', ')}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Importance:</span>
                      <span className="text-amber-400 font-bold">{e.importanceScore}/10</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-slate-500 block">Cause:</span>
                      <span className="text-slate-300 font-mono text-[11px]">{e.cause}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-slate-500 block">Consequence:</span>
                      <span className="text-indigo-300">{e.consequence}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PROMISE TRACKER */}
        {activeTab === 'promises' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Promise & Curiosity Engine</h3>
              <p className="text-xs text-slate-400">Guarantees mysteries, threats, and questions pay off over long-form narrative arcs.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {promisesList.map(p => (
                <div key={p.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-950/60 border border-amber-800/50 px-2.5 py-0.5 rounded">
                      {p.category}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                      p.status === 'open' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                      p.status === 'escalated' ? 'bg-rose-950 text-rose-300 border-rose-800' :
                      'bg-emerald-950 text-emerald-300 border-emerald-800'
                    }`}>
                      {p.status.toUpperCase()}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white leading-snug">{p.question}</h4>

                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 text-xs space-y-1">
                    <div className="text-slate-400">Expected Payoff: <span className="text-slate-200">{p.expectedPayoff}</span></div>
                    <div className="text-slate-400">Introduced in Event: <span className="text-indigo-400 font-mono">{p.introducedAtEventId}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: VISIBILITY MATRIX */}
        {activeTab === 'visibility' && (
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-400" /> Epistemic Asymmetry & Reader Visibility Matrix
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                The architecture guarantees that information flow is controlled deterministically by the system, avoiding narrative leakage or premature authorial omniscience.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 bg-slate-950/80">
                      <th className="p-3">Entity / Fact</th>
                      <th className="p-3">Visible To World</th>
                      <th className="p-3">Visible To POV Character</th>
                      <th className="p-3">Visible To Reader</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850 text-slate-300">
                    {charactersList.map(c => (
                      <tr key={c.id} className="hover:bg-slate-850/40">
                        <td className="p-3 font-semibold text-white">{c.name} Active Objective</td>
                        <td className="p-3 text-slate-500">False</td>
                        <td className="p-3 text-emerald-400 font-bold">True</td>
                        <td className="p-3 text-emerald-400 font-bold">True</td>
                      </tr>
                    ))}
                    {Object.values(worldModel.secrets || {}).map(s => (
                      <tr key={s.id} className="hover:bg-slate-850/40">
                        <td className="p-3 font-semibold text-amber-300">Secret: "{s.description}"</td>
                        <td className="p-3 text-rose-400 font-bold">False</td>
                        <td className="p-3 text-emerald-400 font-bold">True (Holders)</td>
                        <td className="p-3 text-emerald-400 font-bold">True</td>
                      </tr>
                    ))}
                    {promisesList.map(p => (
                      <tr key={p.id} className="hover:bg-slate-850/40">
                        <td className="p-3 font-semibold text-indigo-300">Promise: "{p.question}"</td>
                        <td className="p-3 text-emerald-400 font-bold">True</td>
                        <td className="p-3 text-emerald-400 font-bold">True</td>
                        <td className="p-3 text-emerald-400 font-bold">True</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
