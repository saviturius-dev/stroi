import { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { PipelineTracker, PIPELINE_AGENTS } from './components/PipelineTracker';
import { AgentView } from './components/AgentView';
import { StoryBibleView } from './components/StoryBibleView';
import { ProseWorkspace } from './components/ProseWorkspace';
import { CognitiveDiscoveryPanel } from './components/CognitiveDiscoveryPanel';
import { StoryOperatingSystemView } from './components/StoryOperatingSystemView';
import { WorldModelDashboard } from './components/WorldModelDashboard';
import { OverseerCommitteeView } from './components/OverseerCommitteeView';
import { ReaderCommunityView } from './components/ReaderCommunityView';
import { StoryOrganismDashboard } from './components/StoryOrganismDashboard';
import { TopologicalResonanceLoom } from './components/TopologicalResonanceLoom';
import { HologramGeneticBus } from './components/HologramGeneticBus';
import { PresetSelectorModal } from './components/PresetSelectorModal';
import { ExportModal } from './components/ExportModal';
import { ResetRewardModal } from './components/ResetRewardModal';
import { auditAndPerformFactoryReset, ResetPurgeAudit } from './utils/factoryResetAuditor';
import { STORY_PRESETS } from './data/presets';
import { createInitialProject, DEFAULT_BLANK_SEED } from './utils/projectInitializer';
import {
  AgentPhaseId,
  CompleteStoryProject,
  StorySeed,
  SceneSpec,
  ProseDraft,
  ReaderSimulationResult,
  NarrativeDiscoveryResult
} from './types';
import { RefreshCw, Play, Square, Sparkles, BookOpen } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'papyrus_story_project_data';

const loadInitialProject = (): CompleteStoryProject => {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed && parsed.id && parsed.seed) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Failed to load project from localStorage:', e);
  }
  return createInitialProject();
};

