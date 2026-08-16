import React from 'react';
import {
  Sparkles,
  UserCheck,
  Zap,
  ShieldAlert,
  Globe,
  GitCommit,
  Grid,
  Eye,
  Volume2,
  Compass,
  FileText,
  Users,
  RefreshCw,
  Play,
  FastForward,
  CheckCircle2
} from 'lucide-react';
import { AgentPhaseId, AgentMetadata, CompleteStoryProject } from '../types';

export const PIPELINE_AGENTS: AgentMetadata[] = [
  {
    id: 'seed',
    name: 'Story Seed',
    role: 'Brainstorming Author',
    department: 'Phase 0 — Concept',
    icon: 'Sparkles',
    description: 'Establishes premise, central question, emotional promise & core conflict.',
    phaseNumber: 0
  },
  {
    id: 'character',
    name: 'Characterization',
    role: 'Head Character Creator',
    department: 'Phase 1 — Persona & Psychology',
    icon: 'UserCheck',
    description: 'Builds Want, Need, Lie, Truth, Fear, Contradiction & Relationship Matrix.',
    phaseNumber: 1
  },
  {
    id: 'conflict',
    name: 'Conflict Matrix',
    role: 'Conflict Architect',
    department: 'Phase 2 — Pressure Systems',
    icon: 'Zap',
    description: 'Designs Internal, External, Social, Philosophical & Escalation friction.',
    phaseNumber: 2
  },
  {
    id: 'antagonist',
    name: 'Antagonist Specialist',
    role: 'Mirror Foil Specialist',
    department: 'Phase 3 — Antagonist Engine',
    icon: 'ShieldAlert',
    description: 'Shapes the dark mirror whose worldview and noble goals oppose the hero.',
    phaseNumber: 3
  },
  {
    id: 'world',
    name: 'Worldbuilding System',
    role: 'World Builder',
    department: 'Phase 4 — Setting & Rules',
    icon: 'Globe',
    description: 'Creates power systems, political structures, taboos & character impact matrix.',
    phaseNumber: 4
  },
  {
    id: 'plot',
    name: 'Plot & Causality',
    role: 'Plot Director',
    department: 'Phase 5 — Event Chain',
    icon: 'GitCommit',
    description: 'Ensures strict event causality: every event happens because of prior choices.',
    phaseNumber: 5
  },
  {
    id: 'structure',
    name: 'Story Structure',
    role: 'Structural Editor',
    department: 'Phase 6 — Architectural Framework',
    icon: 'Grid',
    description: 'Applies Three-Act, Hero Journey or Kishōtenketsu with tension curves.',
    phaseNumber: 6
  },
  {
    id: 'pov',
    name: 'POV & Narrator Lens',
    role: 'Voice Director',
    department: 'Phase 7 — Narrative Distance',
    icon: 'Eye',
    description: 'Defines narrative distance, knowledge access, tone, and sentence rhythm.',
    phaseNumber: 7
  },
  {
    id: 'texture',
    name: 'Narrative Texture',
    role: 'Atmosphere Specialist',
    department: 'Phase 8 — Dialogue & Sensories',
    icon: 'Volume2',
    description: 'Establishes speech patterns, sensory focus rules & metaphor themes.',
    phaseNumber: 8
  },
  {
    id: 'theme',
    name: 'Theme & Philosophy',
    role: 'Philosopher Agent',
    department: 'Phase 9 — Moral Tension',
    icon: 'Compass',
    description: 'Identifies central premise, recurring motifs, symbols & ethical stakes.',
    phaseNumber: 9
  },
  {
    id: 'scene_planning',
    name: 'Scene Generator',
    role: 'Scene Planner',
    department: 'Phase 10 — Chapter Breakdown',
    icon: 'FileText',
    description: 'Translates plot beats into detailed scene specs with goals and hooks.',
    phaseNumber: 10
  },
  {
    id: 'prose_generation',
    name: 'Narrative Writing',
    role: 'Prose Stylist',
    department: 'Phase 11 — Chapter Prose',
    icon: 'FileText',
    description: 'Renders full chapter prose using all accumulated story bible context.',
    phaseNumber: 11
  },
  {
    id: 'discovery',
    name: 'Narrative Discovery',
    role: 'Explorer Brain Agent',
    department: 'Phase 12 — Organic Discovery Loop',
    icon: 'Compass',
    description: 'Detects unscripted emotional truths, unexpected character chemistry, and emerging motifs in draft.',
    phaseNumber: 12
  },
  {
    id: 'opportunity',
    name: 'Opportunity Evaluator',
    role: 'Payoff & Callback Agent',
    department: 'Phase 13 — Bible Evolution',
    icon: 'Sparkles',
    description: 'Evolves discoveries into future callbacks, thematic deepenings, and Story Bible patches.',
    phaseNumber: 13
  },
  {
    id: 'reader_simulation',
    name: 'Reader Simulation',
    role: 'Test Reader Committee',
    department: 'Phase 14 — Persona Critique',
    icon: 'Users',
    description: 'Simulates Casual, Literature, Genre Fan, and Editor persona reviews.',
    phaseNumber: 14
  },
  {
    id: 'revision',
    name: 'Revision Engine',
    role: 'Polishing Editor',
    department: 'Phase 15 — Revision Loop',
    icon: 'RefreshCw',
    description: 'Refines prose based on reader committee feedback and pacing critiques.',
    phaseNumber: 15
  }
];

