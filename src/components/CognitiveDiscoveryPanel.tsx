import React, { useState } from 'react';
import {
  Compass,
  Sparkles,
  Eye,
  ShieldAlert,
  HelpCircle,
  GitCommit,
  RefreshCw,
  PlusCircle,
  TrendingUp,
  Brain,
  CheckCircle2,
  ArrowRight,
  Zap,
  BookOpen,
  Layers,
  Flame,
  Maximize2
} from 'lucide-react';
import {
  CompleteStoryProject,
  SceneSpec,
  NarrativeDiscoveryResult,
  OpportunityAnalysis,
  DualLayerCognitiveMemory,
  NarrativeMomentum
} from '../types';
import { safeText } from '../utils/safeRender';

interface CognitiveDiscoveryPanelProps {
  project: CompleteStoryProject;
  onUpdateProject: (updated: CompleteStoryProject) => void;
  isGenerating: boolean;
  setIsGenerating: (generating: boolean) => void;
}

export const CognitiveDiscoveryPanel: React.FC<CognitiveDiscoveryPanelProps> = ({
  project,
  onUpdateProject,
  isGenerating,
  setIsGenerating
}) => {
  const [selectedSceneId, setSelectedSceneId] = useState<string>(
    project.scenes[0]?.id || ''
  );
  const [activeTab, setActiveTab] = useState<'dual_memory' | 'discovery' | 'opportunity' | 'momentum'>('dual_memory');

  const currentScene = project.scenes.find((s) => s.id === selectedSceneId) || project.scenes[0];
  const currentDraft = currentScene ? project.proseDrafts[currentScene.id] : undefined;
  const currentDiscovery = currentScene ? project.narrativeDiscoveries?.[currentScene.id] : undefined;
  const currentOpportunity = currentScene ? project.opportunityAnalyses?.[currentScene.id] : undefined;
  const currentMomentum = currentScene ? project.narrativeMomentumLog?.[currentScene.id] : undefined;

  // Default dual cognitive memory if none initialized yet
  const memory: DualLayerCognitiveMemory = project.cognitiveMemory || {
    authorReality: {
      objectiveTruths: [
        `${project.characters[0]?.name || 'Seo Haneul'} possesses Six Spiritual Hearts but cannot cultivate qi`,
        `Grand Inquisitor Cheon seeks rare vitality anomalies to extend his waning lifespan`,
        `The Sarangwon lineage seal conceals ancient Murim court secrets`
      ],
      canonTimeline: [
        `Year 0: Transmigration into Murim`,
        `Year 1: Establishing Pine Mist Teahouse at Sarangwon`,
        `Chapter 1: Seo Haneul conceals the contraband cipher from the shadow inquisitors`
      ],
      hiddenMotives: [
        { characterName: 'Grand Inquisitor Cheon', trueIntention: 'Extract rare vitality anomalies for longevity' },
        { characterName: project.characters[1]?.name || 'Baek Yul', trueIntention: 'Protect Seo Haneul at all personal costs' }
      ],
      worldRules: project.world?.socialRules || ['No weapons drawn inside the teahouse threshold', 'Shadow inquisitors carry dark silk passes']
    },
    readerReality: {
      currentAssumptions: [
        `${project.characters[0]?.name || 'Seo Haneul'} is an ordinary teahouse master without martial energy`,
        `Grand Inquisitor Cheon is conducting routine sect inspections`
      ],
      openMysteries: [
        `What is the origin of Seo Haneul's Six Spiritual Hearts?`,
        `Why did Baek Yul risk his clan oath to protect Sarangwon?`
      ],
      falseBeliefs: [
        `Seo Haneul can be easily subdued by ordinary martial force`,
        `The teahouse is an ordinary commercial business`
      ],
      emotionalExpectations: [
        `Expecting deep slow-burn BL trust to build as the inquisitors close in`
      ]
    }
  };

  const handleRunDiscovery = async () => {
    if (!currentScene || !currentDraft) return;
    setIsGenerating(true);
    try {
      const res = await fetch('/api/agent/discover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scene: currentScene, draft: currentDraft, project })
      });
      if (res.ok) {
        const data = await res.json();
        const updatedDiscoveries = {
          ...(project.narrativeDiscoveries || {}),
          [currentScene.id]: data.discovery
        };
        const updatedCompleted = project.completedPhases.includes('discovery')
          ? project.completedPhases
          : [...project.completedPhases, 'discovery' as const];

        onUpdateProject({
          ...project,
          narrativeDiscoveries: updatedDiscoveries,
          completedPhases: updatedCompleted,
          activePhase: 'opportunity'
        });
      }
    } catch (err) {
      console.error('Failed to run discovery agent', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRunOpportunity = async () => {
    if (!currentScene || !currentDiscovery) return;
    setIsGenerating(true);
    try {
      const res = await fetch('/api/agent/opportunity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scene: currentScene, discovery: currentDiscovery, project })
      });
      if (res.ok) {
        const data = await res.json();
        const updatedOpportunities = {
          ...(project.opportunityAnalyses || {}),
          [currentScene.id]: data.opportunity
        };
        const updatedCompleted = project.completedPhases.includes('opportunity')
          ? project.completedPhases
          : [...project.completedPhases, 'opportunity' as const];

        onUpdateProject({
          ...project,
          opportunityAnalyses: updatedOpportunities,
          completedPhases: updatedCompleted
        });
      }
    } catch (err) {
      console.error('Failed to run opportunity agent', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRunCognitiveMemoryUpdate = async () => {
    if (!currentScene || !currentDraft) return;
    setIsGenerating(true);
    try {
      const res = await fetch('/api/agent/cognitive-memory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scene: currentScene, draft: currentDraft, project })
      });
      if (res.ok) {
        const data = await res.json();
        const updatedMomentum = {
          ...(project.narrativeMomentumLog || {}),
          [currentScene.id]: data.momentum
        };
        onUpdateProject({
          ...project,
          cognitiveMemory: data.cognitiveMemory,
          narrativeMomentumLog: updatedMomentum
        });
      }
    } catch (err) {
      console.error('Failed to update cognitive memory', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const applyStoryBiblePatch = (patchSummary: string) => {
    const newLog = [
      ...(project.evolutionLog || []),
      {
        id: `log_${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        triggerSceneTitle: currentScene.title,
        category: 'Bible Evolution',
        summary: patchSummary
      }
    ];

    onUpdateProject({
      ...project,
      evolutionLog: newLog
    });
  };

  return (
    <div className="space-y-6 text-slate-200">
      {/* Header Banner */}
      <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 px-2.5 py-0.5 rounded font-mono">
                EXPLORER BRAIN ↕ DESIGNER BRAIN DUAL LOOP
              </span>
              <span className="text-[10px] font-mono text-slate-400 uppercase">
                Dynamic Bible Evolution Engine
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight mt-1 flex items-center space-x-2">
              <span>Cognitive Discovery & Dual-Reality Memory</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl">
              Humans do not write linearly from a static spec. They oscillate between <strong>Designer Brain</strong> (planning structure) and <strong>Explorer Brain</strong> (discovering unscripted truths, chemistry, motifs, and separating Author Objective Truth from Reader Perceived Reality).
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              id="btn-update-cognitive-memory"
              onClick={handleRunCognitiveMemoryUpdate}
              disabled={isGenerating || !currentDraft}
              className="flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-800/60 rounded-lg transition-all disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>Update Dual Memory</span>
            </button>
          </div>
        </div>

        {/* Scene Selection Bar */}
        <div className="mt-4 pt-4 border-t border-[#27272A] flex items-center justify-between overflow-x-auto pb-1 gap-2">
          <div className="flex items-center space-x-2 shrink-0">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
              Active Scene:
            </span>
            {project.scenes.map((sc) => {
              const hasDraft = !!project.proseDrafts[sc.id];
              const hasDisc = !!project.narrativeDiscoveries?.[sc.id];
              const isSelected = sc.id === selectedSceneId;

              return (
                <button
                  key={sc.id}
                  onClick={() => setSelectedSceneId(sc.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1.5 cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow'
                      : 'bg-[#09090B] border border-[#27272A] text-slate-400 hover:text-white'
                  }`}
                >
                  <span>Ch.{sc.chapterNumber} ({sc.title})</span>
                  {hasDisc ? (
                    <Sparkles className="w-3 h-3 text-emerald-400" />
                  ) : hasDraft ? (
                    <BookOpen className="w-3 h-3 text-indigo-400" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="flex items-center space-x-2 border-b border-[#27272A] pb-3">
        <button
          onClick={() => setActiveTab('dual_memory')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center space-x-2 ${
            activeTab === 'dual_memory'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-400 hover:text-white hover:bg-[#121214]'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Dual-Layer Memory (Author vs Reader Reality)</span>
        </button>

        <button
          onClick={() => setActiveTab('discovery')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center space-x-2 ${
            activeTab === 'discovery'
              ? 'bg-emerald-600 text-white shadow'
              : 'text-slate-400 hover:text-white hover:bg-[#121214]'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Discovery Agent (Explorer Brain)</span>
          {currentDiscovery && (
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('opportunity')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center space-x-2 ${
            activeTab === 'opportunity'
              ? 'bg-amber-600 text-white shadow'
              : 'text-slate-400 hover:text-white hover:bg-[#121214]'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Opportunity & Callback Evaluator</span>
          {currentOpportunity && (
            <span className="w-2 h-2 rounded-full bg-amber-400" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('momentum')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center space-x-2 ${
            activeTab === 'momentum'
              ? 'bg-purple-600 text-white shadow'
              : 'text-slate-400 hover:text-white hover:bg-[#121214]'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Narrative Momentum Engine</span>
        </button>
      </div>

      {/* Tab 1: Dual-Layer Cognitive Memory */}
      {activeTab === 'dual_memory' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Author Reality Column */}
          <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-indigo-950 border border-indigo-800 text-indigo-400">
                  <Eye className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                    AUTHOR REALITY (Objective Canon)
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Everything objectively true in the universe (real history, hidden motives, canon timeline, absolute rules).
                  </p>
                </div>
              </div>
            </div>

            {/* Objective Truths */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider font-mono flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Canonical Objective Truths</span>
              </span>
              <div className="space-y-1.5">
                {memory.authorReality.objectiveTruths.map((truth, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-lg bg-[#09090B] border border-[#27272A] text-xs text-slate-300 flex items-start space-x-2"
                  >
                    <span className="text-indigo-400 font-mono text-[10px] mt-0.5">#{i + 1}</span>
                    <span>{safeText(truth)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hidden Motives */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider font-mono flex items-center space-x-1">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Hidden Character Motives (Unspoken Canon)</span>
              </span>
              <div className="space-y-1.5">
                {memory.authorReality.hiddenMotives.map((m, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-lg bg-[#09090B] border border-[#27272A] text-xs text-slate-300"
                  >
                    <span className="font-bold text-white font-mono">{m.characterName}: </span>
                    <span className="text-slate-300">{safeText(m.trueIntention)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Canon Timeline */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider font-mono flex items-center space-x-1">
                <GitCommit className="w-3.5 h-3.5" />
                <span>Confirmed Canon Timeline</span>
              </span>
              <div className="space-y-1">
                {memory.authorReality.canonTimeline.map((t, i) => (
                  <div key={i} className="text-xs text-slate-400 font-mono bg-[#09090B] px-3 py-1.5 rounded border border-[#27272A]">
                    {safeText(t)}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reader Reality Column */}
          <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-400">
                  <Brain className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                    READER REALITY (Perceived Experience)
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    What the reader currently assumes, false beliefs held, open mysteries, and emotional expectations.
                  </p>
                </div>
              </div>
            </div>

            {/* Current Assumptions */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider font-mono flex items-center space-x-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Current Reader Assumptions</span>
              </span>
              <div className="space-y-1.5">
                {memory.readerReality.currentAssumptions.map((ass, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-lg bg-[#09090B] border border-[#27272A] text-xs text-slate-300 flex items-start space-x-2"
                  >
                    <span className="text-emerald-400 font-mono text-[10px] mt-0.5">A{i + 1}</span>
                    <span>{safeText(ass)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Open Mysteries */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider font-mono flex items-center space-x-1">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Open Reader Mysteries</span>
              </span>
              <div className="space-y-1.5">
                {memory.readerReality.openMysteries.map((mys, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-lg bg-[#09090B] border border-indigo-900/40 text-xs text-indigo-200"
                  >
                    <span className="font-mono text-[10px] text-indigo-400 font-bold mr-1">?</span>
                    <span>{safeText(mys)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* False Beliefs & Expectations */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold text-red-400 uppercase tracking-wider font-mono flex items-center space-x-1">
                <Flame className="w-3.5 h-3.5" />
                <span>Active False Beliefs (Dramatic Irony Engine)</span>
              </span>
              <div className="space-y-1.5">
                {memory.readerReality.falseBeliefs.map((fb, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-lg bg-red-950/20 border border-red-900/40 text-xs text-red-300"
                  >
                    <span className="font-bold text-red-400">Misconception: </span>
                    <span>{safeText(fb)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Discovery Agent */}
      {activeTab === 'discovery' && (
        <div className="space-y-5">
          {/* Action Callout if missing discovery */}
          {!currentDiscovery ? (
            <div className="bg-[#121214] border border-[#27272A] rounded-xl p-8 text-center space-y-4">
              <div className="inline-p-3 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 p-3">
                <Compass className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-white">
                Run Discovery Agent on Chapter {currentScene.chapterNumber}: "{currentScene.title}"
              </h3>
              <p className="text-xs text-slate-400 max-w-xl mx-auto">
                {currentDraft
                  ? 'The Explorer Brain will read your generated prose to detect unscripted emotional truths, unexpected chemistry, emerging symbolic motifs, and subtext.'
                  : 'Please generate a prose draft for this scene first before running the Discovery Agent.'}
              </p>
              {currentDraft && (
                <button
                  id="btn-run-discovery-agent"
                  onClick={handleRunDiscovery}
                  disabled={isGenerating}
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow-lg transition-all disabled:opacity-50 cursor-pointer flex items-center space-x-2 mx-auto"
                >
                  <Compass className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                  <span>Execute Narrative Discovery</span>
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">
                    Discovered Narrative Elements (Chapter {currentScene.chapterNumber})
                  </h3>
                  <p className="text-xs text-slate-400">
                    Organic developments uncovered during prose simulation
                  </p>
                </div>
                <button
                  onClick={handleRunDiscovery}
                  disabled={isGenerating}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-300 bg-[#121214] hover:bg-[#18181b] border border-[#27272A] rounded-lg transition-colors flex items-center space-x-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Re-examine Draft</span>
                </button>
              </div>

              {/* Grid of Discoveries */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Discovered Truths */}
                <div className="bg-[#121214] border border-[#27272A] rounded-xl p-4 space-y-3">
                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Unscripted Discovered Truths</span>
                  </h4>
                  <div className="space-y-2">
                    {currentDiscovery.discoveredTruths.map((t, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-[#09090B] border border-[#27272A] text-xs text-slate-200">
                        {safeText(t)}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Unexpected Chemistry */}
                <div className="bg-[#121214] border border-[#27272A] rounded-xl p-4 space-y-3">
                  <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
                    <Zap className="w-4 h-4" />
                    <span>Unexpected Character Chemistry</span>
                  </h4>
                  <div className="space-y-2">
                    {currentDiscovery.unexpectedChemistry.map((c, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-[#09090B] border border-[#27272A] text-xs space-y-1">
                        <div className="font-bold text-indigo-300 font-mono">
                          {Array.isArray(c.characters) ? c.characters.join(' & ') : safeText(c.characters)}
                        </div>
                        <p className="text-slate-300 text-[11px]">{safeText(c.description)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Emerging Motifs */}
                <div className="bg-[#121214] border border-[#27272A] rounded-xl p-4 space-y-3">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>Emerging Sensory Motifs</span>
                  </h4>
                  <div className="space-y-2">
                    {currentDiscovery.emergingMotifs.map((m, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-[#09090B] border border-[#27272A] text-xs space-y-1">
                        <div className="font-bold text-amber-300 font-mono">
                          {safeText(m.motifName)} <span className="text-slate-500 text-[10px]">({safeText(m.visualOrSensoryForm)})</span>
                        </div>
                        <p className="text-slate-300 text-[11px]">{safeText(m.potentialMeaning)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Unscripted Subtext */}
                <div className="bg-[#121214] border border-[#27272A] rounded-xl p-4 space-y-3">
                  <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider font-mono flex items-center space-x-1.5">
                    <Layers className="w-4 h-4" />
                    <span>Unscripted Scene Subtext</span>
                  </h4>
                  <div className="space-y-2">
                    {currentDiscovery.unscriptedSubtext.map((sub, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-[#09090B] border border-[#27272A] text-xs text-slate-300">
                        {safeText(sub)}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Opportunity Agent */}
      {activeTab === 'opportunity' && (
        <div className="space-y-5">
          {!currentOpportunity ? (
            <div className="bg-[#121214] border border-[#27272A] rounded-xl p-8 text-center space-y-4">
              <div className="inline-p-3 rounded-full bg-amber-950 border border-amber-800 text-amber-400 p-3">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-white">
                Evaluate Opportunities & Callbacks
              </h3>
              <p className="text-xs text-slate-400 max-w-xl mx-auto">
                {currentDiscovery
                  ? 'The Opportunity Agent will transform raw scene discoveries into future callbacks, thematic deepenings, and Story Bible patches.'
                  : 'Run the Discovery Agent first to feed raw observations into the Opportunity Agent.'}
              </p>
              {currentDiscovery && (
                <button
                  id="btn-run-opportunity-agent"
                  onClick={handleRunOpportunity}
                  disabled={isGenerating}
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-500 rounded-lg shadow-lg transition-all disabled:opacity-50 cursor-pointer flex items-center space-x-2 mx-auto"
                >
                  <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                  <span>Evaluate Opportunities</span>
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Key Observations */}
              <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-4">
                <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider font-mono">
                  What Became More Interesting Than Expected?
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentOpportunity.keyObservations.map((obs, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-[#09090B] border border-[#27272A] text-xs text-slate-200 flex items-start space-x-2">
                      <span className="text-amber-400 font-mono text-[10px] mt-0.5">#{idx + 1}</span>
                      <span>{safeText(obs)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Callbacks */}
              <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-4">
                <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-wider font-mono">
                  Recommended Callbacks & Echoes for Climax Beats
                </h4>
                <div className="space-y-2">
                  {currentOpportunity.recommendedCallbacks.map((cb, idx) => (
                    <div key={idx} className="p-3.5 rounded-lg bg-[#09090B] border border-indigo-900/40 text-xs flex items-center justify-between">
                      <div>
                        <span className="text-indigo-400 font-bold font-mono uppercase text-[10px]">
                          Target: {safeText(cb.targetSceneOrBeat)}
                        </span>
                        <p className="text-slate-200 mt-1">{safeText(cb.callbackIdea)}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-indigo-400 shrink-0 ml-3" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Story Bible Patches */}
              <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-wider font-mono">
                    Suggested Story Bible Patches (Dynamic Bible Evolution)
                  </h4>
                  <span className="text-[10px] text-slate-500 font-mono">
                    Click "Apply Patch" to record evolution
                  </span>
                </div>
                <div className="space-y-2.5">
                  {currentOpportunity.suggestedStoryBibleUpdates.map((patch, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg bg-[#09090B] border border-emerald-900/40 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/60 uppercase font-mono text-[9px] font-bold">
                          {safeText(patch.category)}
                        </span>
                        <p className="text-white font-semibold mt-1">{safeText(patch.updateSummary)}</p>
                        <p className="text-slate-400 text-[11px] mt-0.5 font-mono">{safeText(patch.patchAction)}</p>
                      </div>
                      <button
                        onClick={() => applyStoryBiblePatch(safeText(patch.updateSummary))}
                        className="px-3 py-1.5 text-[11px] font-semibold text-emerald-300 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-800/80 rounded transition-colors shrink-0 flex items-center space-x-1 cursor-pointer"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                        <span>Apply Patch</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Narrative Momentum */}
      {activeTab === 'momentum' && (
        <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-5">
          <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Narrative Momentum Metrics (Chapter {currentScene.chapterNumber})
              </h3>
              <p className="text-xs text-slate-400">
                A scene moves the story only if curiosity advances (Questions Raised vs Questions Answered).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Questions Raised */}
            <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] space-y-2">
              <span className="text-xs font-bold text-indigo-400 uppercase font-mono">
                Questions Raised (Curiosity +)
              </span>
              <div className="space-y-1">
                {(currentMomentum?.questionsRaised || [
                  `Why did the tea leaves leave an obsidian residue?`,
                  `What past connection exists between the guest and Haneul?`
                ]).map((q, idx) => (
                  <div key={idx} className="text-xs text-slate-300 font-mono bg-[#121214] p-2.5 rounded border border-[#27272A]">
                    ? {q}
                  </div>
                ))}
              </div>
            </div>

            {/* Questions Answered */}
            <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase font-mono">
                Questions Answered (Resolution +)
              </span>
              <div className="space-y-1">
                {(currentMomentum?.questionsAnswered || [
                  `Confirmed Haneul's body rejects standard poisons.`
                ]).map((q, idx) => (
                  <div key={idx} className="text-xs text-slate-300 font-mono bg-[#121214] p-2.5 rounded border border-[#27272A]">
                    ✓ {q}
                  </div>
                ))}
              </div>
            </div>

            {/* Relationships Changed */}
            <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] space-y-2">
              <span className="text-xs font-bold text-amber-400 uppercase font-mono">
                Relationships Changed
              </span>
              <div className="space-y-1">
                {(currentMomentum?.relationshipsChanged || [
                  { characters: 'Haneul & Baeyul', change: 'Trust lowered (-15), Caution heightened (+25)' }
                ]).map((r, idx) => (
                  <div key={idx} className="text-xs text-slate-300 font-mono bg-[#121214] p-2.5 rounded border border-[#27272A]">
                    <strong className="text-white">{r.characters}: </strong> {r.change}
                  </div>
                ))}
              </div>
            </div>

            {/* World Understanding Changed */}
            <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] space-y-2">
              <span className="text-xs font-bold text-purple-400 uppercase font-mono">
                World Understanding Shifted
              </span>
              <div className="space-y-1">
                {(currentMomentum?.worldUnderstandingChanged || [
                  `Black Iron weapons inhibit natural spiritual regeneration in the Valley.`
                ]).map((w, idx) => (
                  <div key={idx} className="text-xs text-slate-300 font-mono bg-[#121214] p-2.5 rounded border border-[#27272A]">
                    ⚡ {w}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