export default function App() {
  const [project, setProject] = useState<CompleteStoryProject>(loadInitialProject);
  const [activePhase, setActivePhase] = useState<AgentPhaseId>('seed');
  const [activeView, setActiveView] = useState<'pipeline' | 'bible' | 'prose' | 'discovery' | 'os' | 'world_model' | 'overseer' | 'reader_community' | 'organism' | 'loom' | 'genome'>('genome');

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStatus, setGenerationStatus] = useState<string>('');
  const [isAutoGenerating, setIsAutoGenerating] = useState(false);

  const [isPresetModalOpen, setIsPresetModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [resetAudit, setResetAudit] = useState<ResetPurgeAudit | null>(null);

  const isAutoGeneratingRef = useRef(false);
  const projectRef = useRef(project);
  const generationRunIdRef = useRef(0);

  const abortControllerRef = useRef<AbortController | null>(null);
  const activeTimeoutsRef = useRef<Set<NodeJS.Timeout>>(new Set());

  const AUTO_GENERATION_MAX_CHAPTERS = 200;

  const applyProjectUpdate = (updater: CompleteStoryProject | ((prev: CompleteStoryProject) => CompleteStoryProject)) => {
    setProject((prev) => {
      const nextProject = typeof updater === 'function' ? updater(prev) : updater;
      projectRef.current = nextProject;
      return nextProject;
    });
  };

  const setTrackedTimeout = (fn: () => void, delay: number): NodeJS.Timeout => {
    const timer = setTimeout(() => {
      activeTimeoutsRef.current.delete(timer);
      fn();
    }, delay);
    activeTimeoutsRef.current.add(timer);
    return timer;
  };

  const clearAllTimeouts = () => {
    activeTimeoutsRef.current.forEach((t) => clearTimeout(t));
    activeTimeoutsRef.current.clear();
  };

  useEffect(() => {
    projectRef.current = project;
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(project));
    } catch (err) {
      console.warn('Failed to save project to localStorage:', err);
    }
  }, [project]);

  // Automatically initiate autonomous continuous story generation on app load
  useEffect(() => {
    const timer = setTrackedTimeout(() => {
      if (!isAutoGeneratingRef.current) {
        isAutoGeneratingRef.current = true;
        setIsAutoGenerating(true);
        runAutoGenerationStep();
      }
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const postApiJson = async (url: string, body: any) => {
    if (!abortControllerRef.current) {
      abortControllerRef.current = new AbortController();
    }
    const signal = abortControllerRef.current.signal;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal
    });

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      const text = await res.text();
      throw new Error(`Server API returned non-JSON (${res.status}): ${text.slice(0, 120)}`);
    }

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `API request to ${url} failed (${res.status})`);
    }
    return data;
  };

  // Main Automated Generation Step Loop
  const runAutoGenerationStep = async (overrideProject?: CompleteStoryProject) => {
    const runId = generationRunIdRef.current;
    if (!isAutoGeneratingRef.current) return;

    let currentProj = overrideProject || projectRef.current;

    if (Object.keys(currentProj.proseDrafts || {}).length >= AUTO_GENERATION_MAX_CHAPTERS) {
      isAutoGeneratingRef.current = false;
      setIsAutoGenerating(false);
      setGenerationStatus('Auto generation reached the chapter cap and was paused.');
      return;
    }

    // Check Supervisor Forced Rest Protocol
    if (currentProj.readerCommunityState?.isRestForced) {
      setIsAutoGenerating(false);
      isAutoGeneratingRef.current = false;
      setGenerationStatus('FORCED REST ACTIVATED: Auto-generation paused by Reader Community Supervisor.');
      return;
    }

    setIsGenerating(true);

    try {
      // 1. Check if Bible phases are complete
      const requiredPhases: AgentPhaseId[] = ['character', 'conflict', 'world', 'plot', 'structure', 'pov', 'texture', 'theme', 'scene_planning'];
      const isBibleComplete = requiredPhases.every((p) => currentProj.completedPhases.includes(p));

      if (!isBibleComplete) {
        setGenerationStatus('Auto Pipeline: Generating Story Bible (Characters, World, Plot, Theme, Scenes)...');
        const data = await postApiJson('/api/agent/full-pipeline', {
          rawInput: {
            genre: currentProj.seed.genre,
            ideaText: currentProj.seed.storyPremise
          }
        });

        currentProj = data.project;
        applyProjectUpdate(currentProj);
      }

      // 2. Atomic Server-Authoritative Chapter Evolution
      const targetScene = currentProj.scenes.find((s) => !currentProj.proseDrafts[s.id]);
      const chapterLabel = targetScene ? `Chapter ${targetScene.chapterNumber}: "${targetScene.title}"` : 'Next Chapter';
      setGenerationStatus(`Quantum Kernel: Evolving ${chapterLabel} (Planning, Dramaturgical Simulation, Cognitive Discovery, Reader Audit)...`);

      const evolveData = await postApiJson('/api/agent/evolve-chapter', {
        project: currentProj,
        targetSceneId: targetScene?.id
      });

      if (evolveData.project) {
        currentProj = evolveData.project;
        applyProjectUpdate(currentProj);
      }

      // Switch view to prose so user sees live output
      setActiveView('prose');

    } catch (err: any) {
      console.error('Auto generation loop error:', err);
      setGenerationStatus(`Auto-Gen Transient Error: ${err.message || 'Network timeout'}. Retrying in 3s...`);
      // Keep auto-generating active so temporary model hiccups auto-recover
    } finally {
      setIsGenerating(false);

      if (isAutoGeneratingRef.current && generationRunIdRef.current === runId) {
        setTrackedTimeout(() => {
          runAutoGenerationStep();
        }, 1500);
      } else {
        setGenerationStatus('');
      }
    }
  };

  const handleToggleAutoGeneration = () => {
    if (isAutoGenerating) {
      generationRunIdRef.current += 1;
      isAutoGeneratingRef.current = false;
      clearAllTimeouts();
      setIsAutoGenerating(false);
      setGenerationStatus('Auto Generation Paused.');
    } else {
      generationRunIdRef.current += 1;
      isAutoGeneratingRef.current = true;
      clearAllTimeouts();
      setIsAutoGenerating(true);
      runAutoGenerationStep();
    }
  };

  // Update specific field in project
  const handleUpdateProjectField = (field: keyof CompleteStoryProject, value: any) => {
    applyProjectUpdate((prev) => ({ ...prev, [field]: value, updatedAt: new Date().toISOString() }));
  };

  // Run a single agent
  const handleRunAgent = async (phaseId: AgentPhaseId, customRawInput?: any) => {
    setIsGenerating(true);
    const agentMeta = PIPELINE_AGENTS.find((a) => a.id === phaseId);
    setGenerationStatus(`Running ${agentMeta?.name || phaseId} Specialist Agent...`);

    try {
      const res = await fetch('/api/agent/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phaseId,
          project,
          rawInput: customRawInput
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Agent execution failed');

      const result = data.result;

      applyProjectUpdate((prev) => {
        const newCompleted = Array.from(new Set([...prev.completedPhases, phaseId]));
        const updated = { ...prev, completedPhases: newCompleted, updatedAt: new Date().toISOString() };

        switch (phaseId) {
          case 'seed':
            updated.seed = result;
            break;
          case 'character':
            updated.characters = result;
            break;
          case 'conflict':
            updated.conflict = result;
            break;
          case 'antagonist':
            updated.antagonist = result;
            break;
          case 'world':
            updated.world = result;
            break;
          case 'plot':
            updated.beats = result;
            break;
          case 'structure':
            updated.structure = result;
            break;
          case 'pov':
            updated.pov = result;
            break;
          case 'texture':
            updated.texture = result;
            break;
          case 'theme':
            updated.theme = result;
            break;
          case 'scene_planning':
            updated.scenes = result;
            break;
        }
        return updated;
      });
    } catch (err: any) {
      alert(`Error running agent: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setGenerationStatus('');
    }
  };

  // Run full pipeline
  const handleRunFullPipeline = async () => {
    setIsGenerating(true);
    setGenerationStatus('Full Writers\' Room Pipeline in Progress (Character, Conflict, World, Plot, POV, Theme)...');

    try {
      const res = await fetch('/api/agent/full-pipeline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawInput: {
            genre: project.seed.genre,
            ideaText: project.seed.storyPremise
          }
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Pipeline execution failed');

      applyProjectUpdate(data.project);
      setActiveView('bible');
    } catch (err: any) {
      alert(`Error running pipeline: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setGenerationStatus('');
    }
  };

  // Generate Prose for a scene
  const handleGenerateProse = async (scene: SceneSpec) => {
    setIsGenerating(true);
    setGenerationStatus(`Narrative Stylist Agent generating Chapter ${scene.chapterNumber} prose...`);

    try {
      const res = await fetch('/api/agent/generate-prose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scene, project })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Prose generation failed');

      const draft: ProseDraft = data.draft;

      let updatedProj = {
        ...project,
        worldModel: data.worldModel || project.worldModel,
        fourLayerState: data.fourLayerState || project.fourLayerState,
        proseDrafts: {
          ...project.proseDrafts,
          [scene.id]: draft
        }
      };

      applyProjectUpdate(updatedProj);

      // Post-hoc feedback loop: update simulation OS and cognitive memory
      try {
        setGenerationStatus(`Reflection Engine updating state for Chapter ${scene.chapterNumber}...`);
        const reflRes = await postApiJson('/api/agent/reflection', { scene, draft, project: updatedProj });
        if (reflRes.simulationOS) {
          updatedProj = { ...updatedProj, simulationOS: reflRes.simulationOS };
        }
        const memRes = await postApiJson('/api/agent/cognitive-memory', { scene, draft, project: updatedProj });
        if (memRes.cognitiveMemory) {
          updatedProj = { ...updatedProj, cognitiveMemory: memRes.cognitiveMemory };
        }
        applyProjectUpdate(updatedProj);
      } catch (postErr) {
        console.warn('Post-hoc feedback loop failed in single generate:', postErr);
      }

    } catch (err: any) {
      alert(`Error generating prose: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setGenerationStatus('');
    }
  };

  // Simulate Reader Committee
  const handleSimulateReaders = async (scene: SceneSpec, draft: ProseDraft) => {
    setIsGenerating(true);
    setGenerationStatus('Simulating Reader Committee (Casual, Literature, Fan, Editor)...');

    try {
      const res = await fetch('/api/agent/simulate-readers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scene, draft, project })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Reader simulation failed');

      const simulation: ReaderSimulationResult = data.simulation;

      applyProjectUpdate((prev) => ({
        ...prev,
        readerSimulations: {
          ...prev.readerSimulations,
          [scene.id]: simulation
        }
      }));
    } catch (err: any) {
      alert(`Error running reader simulation: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setGenerationStatus('');
    }
  };

  // Run Revision
  const handleReviseProse = async (scene: SceneSpec, draft: ProseDraft, feedback: ReaderSimulationResult) => {
    setIsGenerating(true);
    setGenerationStatus('Revision Agent synthesizing feedback & rewriting chapter draft...');

    try {
      const res = await fetch('/api/agent/revise', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scene, draft, feedback, project })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Revision failed');

      const revision = data.revision;

      applyProjectUpdate((prev) => ({
        ...prev,
        revisions: {
          ...prev.revisions,
          [scene.id]: revision
        }
      }));
    } catch (err: any) {
      alert(`Error running revision: ${err.message}`);
    } finally {
      setIsGenerating(false);
      setGenerationStatus('');
    }
  };

  // Accept Revision
  const handleAcceptRevision = (sceneId: string, revisedContent: string) => {
    applyProjectUpdate((prev) => {
      const existing = prev.proseDrafts[sceneId];
      if (!existing) return prev;
      return {
        ...prev,
        proseDrafts: {
          ...prev.proseDrafts,
          [sceneId]: {
            ...existing,
            content: revisedContent,
            wordCount: revisedContent.split(/\s+/).filter(Boolean).length,
            updatedAt: new Date().toISOString()
          }
        },
        updatedAt: new Date().toISOString()
      };
    });
    alert('Revised draft successfully accepted into project!');
  };

  // Handle Preset Selection with Auto Generation
  const handleSelectPreset = (seed: StorySeed) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    isAutoGeneratingRef.current = false;
    setIsAutoGenerating(false);
    setIsGenerating(false);
    setGenerationStatus('');

    clearAllTimeouts();

    const newProj = createInitialProject(seed);

    generationRunIdRef.current += 1;
    applyProjectUpdate(newProj);
    setActivePhase('seed');
    setActiveView('pipeline');

    // Automatically trigger continuous story generator
    isAutoGeneratingRef.current = true;
    setIsAutoGenerating(true);
    runAutoGenerationStep(newProj);
  };

  // Reset project
  const handleResetProject = () => {
    if (confirm('Are you sure you want to reset the current story project?')) {
      handleFullReset('preset');
    }
  };

  // Full Reset & Storage Erase (TRUE HARD RESET)
  const handleFullReset = async (mode: 'blank' | 'preset' = 'blank') => {
    // Audit before wiping data to reward the user for deleted information
    const audit = auditAndPerformFactoryReset(projectRef.current || project, LOCAL_STORAGE_KEY);

    // 1. Immediately abort active network calls & halt loops
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    isAutoGeneratingRef.current = false;
    setIsAutoGenerating(false);
    setIsGenerating(false);
    setGenerationStatus('');

    clearAllTimeouts();

    // 2. Clear all browser storage caches & reset server API key pools/caches
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      localStorage.clear();
      sessionStorage.clear();

      if (typeof window !== 'undefined' && 'indexedDB' in window && window.indexedDB?.databases) {
        try {
          const dbs = await window.indexedDB.databases();
          for (const db of dbs) {
            if (db.name) window.indexedDB.deleteDatabase(db.name);
          }
        } catch (e) { }
      }

      await fetch('/api/agent/reset-keys', { method: 'POST' }).catch((err) =>
        console.warn('Failed to reset server key pools:', err)
      );
    } catch (err) {
      console.warn('Error clearing storage caches:', err);
    }

    // 3. Create fresh blank canvas or preset via single source of truth function
    const targetSeed = mode === 'preset' ? STORY_PRESETS[0].seed : DEFAULT_BLANK_SEED;
    const freshProject = createInitialProject(targetSeed);

    generationRunIdRef.current += 1;
    applyProjectUpdate(freshProject);
    setActivePhase('seed');
    setActiveView('pipeline');
    setIsPresetModalOpen(false);
    setIsExportModalOpen(false);
    setResetAudit(audit);
  };

  const totalChaptersGenerated = Object.keys(project.proseDrafts || {}).length;
  const totalWordsGenerated = Object.values(project.proseDrafts || {}).reduce(
    (acc, draft) => acc + (draft.wordCount || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#09090B] text-slate-400 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <Header
        project={project}
        onOpenPresetModal={() => setIsPresetModalOpen(true)}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onResetProject={handleResetProject}
        onFullReset={handleFullReset}
        isGenerating={isGenerating}
        isAutoGenerating={isAutoGenerating}
        onToggleAutoGeneration={handleToggleAutoGeneration}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {/* Main Container */}
      <main className="grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Automated Generation Banner */}
        {isAutoGenerating && (
          <div className="bg-[#121214] border border-amber-500/40 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_0_30px_rgba(245,158,11,0.1)] relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="flex items-center space-x-3.5 z-10">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
                <RefreshCw className="w-5 h-5 text-amber-400 animate-spin" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800/60 font-mono">
                    Automated Continuous Generator Active
                  </span>
                  <span className="text-xs text-slate-400">
                    Chapters Generated: <strong className="text-white font-mono">{totalChaptersGenerated}</strong> / 200+
                  </span>
                </div>
                <p className="text-xs font-semibold text-white mt-1">
                  {generationStatus || 'Engine active... writing prose & updating simulation OS'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 z-10 shrink-0">
              <div className="text-right hidden sm:block">
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Total Word Count</div>
                <div className="text-sm font-bold text-emerald-400 font-mono">{totalWordsGenerated.toLocaleString()} words</div>
              </div>
              <button
                onClick={handleToggleAutoGeneration}
                className="flex items-center space-x-2 px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 rounded-xl border border-amber-500/50 text-xs font-bold uppercase tracking-wider transition-all"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>Pause Generation</span>
              </button>
            </div>
          </div>
        )}

        {/* Regular Loading Banner when not in auto mode */}
        {!isAutoGenerating && isGenerating && (
          <div className="bg-[#121214] border border-indigo-500/40 rounded-xl p-4 flex items-center space-x-3 shadow-lg animate-pulse">
            <RefreshCw className="w-5 h-5 text-indigo-400 animate-spin" />
            <span className="text-xs font-medium text-indigo-300 tracking-wide">{generationStatus}</span>
          </div>
        )}

        {/* View Switcher */}
        {activeView === 'pipeline' && (
          <div className="space-y-6">
            <PipelineTracker
              project={project}
              activePhase={activePhase}
              onSelectPhase={setActivePhase}
              onRunCurrentAgent={() => handleRunAgent(activePhase)}
              onRunFullPipeline={handleRunFullPipeline}
              isGenerating={isGenerating}
            />

            <AgentView
              project={project}
              activePhase={activePhase}
              onRunAgent={handleRunAgent}
              onUpdateProjectField={handleUpdateProjectField}
              isGenerating={isGenerating}
            />
          </div>
        )}

        {activeView === 'bible' && (
          <StoryBibleView project={project} />
        )}

        {activeView === 'prose' && (
          <ProseWorkspace
            project={project}
            onGenerateProse={handleGenerateProse}
            onSimulateReaders={handleSimulateReaders}
            onReviseProse={handleReviseProse}
            onAcceptRevision={handleAcceptRevision}
            onRestartProject={handleResetProject}
            isGenerating={isGenerating}
          />
        )}

        {activeView === 'discovery' && (
          <CognitiveDiscoveryPanel
            project={project}
            onUpdateProject={setProject}
            isGenerating={isGenerating}
            setIsGenerating={setIsGenerating}
          />
        )}

        {activeView === 'os' && (
          <StoryOperatingSystemView
            project={project}
            onUpdateProject={setProject}
            isGenerating={isGenerating}
            setIsGenerating={setIsGenerating}
          />
        )}

        {activeView === 'world_model' && (
          <WorldModelDashboard project={project} />
        )}

        {activeView === 'overseer' && (
          <OverseerCommitteeView project={project} onUpdateProject={setProject} />
        )}

        {activeView === 'reader_community' && (
          <ReaderCommunityView project={project} onUpdateProject={setProject} />
        )}

        {activeView === 'organism' && (
          <StoryOrganismDashboard
            project={project}
            onUpdateProject={setProject}
            isGenerating={isGenerating}
            setIsGenerating={setIsGenerating}
          />
        )}

        {activeView === 'loom' && (
          <TopologicalResonanceLoom
            project={project}
            onUpdateProject={setProject}
            isGenerating={isGenerating}
            setIsGenerating={setIsGenerating}
          />
        )}

        {activeView === 'genome' && (
          <HologramGeneticBus
            project={project}
            onUpdateProject={setProject}
            isGenerating={isGenerating}
            setIsGenerating={setIsGenerating}
          />
        )}
      </main>

      {/* Bento Grid Footer Status Bar */}
      <footer className="mt-auto border-t border-[#27272A] bg-[#09090B] py-3 px-4 sm:px-8 text-[10px] uppercase tracking-widest text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex gap-4 items-center">
          <span className="text-indigo-400 font-bold">PAPYRUS OS v1.4.0</span>
          <span>•</span>
          <span className="text-slate-400">Phase: {project.completedPhases.length}/11 Active</span>
        </div>
        <div className="flex gap-4 font-mono items-center">
          <span className="text-emerald-400 font-medium">Structural Integrity: 94%</span>
          <span>•</span>
          <span className="text-white">Pipeline Ready</span>
        </div>
      </footer>

      {/* Modals */}
      <PresetSelectorModal
        isOpen={isPresetModalOpen}
        onClose={() => setIsPresetModalOpen(false)}
        onSelectPreset={handleSelectPreset}
      />

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        project={project}
      />

      <ResetRewardModal
        isOpen={!!resetAudit}
        audit={resetAudit}
        onClose={() => setResetAudit(null)}
      />
    </div>
  );
}
