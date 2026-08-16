import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import {
  Feather,
  Users,
  RefreshCw,
  Check,
  Star,
  Type as FontIcon,
  Sun,
  Moon,
  Coffee,
  Sparkles,
  ArrowRight,
  BookOpen,
  Zap,
  Globe,
  Eye,
  UserCheck,
  GitCommit,
  RotateCcw,
  Activity,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import {
  CompleteStoryProject,
  SceneSpec,
  ProseDraft,
  ReaderSimulationResult,
  RevisionResult
} from '../types';
import { NarrativeTensionChart } from './NarrativeTensionChart';
import { safeText } from '../utils/safeRender';

interface ProseWorkspaceProps {
  project: CompleteStoryProject;
  onGenerateProse: (scene: SceneSpec) => void;
  onSimulateReaders: (scene: SceneSpec, draft: ProseDraft) => void;
  onReviseProse: (scene: SceneSpec, draft: ProseDraft, feedback: ReaderSimulationResult) => void;
  onAcceptRevision: (sceneId: string, revisedDraftContent: string) => void;
  onRestartProject?: () => void;
  isGenerating: boolean;
}

export const ProseWorkspace: React.FC<ProseWorkspaceProps> = ({
  project,
  onGenerateProse,
  onSimulateReaders,
  onReviseProse,
  onAcceptRevision,
  onRestartProject,
  isGenerating
}) => {
  const scenes = project.scenes || [];
  const [selectedSceneId, setSelectedSceneId] = useState<string>(scenes[0]?.id || '');

  // Reader customization state
  const [fontFamily, setFontFamily] = useState<'serif' | 'sans'>('serif');
  const [fontSize, setFontSize] = useState<number>(16);
  const [readingTheme, setReadingTheme] = useState<'dark' | 'cream' | 'light'>('dark');

  const activeScene = scenes.find((s) => s.id === selectedSceneId) || scenes[scenes.length - 1] || scenes[0];
  const activeDraft: ProseDraft | undefined = activeScene ? project.proseDrafts[activeScene.id] : undefined;
  const activeBeatTrace = activeScene ? project.beatTraces[activeScene.id] : undefined;
  const activeSimulation: ReaderSimulationResult | undefined = activeScene ? project.readerSimulations[activeScene.id] : undefined;
  const activeRevision: RevisionResult | undefined = activeScene ? project.revisions[activeScene.id] : undefined;

  const [activeTab, setActiveTab] = useState<'prose' | 'thinking' | 'readers' | 'revision'>('prose');
  const [showTensionChart, setShowTensionChart] = useState<boolean>(true);

  if (scenes.length === 0) {
    return (
      <div className="bg-[#121214] border border-[#27272A] rounded-xl p-12 text-center space-y-4">
        <Feather className="w-12 h-12 text-indigo-400 mx-auto" />
        <h3 className="text-xl font-bold text-white uppercase tracking-wide">No Scenes Planned Yet</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Please run the Scene Planning Agent (Phase 10) in the Agent Pipeline first to break down your story plot into chapter scene specifications.
        </p>
      </div>
    );
  }

  // Theme styling calculation
  const getThemeClasses = () => {
    switch (readingTheme) {
      case 'cream':
        return 'bg-[#fbf7ee] text-[#2c2825] border-[#e8dfd1]';
      case 'light':
        return 'bg-white text-slate-900 border-slate-200';
      case 'dark':
      default:
        return 'bg-[#09090B] text-slate-100 border-[#27272A]';
    }
  };

  return (
    <div className="space-y-6">
      {/* Interactive D3 Narrative Tension Chart */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-indigo-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Interactive D3 Narrative Pacing & Chapter Tension Curve
            </h3>
          </div>
          <button
            onClick={() => setShowTensionChart(!showTensionChart)}
            className="flex items-center space-x-1.5 text-[10px] font-mono text-indigo-300 hover:text-white font-bold uppercase tracking-wider bg-indigo-950/80 hover:bg-indigo-900 px-3 py-1 rounded-lg border border-indigo-800/80 transition-all shadow-sm"
          >
            {showTensionChart ? (
              <>
                <ChevronUp className="w-3.5 h-3.5 text-indigo-400" />
                <span>Collapse Chart</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5 text-indigo-400" />
                <span>Expand D3 Chart</span>
              </>
            )}
          </button>
        </div>

        {showTensionChart && (
          <NarrativeTensionChart
            project={project}
            selectedSceneId={selectedSceneId}
            onSelectScene={(sceneId) => setSelectedSceneId(sceneId)}
          />
        )}
      </div>

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar: Scene List */}
      <div className="lg:col-span-1 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Chapter Scenes ({scenes.length})
          </h3>
          {onRestartProject && (
            <button
              onClick={onRestartProject}
              title="Restart story generation from Chapter 1"
              className="flex items-center space-x-1 text-[10px] text-rose-400 hover:text-rose-200 bg-rose-950/40 hover:bg-rose-900/60 px-2 py-0.5 rounded border border-rose-800/50 font-bold uppercase tracking-wider transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Restart Ch. 1</span>
            </button>
          )}
        </div>

        <div className="space-y-2">
          {scenes.map((scene) => {
            const hasDraft = !!project.proseDrafts[scene.id];
            const hasSim = !!project.readerSimulations[scene.id];
            const isSelected = scene.id === selectedSceneId;

            return (
              <button
                key={scene.id}
                id={`scene-select-${scene.id}`}
                onClick={() => setSelectedSceneId(scene.id)}
                className={`w-full text-left p-3 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-indigo-950/80 border-indigo-500 text-white shadow-md'
                    : 'bg-[#121214] border-[#27272A] text-slate-300 hover:bg-[#18181B] hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#09090B] text-slate-400 border border-[#27272A] font-bold">
                    CH {scene.chapterNumber}
                  </span>
                  {hasDraft && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold uppercase tracking-wider">
                      Drafted
                    </span>
                  )}
                </div>
                <p className="text-xs font-bold truncate mt-1 text-white">{scene.title}</p>
                <p className="text-[10px] text-slate-400 truncate mt-0.5">
                  POV: {scene.povCharacter} | {scene.location}
                </p>

                {hasSim && (
                  <div className="mt-2 pt-1 border-t border-[#27272A] flex items-center space-x-1 text-[10px] text-amber-300 font-bold">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>Reader Score: {project.readerSimulations[scene.id].overallScore}/10</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Workspace: Reading & Reader Committee Studio */}
      <div className="lg:col-span-3 space-y-4">
        {activeScene && (
          <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 shadow-xl space-y-5">
            {/* Top Scene Bar & Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[#27272A]">
              <div>
                <span className="text-xs text-indigo-400 font-bold uppercase tracking-wider">
                  Chapter {activeScene.chapterNumber}: {activeScene.title}
                </span>
                <p className="text-xs text-slate-400 mt-0.5">
                  Goal: {safeText(activeScene.goal)} | Conflict: {safeText(activeScene.conflict)}
                </p>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                {!activeDraft ? (
                  <button
                    id="btn-generate-scene-prose"
                    onClick={() => onGenerateProse(activeScene)}
                    disabled={isGenerating}
                    className="flex items-center space-x-2 px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-md transition-all disabled:opacity-50 uppercase tracking-wider"
                  >
                    {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Feather className="w-4 h-4" />}
                    <span>Generate Chapter Prose</span>
                  </button>
                ) : (
                  <>
                    <button
                      id="btn-re-generate-prose"
                      onClick={() => onGenerateProse(activeScene)}
                      disabled={isGenerating}
                      className="px-3 py-1.5 text-xs font-bold text-slate-300 bg-[#09090B] hover:bg-[#18181B] rounded-lg border border-[#27272A] transition-colors disabled:opacity-50 uppercase tracking-wider"
                    >
                      Re-Generate
                    </button>

                    <button
                      id="btn-simulate-readers"
                      onClick={() => {
                        setActiveTab('readers');
                        onSimulateReaders(activeScene, activeDraft);
                      }}
                      disabled={isGenerating}
                      className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-bold text-amber-300 bg-amber-950/80 hover:bg-amber-900 border border-amber-800/80 rounded-lg transition-colors disabled:opacity-50 uppercase tracking-wider"
                    >
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                      <span>{activeSimulation ? 'Re-Run Reader Committee' : 'Run Reader Committee'}</span>
                    </button>

                    {activeSimulation && (
                      <button
                        id="btn-run-revision"
                        onClick={() => {
                          setActiveTab('revision');
                          onReviseProse(activeScene, activeDraft, activeSimulation);
                        }}
                        disabled={isGenerating}
                        className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-bold text-emerald-300 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-800/80 rounded-lg transition-colors disabled:opacity-50 uppercase tracking-wider"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                        <span>AI Revision Loop</span>
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Workspace View Navigation Tabs */}
            {(activeDraft || activeBeatTrace) && (
              <div className="flex items-center justify-between border-b border-[#27272A] pb-2">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setActiveTab('prose')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                      activeTab === 'prose' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Chapter Prose ({activeDraft?.wordCount || 0} words)
                  </button>
                  <button
                    onClick={() => setActiveTab('thinking')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-1 ${
                      activeTab === 'thinking' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>Pre-Prose Thinking Layers</span>
                    {activeBeatTrace && (
                      <span className="ml-1 px-1.5 py-0.2 text-[10px] rounded-full bg-indigo-400/20 text-indigo-300 font-mono">
                        Simulated
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab('readers')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-1 ${
                      activeTab === 'readers' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>Reader Simulation</span>
                    {activeSimulation && (
                      <span className="ml-1 px-1.5 py-0.2 text-[10px] rounded-full bg-amber-400/20 text-amber-300 font-mono">
                        {activeSimulation.overallScore}/10
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab('revision')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-1 ${
                      activeTab === 'revision' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>AI Revision Room</span>
                    {activeRevision && (
                      <span className="ml-1 px-1.5 py-0.2 text-[10px] rounded-full bg-emerald-400/20 text-emerald-300 font-mono">
                        Ready
                      </span>
                    )}
                  </button>
                </div>

                {/* Typography Controls for Reading Mode */}
                {activeTab === 'prose' && (
                  <div className="flex items-center space-x-2 bg-[#09090B] p-1 rounded-lg border border-[#27272A]">
                    <button
                      onClick={() => setFontFamily(fontFamily === 'serif' ? 'sans' : 'serif')}
                      className="p-1 text-slate-400 hover:text-white rounded"
                      title="Toggle Font (Serif / Sans)"
                    >
                      <FontIcon className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center space-x-1 text-[11px] text-slate-400 font-mono px-1">
                      <button onClick={() => setFontSize(Math.max(12, fontSize - 2))} className="hover:text-white">-</button>
                      <span>{fontSize}px</span>
                      <button onClick={() => setFontSize(Math.min(24, fontSize + 2))} className="hover:text-white">+</button>
                    </div>
                    <div className="flex items-center space-x-1 pl-1 border-l border-[#27272A]">
                      <button onClick={() => setReadingTheme('dark')} className={`w-3.5 h-3.5 rounded-full bg-[#09090B] border ${readingTheme === 'dark' ? 'border-indigo-400' : 'border-[#27272A]'}`} title="Dark Theme" />
                      <button onClick={() => setReadingTheme('cream')} className={`w-3.5 h-3.5 rounded-full bg-[#fbf7ee] border ${readingTheme === 'cream' ? 'border-indigo-500' : 'border-slate-400'}`} title="Warm Cream Theme" />
                      <button onClick={() => setReadingTheme('light')} className={`w-3.5 h-3.5 rounded-full bg-white border ${readingTheme === 'light' ? 'border-indigo-500' : 'border-slate-400'}`} title="Light Theme" />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 1: Chapter Prose Reader */}
            {activeTab === 'prose' && (
              <div>
                {!activeDraft ? (
                  <div className="text-center py-12 bg-[#09090B] border border-dashed border-[#27272A] rounded-xl">
                    <BookOpen className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                    <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Prose Not Yet Generated for Chapter {activeScene.chapterNumber}</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Click &quot;Generate Chapter Prose&quot; above to let the Narrative Stylist write the full chapter using all accumulated character and sensory rules.
                    </p>
                  </div>
                ) : (
                  <div className={`p-6 sm:p-8 rounded-xl border shadow-inner transition-colors ${getThemeClasses()}`}>
                    <div
                      style={{
                        fontSize: `${fontSize}px`,
                        fontFamily: fontFamily === 'serif' ? 'Georgia, Cambria, "Times New Roman", Times, serif' : 'system-ui, sans-serif',
                        lineHeight: '1.75'
                      }}
                      className="markdown-body space-y-4 max-w-3xl mx-auto"
                    >
                      <ReactMarkdown>{activeDraft.content}</ReactMarkdown>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: Pre-Prose Thinking Layers */}
            {activeTab === 'thinking' && (
              <div className="space-y-6">
                {!activeBeatTrace ? (
                  <div className="text-center py-12 bg-[#09090B] border border-dashed border-[#27272A] rounded-xl">
                    <Zap className="w-10 h-10 text-indigo-400 mx-auto mb-3" />
                    <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Pre-Prose Thinking Layers Not Yet Simulated</h4>
                    <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                      Click &quot;Generate Chapter Prose&quot; above. The system will execute World Simulation, Character Experience, Character Decision, and Scene Beats before drafting prose.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Header Banner */}
                    <div className="bg-[#09090B] border border-indigo-500/30 rounded-xl p-4 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase text-indigo-400 tracking-wider">Simulated Cognition</span>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mt-0.5">Pre-Prose Thinking Layers Architecture</h4>
                        <p className="text-xs text-slate-400 mt-0.5">Grounds narrative in simulated world friction and psychological decisions before prose generation.</p>
                      </div>
                      <span className="text-xs font-mono font-bold px-3 py-1 bg-indigo-950 text-indigo-300 rounded border border-indigo-800">
                        Premise → Design → World → Experience → Decision → Beats → Write
                      </span>
                    </div>

                    {/* Layer 1: World Simulation */}
                    <div className="bg-[#09090B] border border-[#27272A] rounded-xl p-5 space-y-3">
                      <div className="flex items-center space-x-2 border-b border-[#27272A] pb-2">
                        <Globe className="w-4 h-4 text-cyan-400" />
                        <h5 className="text-xs font-bold text-white uppercase tracking-wider">1. World Simulation Layer</h5>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="space-y-1 bg-[#121214] p-3 rounded-lg border border-[#27272A]">
                          <span className="text-slate-400 font-semibold uppercase text-[10px]">Atmosphere & Time:</span>
                          <p className="text-slate-200">🌤️ Weather: <strong className="text-slate-100">{activeBeatTrace.worldSimulation?.weather || 'Atmospheric dusk'}</strong></p>
                          <p className="text-slate-200">🕒 Time & Light: <strong className="text-slate-100">{activeBeatTrace.worldSimulation?.time || 'Dusk light'}</strong></p>
                        </div>
                        <div className="space-y-1 bg-[#121214] p-3 rounded-lg border border-[#27272A]">
                          <span className="text-slate-400 font-semibold uppercase text-[10px]">Background NPC Actions:</span>
                          <ul className="list-disc list-inside text-slate-300 space-y-0.5">
                            {activeBeatTrace.worldSimulation?.npcActions?.map((npc, idx) => (
                              <li key={idx}>{safeText(npc)}</li>
                            )) || <li>Ambient environmental activity</li>}
                          </ul>
                        </div>
                        <div className="space-y-1 bg-[#121214] p-3 rounded-lg border border-[#27272A] md:col-span-2">
                          <span className="text-slate-400 font-semibold uppercase text-[10px]">Active World Tensions:</span>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {activeBeatTrace.worldSimulation?.currentTensions?.map((t, idx) => (
                              <span key={idx} className="bg-red-950/60 border border-red-800 text-red-300 px-2.5 py-1 rounded text-[11px]">
                                ⚡ {safeText(t)}
                              </span>
                            )) || <span className="text-slate-400">Environmental friction present</span>}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Layer 2: Character Experience */}
                    <div className="bg-[#09090B] border border-[#27272A] rounded-xl p-5 space-y-3">
                      <div className="flex items-center space-x-2 border-b border-[#27272A] pb-2">
                        <Eye className="w-4 h-4 text-emerald-400" />
                        <h5 className="text-xs font-bold text-white uppercase tracking-wider">2. Character Experience Layer (POV Consciousness)</h5>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] space-y-1">
                          <span className="text-emerald-400 font-semibold uppercase text-[10px]">What They Notice (Sensory POV):</span>
                          <ul className="list-disc list-inside text-slate-300 space-y-0.5">
                            {activeBeatTrace.characterExperience?.whatTheyNotice?.map((n, idx) => (
                              <li key={idx}>{safeText(n)}</li>
                            )) || <li>Micro sensory details</li>}
                          </ul>
                        </div>
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] space-y-1">
                          <span className="text-slate-500 font-semibold uppercase text-[10px]">What They Ignore (Subconscious Filter):</span>
                          <ul className="list-disc list-inside text-slate-400 space-y-0.5">
                            {activeBeatTrace.characterExperience?.whatTheyIgnore?.map((ig, idx) => (
                              <li key={idx}>{safeText(ig)}</li>
                            )) || <li>Filtered environmental noise</li>}
                          </ul>
                        </div>
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] space-y-1">
                          <span className="text-indigo-300 font-semibold uppercase text-[10px]">Internal Thoughts & Memory:</span>
                          <ul className="list-disc list-inside text-slate-300 space-y-0.5">
                            {activeBeatTrace.characterExperience?.whatTheyThink?.map((th, idx) => (
                              <li key={idx}>{safeText(th)}</li>
                            )) || <li>Internal reflection</li>}
                          </ul>
                        </div>
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] space-y-1">
                          <span className="text-amber-400 font-semibold uppercase text-[10px]">What They Misunderstand:</span>
                          <ul className="list-disc list-inside text-amber-200/80 space-y-0.5">
                            {activeBeatTrace.characterExperience?.whatTheyMisunderstand?.map((m, idx) => (
                              <li key={idx}>{safeText(m)}</li>
                            )) || <li>Incorrect assumptions</li>}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Layer 3: Character Decision */}
                    <div className="bg-[#09090B] border border-[#27272A] rounded-xl p-5 space-y-3">
                      <div className="flex items-center space-x-2 border-b border-[#27272A] pb-2">
                        <UserCheck className="w-4 h-4 text-purple-400" />
                        <h5 className="text-xs font-bold text-white uppercase tracking-wider">3. Character Decision Layer (Natural vs Plot Driven)</h5>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] space-y-1">
                          <span className="text-purple-300 font-semibold uppercase text-[10px]">Organic Drive & Dilemma:</span>
                          <p className="text-slate-200">💡 Drive: {safeText(activeBeatTrace.characterDecision?.naturalIncentive, 'Self preservation')}</p>
                          <p className="text-slate-200">⚖️ Dilemma: {safeText(activeBeatTrace.characterDecision?.internalDilemma, 'Duty vs Fear')}</p>
                        </div>
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] space-y-1">
                          <span className="text-emerald-400 font-semibold uppercase text-[10px]">Natural Decision & Refrained Action:</span>
                          <p className="text-slate-100 font-bold">✅ Choice: {safeText(activeBeatTrace.characterDecision?.naturalDecision, 'Organic action')}</p>
                          <p className="text-slate-400">🚫 Refrained: {safeText(activeBeatTrace.characterDecision?.refrainedAction, 'Action held back')}</p>
                        </div>
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] md:col-span-2 space-y-1">
                          <span className="text-indigo-400 font-semibold uppercase text-[10px]">Why Natural, Not Plot Mandate:</span>
                          <p className="text-slate-300 italic">{safeText(activeBeatTrace.characterDecision?.whyNaturalNotPlot, 'Grounded in character psychology and fears.')}</p>
                        </div>
                      </div>
                    </div>

                    {/* Layer 4: Scene Beats */}
                    <div className="bg-[#09090B] border border-[#27272A] rounded-xl p-5 space-y-3">
                      <div className="flex items-center space-x-2 border-b border-[#27272A] pb-2">
                        <GitCommit className="w-4 h-4 text-indigo-400" />
                        <h5 className="text-xs font-bold text-white uppercase tracking-wider">4. Granular Scene Beats (Notice → React → Decide → Act → Consequence)</h5>
                      </div>
                      <div className="space-y-3">
                        {activeBeatTrace.beats?.map((beat) => (
                          <div key={beat.beatNumber} className="bg-[#121214] border border-[#27272A] rounded-lg p-3 space-y-2 text-xs">
                            <div className="flex items-center justify-between border-b border-[#27272A]/60 pb-1.5">
                              <span className="font-mono font-bold text-indigo-400">BEAT {beat.beatNumber}: {safeText(beat.title)}</span>
                              {beat.cameraDistance && (
                                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#09090B] text-slate-400 border border-[#27272A]">
                                  {safeText(beat.cameraDistance)} Lens
                                </span>
                              )}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-[11px] pt-1">
                              <div className="bg-[#09090B] p-2 rounded border border-[#27272A]">
                                <span className="text-slate-500 font-bold uppercase text-[9px] block">1. Notice</span>
                                <span className="text-slate-200">{safeText(beat.notice || beat.stimulus || '-')}</span>
                              </div>
                              <div className="bg-[#09090B] p-2 rounded border border-[#27272A]">
                                <span className="text-slate-500 font-bold uppercase text-[9px] block">2. React</span>
                                <span className="text-slate-200">{safeText(beat.react || beat.emotionalState || '-')}</span>
                              </div>
                              <div className="bg-[#09090B] p-2 rounded border border-[#27272A]">
                                <span className="text-slate-500 font-bold uppercase text-[9px] block">3. Decide</span>
                                <span className="text-slate-200">{safeText(beat.decide || beat.characterChoice || '-')}</span>
                              </div>
                              <div className="bg-[#09090B] p-2 rounded border border-[#27272A]">
                                <span className="text-slate-500 font-bold uppercase text-[9px] block">4. Act</span>
                                <span className="text-slate-200">{safeText(beat.act || beat.physicalAction || '-')}</span>
                              </div>
                              <div className="bg-[#09090B] p-2 rounded border border-[#27272A]">
                                <span className="text-slate-500 font-bold uppercase text-[9px] block">5. Consequence</span>
                                <span className="text-slate-200">{safeText(beat.consequence || beat.microShift || '-')}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Layer 5: POV Active Mental State Vector & Narrative Realizer Contract Inputs */}
                    <div className="bg-[#09090B] border border-purple-900/40 rounded-xl p-5 space-y-3">
                      <div className="flex items-center justify-between border-b border-purple-900/40 pb-2">
                        <div className="flex items-center space-x-2">
                          <Sparkles className="w-4 h-4 text-purple-400" />
                          <h5 className="text-xs font-bold text-white uppercase tracking-wider">5. Narrative Realizer Contract & Active State Inputs</h5>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950/60 text-purple-300 border border-purple-800">
                          Realizer Mode
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] space-y-1">
                          <span className="text-purple-400 font-bold uppercase text-[10px] block">• Objective (Intention)</span>
                          <span className="text-slate-200">{activeBeatTrace.memoryState?.activeMentalState?.objective || activeScene.goal}</span>
                        </div>
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] space-y-1">
                          <span className="text-purple-400 font-bold uppercase text-[10px] block">• Immediate Attention</span>
                          <span className="text-slate-200">{activeBeatTrace.memoryState?.activeMentalState?.attention || (activeBeatTrace.characterExperience?.whatTheyNotice || []).join(', ')}</span>
                        </div>
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] space-y-1">
                          <span className="text-purple-400 font-bold uppercase text-[10px] block">• Expectation (Anticipation)</span>
                          <span className="text-slate-200">{activeBeatTrace.memoryState?.activeMentalState?.expectation || 'Anticipating immediate beat response'}</span>
                        </div>
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] space-y-1">
                          <span className="text-purple-400 font-bold uppercase text-[10px] block">• Constraint (Omission/Caution)</span>
                          <span className="text-slate-200">{activeBeatTrace.memoryState?.activeMentalState?.constraint || 'Social boundaries and self-preservation'}</span>
                        </div>
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] space-y-1">
                          <span className="text-purple-400 font-bold uppercase text-[10px] block">• Unresolved Thought</span>
                          <span className="text-slate-200">{activeBeatTrace.memoryState?.activeMentalState?.unresolvedThought || 'Single active unresolved query'}</span>
                        </div>
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] space-y-1">
                          <span className="text-purple-400 font-bold uppercase text-[10px] block">• Emotional Echo</span>
                          <span className="text-slate-200">{activeBeatTrace.memoryState?.activeMentalState?.emotionalEcho || 'Single lingering psychological echo'}</span>
                        </div>
                        <div className="bg-[#121214] p-3 rounded-lg border border-[#27272A] space-y-1 sm:col-span-2 lg:col-span-3">
                          <span className="text-purple-400 font-bold uppercase text-[10px] block">• Reader Visibility Boundary</span>
                          <span className="text-slate-300 italic">{activeBeatTrace.memoryState?.readerVisibility || 'Reader discovers world strictly at the POV character\'s immediate rate of perception.'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            {activeTab === 'readers' && (
              <div className="space-y-6">
                {!activeSimulation ? (
                  <div className="text-center py-12 bg-[#09090B] border border-dashed border-[#27272A] rounded-xl">
                    <Users className="w-10 h-10 text-amber-500/60 mx-auto mb-3" />
                    <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Reader Simulation Committee Ready</h4>
                    <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                      Click &quot;Run Reader Committee&quot; above to let 4 test reader personas (Casual Reader, Literature Critic, Genre Fan, Editor) review this chapter.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Committee Summary Banner */}
                    <div className="bg-[#09090B] border border-[#27272A] rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
                          <span className="text-xl font-bold text-amber-300 font-mono">{activeSimulation.overallScore}</span>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Committee Reader Resonance Score</h4>
                          <p className="text-xs text-slate-400">Evaluated across 4 distinct reader focus personas</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 text-xs">
                        {activeSimulation.keyRecommendations.map((rec, i) => (
                          <div key={i} className="bg-[#121214] border border-[#27272A] px-3 py-1.5 rounded-lg text-slate-300 text-xs">
                            💡 {safeText(rec)}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Persona Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeSimulation.personas.map((persona, idx) => (
                        <div key={idx} className="bg-[#09090B] border border-[#27272A] rounded-xl p-5 space-y-3">
                          <div className="flex items-center justify-between border-b border-[#27272A] pb-2">
                            <div className="flex items-center space-x-2">
                              <Coffee className="w-4 h-4 text-amber-400" />
                              <span className="text-xs font-bold text-white uppercase tracking-wider">{safeText(persona.personaName)}</span>
                            </div>
                            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                              {persona.rating} / 10
                            </span>
                          </div>

                          <p className="text-xs text-slate-200 italic font-medium bg-[#121214] p-2.5 rounded border border-[#27272A]">
                            &quot;{safeText(persona.verdict)}&quot;
                          </p>

                          <div className="space-y-2 text-xs">
                            {persona.confusionPoints.length > 0 && (
                              <div>
                                <span className="text-red-400 font-bold uppercase text-[10px] tracking-wider block">Confusion Points:</span>
                                <ul className="list-disc list-inside text-slate-400 text-[11px] space-y-0.5">
                                  {persona.confusionPoints.map((cp, i) => <li key={i}>{safeText(cp)}</li>)}
                                </ul>
                              </div>
                            )}

                            {persona.boringSections.length > 0 && (
                              <div>
                                <span className="text-amber-400 font-bold uppercase text-[10px] tracking-wider block">Sections that Dragged:</span>
                                <ul className="list-disc list-inside text-slate-400 text-[11px] space-y-0.5">
                                  {persona.boringSections.map((bs, i) => <li key={i}>{safeText(bs)}</li>)}
                                </ul>
                              </div>
                            )}

                            {persona.favoriteMoments.length > 0 && (
                              <div>
                                <span className="text-emerald-400 font-bold uppercase text-[10px] tracking-wider block">Favorite Moments:</span>
                                <ul className="list-disc list-inside text-slate-400 text-[11px] space-y-0.5">
                                  {persona.favoriteMoments.map((fm, i) => <li key={i}>{safeText(fm)}</li>)}
                                </ul>
                              </div>
                            )}

                            <div className="pt-2 border-t border-[#27272A] flex justify-between text-[11px]">
                              <span className="text-slate-500 uppercase font-semibold text-[10px]">Predicted Action:</span>
                              <span className="text-indigo-300 font-medium">{safeText(persona.predictedReaction)}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: AI Revision Room */}
            {activeTab === 'revision' && (
              <div className="space-y-6">
                {!activeRevision ? (
                  <div className="text-center py-12 bg-[#09090B] border border-dashed border-[#27272A] rounded-xl">
                    <Sparkles className="w-10 h-10 text-emerald-500/60 mx-auto mb-3" />
                    <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider">AI Revision Engine Ready</h4>
                    <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                      Click &quot;AI Revision Loop&quot; above to synthesize the Reader Committee critique and automatically produce a polished, revised chapter draft.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Revision Summary Banner */}
                    <div className="bg-emerald-950/40 border border-emerald-800/80 rounded-xl p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Check className="w-5 h-5 text-emerald-400" />
                          <h4 className="text-xs font-bold text-emerald-200 uppercase tracking-wider">Revision Summary & Applied Fixes</h4>
                        </div>
                        <button
                          id="btn-apply-revised-draft"
                          onClick={() => onAcceptRevision(activeScene.id, activeRevision.revisedDraft)}
                          className="flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow transition-colors uppercase tracking-wider"
                        >
                          <Check className="w-4 h-4" />
                          <span>Accept Revised Draft into Project</span>
                        </button>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed">
                        {safeText(activeRevision.summaryOfChanges)}
                      </p>

                      <div className="flex flex-wrap gap-2 text-xs">
                        {activeRevision.appliedFixes.map((fix, idx) => (
                          <span key={idx} className="bg-[#09090B] border border-emerald-900 px-2.5 py-1 rounded text-emerald-300 text-[11px]">
                            ✓ {safeText(fix)}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Side-by-side comparison */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#09090B] p-4 rounded-xl border border-[#27272A] space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block pb-2 border-b border-[#27272A]">
                          Original Draft ({activeDraft.wordCount} words)
                        </span>
                        <div className="text-xs text-slate-300 font-serif leading-relaxed max-h-96 overflow-y-auto pr-2">
                          <ReactMarkdown>{activeRevision.originalDraft}</ReactMarkdown>
                        </div>
                      </div>

                      <div className="bg-[#09090B] p-4 rounded-xl border border-emerald-900/80 space-y-2">
                        <div className="flex items-center justify-between pb-2 border-b border-emerald-900/60">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300 block">
                            Revised Draft ({activeRevision.revisedDraft.split(/\s+/).filter(Boolean).length} words)
                          </span>
                          <span className="text-[10px] text-emerald-400 font-mono font-bold">
                            {activeRevision.wordCountDelta >= 0 ? `+${activeRevision.wordCountDelta}` : activeRevision.wordCountDelta} words
                          </span>
                        </div>
                        <div className="text-xs text-slate-100 font-serif leading-relaxed max-h-96 overflow-y-auto pr-2">
                          <ReactMarkdown>{activeRevision.revisedDraft}</ReactMarkdown>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
    </div>
  );
};
