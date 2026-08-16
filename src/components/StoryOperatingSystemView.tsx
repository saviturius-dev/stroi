import React, { useState } from 'react';
import {
  Cpu,
  Layers,
  Sparkles,
  Heart,
  Brain,
  Shield,
  Clock,
  Compass,
  Repeat,
  Zap,
  TrendingUp,
  Eye,
  CheckCircle2,
  RefreshCw,
  Activity,
  Award,
  BookOpen,
  ArrowRight,
  ChevronRight,
  Database,
  Feather,
  Lock,
  Unlock,
  Flame,
  MessageSquare
} from 'lucide-react';
import {
  CompleteStoryProject,
  StorySimulationOS,
  CharacterDynamicState,
  DetailedRelationshipComponent,
  DiscreteRelationshipMemory,
  RelationshipEcology,
  RoutineItem,
  BehavioralThreshold,
  MotifItem
} from '../types';
import { NarrativeTensionChart } from './NarrativeTensionChart';
import { safeText } from '../utils/safeRender';

interface StoryOperatingSystemViewProps {
  project: CompleteStoryProject;
  onUpdateProject: (updated: CompleteStoryProject) => void;
  isGenerating: boolean;
  setIsGenerating: (generating: boolean) => void;
}

export const StoryOperatingSystemView: React.FC<StoryOperatingSystemViewProps> = ({
  project,
  onUpdateProject,
  isGenerating,
  setIsGenerating
}) => {
  const [activeLayer, setActiveLayer] = useState<'simulation' | 'design' | 'generation' | 'revision' | 'loop'>('simulation');
  const [selectedEngine, setSelectedEngine] = useState<string>('character_state');
  const [selectedSceneId, setSelectedSceneId] = useState<string>(project.scenes[0]?.id || '');

  const currentScene = project.scenes.find((s) => s.id === selectedSceneId) || project.scenes[0];
  const currentDraft = currentScene ? project.proseDrafts[currentScene.id] : undefined;
  const currentDiscovery = currentScene ? project.narrativeDiscoveries?.[currentScene.id] : undefined;

  // Initialize or fallback default simulation state
  const sim: StorySimulationOS = project.simulationOS || {
    characterStates: {
      [project.characters[0]?.name || 'Haneul']: {
        characterName: project.characters[0]?.name || 'Haneul',
        physical: { health: 92, fatigue: 28, energy: 80, injuries: ['Minor blade scratch on left wrist'] },
        mental: { fear: 18, curiosity: 72, stress: 30, confidence: 78 },
        currentGoal: 'Maintain mountain teahouse solitude without revealing soul core',
        activeSecrets: ['Possesses immortal dragon soul core from the Dragon Eclipse'],
        recentMemories: ['Refused poisoned tea offered by the Grand Elder enforcer']
      },
      [project.characters[1]?.name || 'Baek Yul']: {
        characterName: project.characters[1]?.name || 'Baek Yul',
        physical: { health: 85, fatigue: 45, energy: 65, injuries: ['Strained qi meridian from cold mountain ascent'] },
        mental: { fear: 35, curiosity: 88, stress: 50, confidence: 60 },
        currentGoal: 'Determine if teahouse master is an ally or high-tier fugitive',
        activeSecrets: ['Sent under secret orders by the Sect Inspector'],
        recentMemories: ['Observed golden qi flare on Haneul skin when struck by iron']
      }
    },
    relationships: {
      [`${project.characters[0]?.name || 'Haneul'} & ${project.characters[1]?.name || 'Baek Yul'}`]: {
        pairKey: `${project.characters[0]?.name || 'Haneul'} & ${project.characters[1]?.name || 'Baek Yul'}`,
        trust: 52,
        comfort: 48,
        respect: 68,
        affection: 35,
        dependency: 28,
        protectiveness: 44,
        attraction: 22,
        unresolvedTension: 62,
        privateLanguageScore: 25,
        physicalEaseScore: 40
      }
    },
    sharedMemories: [
      {
        id: 'mem_1',
        type: 'Rescue',
        importance: 8,
        characters: [project.characters[0]?.name || 'Haneul', project.characters[1]?.name || 'Baek Yul'],
        location: 'Clinic / Lodge Threshold',
        emotion: 'Relief mixed with sharp suspicion',
        objects: ['Cold Pine Tea', 'Obsidian Needle'],
        recurring: true,
        canCallback: true,
        summary: 'Baek Yul deflected the Sect Enforcer thrown dart meant for Haneul.'
      },
      {
        id: 'mem_2',
        type: 'Shared Meal',
        importance: 6,
        characters: [project.characters[0]?.name || 'Haneul', project.characters[1]?.name || 'Baek Yul'],
        location: 'Teahouse Hearth',
        emotion: 'Quiet warmth',
        objects: ['Roasted Barley', 'Clay Kettle'],
        recurring: true,
        canCallback: true,
        summary: 'Sat together in complete silence listening to dawn rain.'
      }
    ],
    relationshipEcology: {
      [`${project.characters[0]?.name || 'Haneul'} & ${project.characters[1]?.name || 'Baek Yul'}`]: {
        pairKey: `${project.characters[0]?.name || 'Haneul'} & ${project.characters[1]?.name || 'Baek Yul'}`,
        sharedMealsCount: 3,
        sharedInjuriesCount: 1,
        physicalContactEvents: 2,
        insideJokes: ['"Burnt Barley Master"', '"The Seven-Second Tea"'],
        timesWaited: 2,
        timesLied: 1,
        timesTrusted: 2,
        timesProtected: 1,
        timesChoseEachOther: 1
      }
    },
    routines: [
      {
        id: 'rt_1',
        name: 'Dawn Teahouse Brew',
        participatingCharacters: [project.characters[0]?.name || 'Haneul', project.characters[1]?.name || 'Baek Yul'],
        frequency: 'Daily at 06:00',
        status: 'active',
        emotionalSignificance: 'Establishes non-verbal truce and daily safety baseline'
      },
      {
        id: 'rt_2',
        name: 'Evening Qi Meridian Pulse Check',
        participatingCharacters: [project.characters[0]?.name || 'Haneul', project.characters[1]?.name || 'Baek Yul'],
        frequency: 'Nightly',
        status: 'interrupted',
        lastInterruptedScene: 'Chapter 2',
        emotionalSignificance: 'Forced physical proximity & vulnerability balance'
      }
    ],
    thresholds: [
      {
        id: 'th_1',
        unlockedBehavior: 'Can tease gently about past trauma',
        requiredTrust: 50,
        requiredComfort: 45,
        requiredDependency: 20,
        isUnlocked: true
      },
      {
        id: 'th_2',
        unlockedBehavior: 'Mutual vulnerable confession of past bloodline failures',
        requiredTrust: 75,
        requiredComfort: 70,
        requiredDependency: 45,
        isUnlocked: false
      },
      {
        id: 'th_3',
        unlockedBehavior: 'Willingness to risk life or secret exposure for the other',
        requiredTrust: 85,
        requiredComfort: 80,
        requiredDependency: 60,
        isUnlocked: false
      }
    ],
    motifs: [
      {
        id: 'mt_1',
        name: 'Pine Tea & Steam',
        appearanceCount: 5,
        symbolicMeaning: 'Sanctuary, temporary cessation of violence, non-verbal honesty',
        scenesFeatured: ['Chapter 1', 'Chapter 2']
      },
      {
        id: 'mt_2',
        name: 'Gold Qi Flare',
        appearanceCount: 3,
        symbolicMeaning: 'Buried divine identity leaking through mortality',
        scenesFeatured: ['Chapter 1']
      }
    ],
    emotionalCurves: {
      [project.scenes[0]?.id || 's1']: {
        sceneId: project.scenes[0]?.id || 's1',
        trajectory: ['Tense Solitude', 'Curious Interruption', 'Hidden Threat', 'Restrained Power', 'Uneasy Truce']
      }
    }
  };

  const handleRunFullReflectionLoop = async () => {
    if (!currentScene || !currentDraft) return;
    setIsGenerating(true);
    try {
      const res = await fetch('/api/agent/reflection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scene: currentScene,
          draft: currentDraft,
          discovery: currentDiscovery,
          project
        })
      });

      if (res.ok) {
        const data = await res.json();
        onUpdateProject({
          ...project,
          simulationOS: data.simulationOS
        });
      }
    } catch (err) {
      console.error('Failed to run Reflection Engine', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 text-slate-200">
      {/* OS Banner */}
      <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded text-[10px] uppercase font-mono font-bold tracking-widest bg-cyan-950 text-cyan-400 border border-cyan-800/80">
                STORY OPERATING SYSTEM (SIMULATION OS v2.0)
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                The LLM is the Narrator. The Simulation is the Storyteller.
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight mt-1 flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-cyan-400" />
              <span>Full-Stack Story Operating System & World Engine</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl">
              Prose generation is only the final output layer. Behind every chapter sits a live 12-Engine Simulation Layer maintaining characters as dynamic objects, numerical relationship matrices, discrete shared memories, routines, behavioral thresholds, and reader reality.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              id="btn-run-reflection-engine"
              onClick={handleRunFullReflectionLoop}
              disabled={isGenerating || !currentDraft}
              className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-600 hover:bg-cyan-500 rounded-lg shadow-lg transition-all border border-cyan-500/50 disabled:opacity-50 cursor-pointer flex items-center space-x-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>Run Reflection Engine Update</span>
            </button>
          </div>
        </div>

        {/* Layer Tabs Navigation */}
        <div className="mt-5 pt-4 border-t border-[#27272A] grid grid-cols-2 sm:grid-cols-5 gap-2">
          <button
            onClick={() => setActiveLayer('simulation')}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-2 ${
              activeLayer === 'simulation'
                ? 'bg-cyan-600 text-white shadow'
                : 'bg-[#09090B] border border-[#27272A] text-slate-400 hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-cyan-300" />
            <span>1. SIMULATION LAYER (12 Engines)</span>
          </button>

          <button
            onClick={() => setActiveLayer('design')}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-2 ${
              activeLayer === 'design'
                ? 'bg-indigo-600 text-white shadow'
                : 'bg-[#09090B] border border-[#27272A] text-slate-400 hover:text-white'
            }`}
          >
            <Database className="w-3.5 h-3.5 text-indigo-300" />
            <span>2. DESIGN LAYER (Bible Canon)</span>
          </button>

          <button
            onClick={() => setActiveLayer('generation')}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-2 ${
              activeLayer === 'generation'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-[#09090B] border border-[#27272A] text-slate-400 hover:text-white'
            }`}
          >
            <Feather className="w-3.5 h-3.5 text-emerald-300" />
            <span>3. GENERATION LAYER</span>
          </button>

          <button
            onClick={() => setActiveLayer('revision')}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-2 ${
              activeLayer === 'revision'
                ? 'bg-purple-600 text-white shadow'
                : 'bg-[#09090B] border border-[#27272A] text-slate-400 hover:text-white'
            }`}
          >
            <Repeat className="w-3.5 h-3.5 text-purple-300" />
            <span>4. REVISION LAYER</span>
          </button>

          <button
            onClick={() => setActiveLayer('loop')}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-2 ${
              activeLayer === 'loop'
                ? 'bg-amber-600 text-white shadow'
                : 'bg-[#09090B] border border-[#27272A] text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span>5. SIMULATION LOOP</span>
          </button>
        </div>
      </div>

      {/* LAYER 1: SIMULATION LAYER (12 ENGINES) */}
      {activeLayer === 'simulation' && (
        <div className="space-y-6">
          {/* Sub-Engine Selector Bar */}
          <div className="bg-[#121214] border border-[#27272A] rounded-xl p-3 flex items-center space-x-2 overflow-x-auto">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-500 shrink-0 px-2">
              ENGINE:
            </span>
            {[
              { id: 'character_state', name: '1. Character State', icon: Brain },
              { id: 'relationship', name: '2. Relationship Matrix', icon: Heart },
              { id: 'shared_memory', name: '3. Shared Memory', icon: Clock },
              { id: 'reader_knowledge', name: '4. Reader Knowledge', icon: Eye },
              { id: 'narrative_momentum', name: '5. Narrative Momentum', icon: TrendingUp },
              { id: 'emotional_trajectory', name: '6. Emotional Trajectory', icon: Activity },
              { id: 'relationship_ecology', name: '7. Relationship Ecology', icon: Sparkles },
              { id: 'routine', name: '8. Routine Engine', icon: Repeat },
              { id: 'threshold', name: '9. Behavioral Thresholds', icon: Lock },
              { id: 'motif', name: '10. Motif & Symbol Engine', icon: Compass },
              { id: 'discovery', name: '11. Discovery Engine', icon: Zap },
              { id: 'reflection', name: '12. Reflection Engine', icon: RefreshCw }
            ].map((eng) => {
              const Icon = eng.icon;
              const isSel = selectedEngine === eng.id;
              return (
                <button
                  key={eng.id}
                  onClick={() => setSelectedEngine(eng.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 flex items-center space-x-1.5 transition-all cursor-pointer ${
                    isSel
                      ? 'bg-cyan-600 text-white shadow-md'
                      : 'bg-[#09090B] border border-[#27272A] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{eng.name}</span>
                </button>
              );
            })}
          </div>

          {/* ENGINE 1: Character State Engine */}
          {selectedEngine === 'character_state' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.values(sim.characterStates).map((char, idx) => (
                <div key={idx} className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 rounded-lg bg-cyan-950 border border-cyan-800 text-cyan-400">
                        <Brain className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white uppercase font-mono">{char.characterName}</h3>
                        <p className="text-[11px] text-slate-400">Dynamic Object State</p>
                      </div>
                    </div>
                  </div>

                  {/* Physical Stats */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-cyan-400 uppercase font-mono">Physical State</span>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="p-2 bg-[#09090B] border border-[#27272A] rounded text-center">
                        <span className="text-[10px] text-slate-500 uppercase font-mono block">Health</span>
                        <span className="text-sm font-bold text-emerald-400 font-mono">{char.physical.health}%</span>
                      </div>
                      <div className="p-2 bg-[#09090B] border border-[#27272A] rounded text-center">
                        <span className="text-[10px] text-slate-500 uppercase font-mono block">Fatigue</span>
                        <span className="text-sm font-bold text-amber-400 font-mono">{char.physical.fatigue}%</span>
                      </div>
                      <div className="p-2 bg-[#09090B] border border-[#27272A] rounded text-center">
                        <span className="text-[10px] text-slate-500 uppercase font-mono block">Energy</span>
                        <span className="text-sm font-bold text-cyan-400 font-mono">{char.physical.energy}%</span>
                      </div>
                    </div>
                    {char.physical.injuries.length > 0 && (
                      <div className="text-xs text-red-300 font-mono bg-red-950/20 border border-red-900/40 p-2 rounded">
                        Injuries: {char.physical.injuries.join(', ')}
                      </div>
                    )}
                  </div>

                  {/* Mental Stats */}
                  <div className="space-y-2 pt-1">
                    <span className="text-xs font-bold text-indigo-400 uppercase font-mono">Mental & Emotional State</span>
                    <div className="grid grid-cols-4 gap-2">
                      <div className="p-2 bg-[#09090B] border border-[#27272A] rounded text-center">
                        <span className="text-[9px] text-slate-500 uppercase font-mono block">Fear</span>
                        <span className="text-xs font-bold text-slate-200 font-mono">{char.mental.fear}%</span>
                      </div>
                      <div className="p-2 bg-[#09090B] border border-[#27272A] rounded text-center">
                        <span className="text-[9px] text-slate-500 uppercase font-mono block">Curiosity</span>
                        <span className="text-xs font-bold text-indigo-400 font-mono">{char.mental.curiosity}%</span>
                      </div>
                      <div className="p-2 bg-[#09090B] border border-[#27272A] rounded text-center">
                        <span className="text-[9px] text-slate-500 uppercase font-mono block">Stress</span>
                        <span className="text-xs font-bold text-amber-400 font-mono">{char.mental.stress}%</span>
                      </div>
                      <div className="p-2 bg-[#09090B] border border-[#27272A] rounded text-center">
                        <span className="text-[9px] text-slate-500 uppercase font-mono block">Confidence</span>
                        <span className="text-xs font-bold text-emerald-400 font-mono">{char.mental.confidence}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Active Goals & Secrets */}
                  <div className="space-y-2 pt-1">
                    <div className="p-2.5 bg-[#09090B] border border-[#27272A] rounded text-xs space-y-1">
                      <span className="text-slate-400 font-mono font-bold text-[10px] uppercase">Current Goal: </span>
                      <p className="text-white font-medium">{safeText(char.currentGoal)}</p>
                    </div>
                    {char.activeSecrets.map((s, i) => (
                      <div key={i} className="p-2.5 bg-amber-950/20 border border-amber-900/40 rounded text-xs text-amber-200">
                        <span className="font-mono text-[10px] text-amber-400 font-bold uppercase">Secret: </span>
                        {safeText(s)}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ENGINE 2: Relationship Component Engine */}
          {selectedEngine === 'relationship' && (
            <div className="space-y-6">
              {Object.values(sim.relationships).map((rel, idx) => (
                <div key={idx} className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 rounded-lg bg-pink-950 border border-pink-800 text-pink-400">
                        <Heart className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white uppercase font-mono">{rel.pairKey}</h3>
                        <p className="text-[11px] text-slate-400">Accumulated Component Matrix</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {[
                      { label: 'Trust', val: rel.trust, color: 'text-emerald-400' },
                      { label: 'Comfort', val: rel.comfort, color: 'text-cyan-400' },
                      { label: 'Respect', val: rel.respect, color: 'text-indigo-400' },
                      { label: 'Affection', val: rel.affection, color: 'text-pink-400' },
                      { label: 'Dependency', val: rel.dependency, color: 'text-amber-400' },
                      { label: 'Protectiveness', val: rel.protectiveness, color: 'text-purple-400' },
                      { label: 'Attraction', val: rel.attraction, color: 'text-rose-400' },
                      { label: 'Unresolved Tension', val: rel.unresolvedTension, color: 'text-red-400' },
                      { label: 'Private Language', val: rel.privateLanguageScore, color: 'text-teal-400' },
                      { label: 'Physical Ease', val: rel.physicalEaseScore, color: 'text-blue-400' }
                    ].map((comp, i) => (
                      <div key={i} className="p-3 bg-[#09090B] border border-[#27272A] rounded-lg text-center space-y-1">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block">{comp.label}</span>
                        <div className="text-base font-bold font-mono tracking-tight flex items-center justify-center space-x-1">
                          <span className={comp.color}>{comp.val}</span>
                          <span className="text-[10px] text-slate-500">/100</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                          <div className={`h-full ${comp.color.replace('text-', 'bg-')}`} style={{ width: `${comp.val}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ENGINE 3: Shared Memory Engine */}
          {selectedEngine === 'shared_memory' && (
            <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-lg bg-cyan-950 border border-cyan-800 text-cyan-400">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase font-mono">Shared Relationship Memories</h3>
                    <p className="text-[11px] text-slate-400">Searchable discrete event memory units for callbacks</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {sim.sharedMemories.map((mem) => (
                  <div key={mem.id} className="p-4 bg-[#09090B] border border-[#27272A] rounded-xl text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800/60 font-mono font-bold text-[10px]">
                          {mem.type}
                        </span>
                        <span className="font-bold text-white font-mono">{mem.characters.join(' & ')}</span>
                      </div>
                      <div className="flex items-center space-x-2 font-mono text-[10px] text-slate-400">
                        <span>Importance: <strong className="text-amber-400">{mem.importance}/10</strong></span>
                        {mem.canCallback && (
                          <span className="text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                            ✓ Callback Eligible
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-slate-200">{mem.summary}</p>
                    <div className="flex items-center space-x-4 text-[10px] font-mono text-slate-400">
                      <span>Location: <strong className="text-slate-300">{mem.location}</strong></span>
                      <span>Emotion: <strong className="text-pink-300">{mem.emotion}</strong></span>
                      <span>Objects: <strong className="text-cyan-300">{mem.objects.join(', ')}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ENGINE 4: Reader Knowledge Engine */}
          {selectedEngine === 'reader_knowledge' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-3">
                <h3 className="text-xs font-bold text-indigo-400 uppercase font-mono flex items-center space-x-2">
                  <Eye className="w-4 h-4" />
                  <span>Author Reality (Objective Canon)</span>
                </h3>
                <div className="space-y-2 text-xs">
                  {project.cognitiveMemory?.authorReality.objectiveTruths.map((t, i) => (
                    <div key={i} className="p-2.5 bg-[#09090B] border border-[#27272A] rounded text-slate-300">
                      ✓ {safeText(t)}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-3">
                <h3 className="text-xs font-bold text-emerald-400 uppercase font-mono flex items-center space-x-2">
                  <Brain className="w-4 h-4" />
                  <span>Reader Reality (Perceived Assumptions)</span>
                </h3>
                <div className="space-y-2 text-xs">
                  {project.cognitiveMemory?.readerReality.currentAssumptions.map((a, i) => (
                    <div key={i} className="p-2.5 bg-[#09090B] border border-[#27272A] rounded text-slate-300">
                      ? {safeText(a)}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ENGINE 6: Emotional Trajectory & Tension Curve Engine */}
          {selectedEngine === 'emotional_trajectory' && (
            <div className="space-y-4">
              <NarrativeTensionChart
                project={project}
                selectedSceneId={selectedSceneId}
                onSelectScene={(id) => setSelectedSceneId(id)}
              />
            </div>
          )}

          {/* ENGINE 7: Relationship Ecology Engine */}
          {selectedEngine === 'relationship_ecology' && (
            <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase font-mono flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-pink-400" />
                <span>Relationship Ecology & Story Material</span>
              </h3>
              {Object.values(sim.relationshipEcology).map((eco, idx) => (
                <div key={idx} className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                  <div className="p-3 bg-[#09090B] border border-[#27272A] rounded text-center">
                    <span className="text-slate-500 block text-[10px]">Shared Meals</span>
                    <span className="text-base font-bold text-amber-400">{eco.sharedMealsCount}</span>
                  </div>
                  <div className="p-3 bg-[#09090B] border border-[#27272A] rounded text-center">
                    <span className="text-slate-500 block text-[10px]">Physical Contact Events</span>
                    <span className="text-base font-bold text-pink-400">{eco.physicalContactEvents}</span>
                  </div>
                  <div className="p-3 bg-[#09090B] border border-[#27272A] rounded text-center">
                    <span className="text-slate-500 block text-[10px]">Times Protected</span>
                    <span className="text-base font-bold text-emerald-400">{eco.timesProtected}</span>
                  </div>
                  <div className="p-3 bg-[#09090B] border border-[#27272A] rounded text-center">
                    <span className="text-slate-500 block text-[10px]">Times Chose Each Other</span>
                    <span className="text-base font-bold text-cyan-400">{eco.timesChoseEachOther}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ENGINE 8: Routine Engine */}
          {selectedEngine === 'routine' && (
            <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase font-mono flex items-center space-x-2">
                <Repeat className="w-4 h-4 text-cyan-400" />
                <span>Routine & Habit Engine</span>
              </h3>
              <div className="space-y-3">
                {sim.routines.map((rt) => (
                  <div key={rt.id} className="p-3.5 bg-[#09090B] border border-[#27272A] rounded-xl text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white font-mono">{safeText(rt.name)}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold ${
                        rt.status === 'active' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-red-950 text-red-400 border border-red-800'
                      }`}>
                        {safeText(rt.status)}
                      </span>
                    </div>
                    <p className="text-slate-400 text-[11px]">{safeText(rt.emotionalSignificance)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ENGINE 9: Behavioral Threshold Engine */}
          {selectedEngine === 'threshold' && (
            <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase font-mono flex items-center space-x-2">
                <Lock className="w-4 h-4 text-amber-400" />
                <span>Behavioral Threshold Engine</span>
              </h3>
              <div className="space-y-3">
                {sim.thresholds.map((th) => (
                  <div key={th.id} className="p-3.5 bg-[#09090B] border border-[#27272A] rounded-xl text-xs flex items-center justify-between">
                    <div>
                      <span className="font-bold text-white">{safeText(th.unlockedBehavior)}</span>
                      <div className="text-[10px] font-mono text-slate-400 mt-1">
                        Required: Trust &gt; {th.requiredTrust}, Comfort &gt; {th.requiredComfort}, Dependency &gt; {th.requiredDependency}
                      </div>
                    </div>
                    {th.isUnlocked ? (
                      <span className="px-2.5 py-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-mono text-[10px] font-bold flex items-center space-x-1">
                        <Unlock className="w-3 h-3" />
                        <span>UNLOCKED</span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded bg-slate-900 text-slate-500 border border-slate-800 font-mono text-[10px] font-bold flex items-center space-x-1">
                        <Lock className="w-3 h-3" />
                        <span>LOCKED</span>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ENGINE 10: Motif Engine */}
          {selectedEngine === 'motif' && (
            <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase font-mono flex items-center space-x-2">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>Motif & Symbolism Engine</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sim.motifs.map((mt) => (
                  <div key={mt.id} className="p-4 bg-[#09090B] border border-[#27272A] rounded-xl text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-amber-300 font-mono text-sm">{safeText(mt.name)}</span>
                      <span className="text-[10px] font-mono text-slate-400 bg-[#121214] px-2 py-0.5 rounded border border-[#27272A]">
                        Appeared: <strong className="text-amber-400">{mt.appearanceCount}x</strong>
                      </span>
                    </div>
                    <p className="text-slate-300">{safeText(mt.symbolicMeaning)}</p>
                    <div className="text-[10px] font-mono text-slate-500">
                      Featured in: {Array.isArray(mt.scenesFeatured) ? mt.scenesFeatured.join(', ') : safeText(mt.scenesFeatured)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* LAYER 5: THE SIMULATION LOOP PIPELINE */}
      {activeLayer === 'loop' && (
        <div className="bg-[#121214] border border-[#27272A] rounded-xl p-6 space-y-6">
          <div className="border-b border-[#27272A] pb-4">
            <h3 className="text-base font-bold text-white uppercase font-mono flex items-center space-x-2">
              <Zap className="w-5 h-5 text-amber-400" />
              <span>The Complete Story Simulation Loop</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              The execution pipeline that runs for every single chapter in the story.
            </p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {[
              { step: '01', title: 'Load Current Story State', desc: 'Pull character dynamic objects, relationship metrics, routines, and memory banks.' },
              { step: '02', title: 'Determine Next Narrative Goal', desc: 'Identify emotional trajectory & plot target for the active scene.' },
              { step: '03', title: 'Select Relevant Characters', desc: 'Filter characters present and verify physical/mental state availability.' },
              { step: '04', title: 'Retrieve Relevant Memories', desc: 'Query Shared Memory Engine for callback-eligible past interactions.' },
              { step: '05', title: 'Update Relationship State', desc: 'Check behavioral thresholds unlocked by current trust/comfort scores.' },
              { step: '06', title: 'Generate Scene Beats', desc: 'Produce microscopic micro-beat trace with conflict and subtext.' },
              { step: '07', title: 'Write Prose', desc: 'Generate sensory prose reporting the world observation.' },
              { step: '08', title: 'Discovery Pass', desc: 'Explorer Brain scans draft for unscripted chemistry and accidental motifs.' },
              { step: '09', title: 'Reflection Pass', desc: 'Cascading state updates across all 12 simulation engines.' },
              { step: '10', title: 'Update Story Database', desc: 'Persist updated simulation state for the next chapter.' }
            ].map((s, idx) => (
              <div key={idx} className="p-3 bg-[#09090B] border border-[#27272A] rounded-lg flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 rounded bg-amber-950 text-amber-400 border border-amber-800/80 font-bold flex items-center justify-center shrink-0">
                    {s.step}
                  </span>
                  <div>
                    <span className="text-white font-bold">{s.title}</span>
                    <p className="text-slate-400 text-[11px] font-sans mt-0.5">{s.desc}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