interface PipelineTrackerProps {
  project: CompleteStoryProject;
  activePhase: AgentPhaseId;
  onSelectPhase: (phaseId: AgentPhaseId) => void;
  onRunCurrentAgent: () => void;
  onRunFullPipeline: () => void;
  isGenerating: boolean;
}

export const PipelineTracker: React.FC<PipelineTrackerProps> = ({
  project,
  activePhase,
  onSelectPhase,
  onRunCurrentAgent,
  onRunFullPipeline,
  isGenerating
}) => {
  const activeAgent = PIPELINE_AGENTS.find((a) => a.id === activePhase) || PIPELINE_AGENTS[0];
  const completedCount = project.completedPhases.length;
  const progressPercent = Math.min(100, Math.round((completedCount / (PIPELINE_AGENTS.length - 2)) * 100));

  return (
    <div className="bg-[#121214] border border-[#27272A] rounded-xl p-4 sm:p-5 shadow-xl relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[80px] rounded-full pointer-events-none" />

      {/* Top Banner & Room Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#27272A] relative z-10">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-[10px] uppercase tracking-widest font-bold text-indigo-400 bg-indigo-950/60 px-2.5 py-0.5 rounded border border-indigo-800/60 font-mono">
              00. HUMAN MIMIC PIPELINE
            </span>
            <span className="text-[10px] uppercase tracking-wider text-slate-500">
              {completedCount} of 11 Bible Agents Ready
            </span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight mt-1">
            Multi-Agent Human Mimic Pipeline
          </h2>
          <p className="text-xs text-slate-400 mt-0.5 max-w-2xl">
            Specialized AI agents build latent character, conflict, world, and structural organs sequentially before prose generation begins.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3 shrink-0">
          <button
            id="btn-run-current-agent"
            onClick={onRunCurrentAgent}
            disabled={isGenerating}
            className="flex items-center space-x-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-md transition-all disabled:opacity-50 cursor-pointer"
          >
            {isGenerating ? (
              <RefreshCw className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
            <span>Run {activeAgent.name}</span>
          </button>

          <button
            id="btn-run-full-pipeline"
            onClick={onRunFullPipeline}
            disabled={isGenerating}
            className="flex items-center space-x-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-200 bg-[#18181b] hover:bg-[#27272a] hover:text-white border border-[#27272A] rounded-lg transition-all disabled:opacity-50 cursor-pointer"
          >
            <FastForward className="w-4 h-4 text-indigo-400" />
            <span>Auto-Run Full Room</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 mb-3 relative z-10">
        <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate-500 mb-1">
          <span>Pipeline Completion: <strong className="text-slate-300 font-mono">{progressPercent}%</strong></span>
          <span>Active Specialist: <strong className="text-indigo-400 font-mono">{activeAgent.name}</strong></span>
        </div>
        <div className="w-full bg-[#09090B] rounded-full h-1.5 overflow-hidden border border-[#27272A]">
          <div
            className="bg-indigo-500 h-1.5 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Agent Pipeline Nodes Carousel/Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 pt-2 overflow-x-auto pb-1 relative z-10">
        {PIPELINE_AGENTS.map((agent) => {
          const isDone = project.completedPhases.includes(agent.id);
          const isActive = activePhase === agent.id;

          return (
            <button
              key={agent.id}
              id={`pipeline-step-${agent.id}`}
              onClick={() => onSelectPhase(agent.id)}
              className={`p-2.5 rounded-lg border text-left transition-all relative flex flex-col justify-between h-22 cursor-pointer ${
                isActive
                  ? 'bg-indigo-950/80 border-indigo-500 text-white shadow-md'
                  : isDone
                  ? 'bg-[#09090B] border-emerald-900/60 text-slate-300 hover:border-emerald-700'
                  : 'bg-[#09090B] border-[#27272A] text-slate-400 hover:border-indigo-500/40 hover:bg-[#18181b]'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#18181b] text-slate-400 border border-[#27272A]">
                  P{agent.phaseNumber}
                </span>
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : isActive ? (
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
                ) : null}
              </div>

              <div className="mt-1">
                <p className="text-xs font-semibold leading-tight truncate text-slate-200">
                  {agent.name}
                </p>
                <p className="text-[9px] text-slate-500 truncate leading-tight mt-0.5">
                  {agent.role}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
