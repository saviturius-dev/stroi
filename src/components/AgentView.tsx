import React, { useState } from 'react';
import { RefreshCw, Play, Edit3, Check, Bot, Sparkles, BookOpen } from 'lucide-react';
import { AgentPhaseId, AgentMetadata, CompleteStoryProject } from '../types';
import { PIPELINE_AGENTS } from './PipelineTracker';

interface AgentViewProps {
  project: CompleteStoryProject;
  activePhase: AgentPhaseId;
  onRunAgent: (phaseId: AgentPhaseId, customRawInput?: any) => void;
  onUpdateProjectField: (field: keyof CompleteStoryProject, value: any) => void;
  isGenerating: boolean;
}

export const AgentView: React.FC<AgentViewProps> = ({
  project,
  activePhase,
  onRunAgent,
  onUpdateProjectField,
  isGenerating
}) => {
  const agent: AgentMetadata = PIPELINE_AGENTS.find((a) => a.id === activePhase) || PIPELINE_AGENTS[0];
  const isCompleted = project.completedPhases.includes(activePhase);

  // Raw input state for seed agent
  const [seedInput, setSeedInput] = useState({
    genre: project.seed.genre || 'Xianxia / Martial Fantasy',
    sourceInspiration: project.seed.sourceInspiration || '',
    targetAudience: project.seed.targetAudience || '',
    ideaText: project.seed.storyPremise || 'A reincarnated martial artist enters Murim with an immortal soul mutation.'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [jsonDraft, setJsonDraft] = useState('');

  // Get agent output value from project
  const getAgentData = () => {
    switch (activePhase) {
      case 'seed':
        return project.seed;
      case 'character':
        return project.characters;
      case 'conflict':
        return project.conflict;
      case 'antagonist':
        return project.antagonist;
      case 'world':
        return project.world;
      case 'plot':
        return project.beats;
      case 'structure':
        return project.structure;
      case 'pov':
        return project.pov;
      case 'texture':
        return project.texture;
      case 'theme':
        return project.theme;
      case 'scene_planning':
        return project.scenes;
      default:
        return null;
    }
  };

  const agentData = getAgentData();

  const handleStartEdit = () => {
    setJsonDraft(JSON.stringify(agentData, null, 2));
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    try {
      const parsed = JSON.parse(jsonDraft);
      switch (activePhase) {
        case 'seed':
          onUpdateProjectField('seed', parsed);
          break;
        case 'character':
          onUpdateProjectField('characters', parsed);
          break;
        case 'conflict':
          onUpdateProjectField('conflict', parsed);
          break;
        case 'antagonist':
          onUpdateProjectField('antagonist', parsed);
          break;
        case 'world':
          onUpdateProjectField('world', parsed);
          break;
        case 'plot':
          onUpdateProjectField('beats', parsed);
          break;
        case 'structure':
          onUpdateProjectField('structure', parsed);
          break;
        case 'pov':
          onUpdateProjectField('pov', parsed);
          break;
        case 'texture':
          onUpdateProjectField('texture', parsed);
          break;
        case 'theme':
          onUpdateProjectField('theme', parsed);
          break;
        case 'scene_planning':
          onUpdateProjectField('scenes', parsed);
          break;
      }
      setIsEditing(false);
    } catch (err: any) {
      alert(`Invalid JSON format: ${err.message}`);
    }
  };

  return (
    <div className="bg-[#121214] border border-[#27272A] rounded-xl p-6 shadow-xl relative overflow-hidden">
      {/* Agent Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#27272A]">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 rounded-xl bg-[#09090B] border border-[#27272A] flex items-center justify-center shrink-0 shadow-sm">
            <Bot className="w-6.5 h-6.5 text-indigo-400" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-indigo-950/80 text-indigo-400 border border-indigo-800/60 font-bold">
                {agent.department}
              </span>
              {isCompleted && (
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 font-semibold">
                  Output Generated
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold text-white mt-1 tracking-tight">
              {agent.name} Agent ({agent.role})
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {agent.description}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {agentData && !isEditing && (
            <button
              id="btn-edit-agent-json"
              onClick={handleStartEdit}
              className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300 bg-[#18181b] hover:bg-[#27272a] hover:text-white rounded-lg border border-[#27272A] transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-indigo-400" />
              <span>Edit Output</span>
            </button>
          )}

          <button
            id={`btn-run-agent-${activePhase}`}
            onClick={() => {
              if (activePhase === 'seed') {
                onRunAgent('seed', seedInput);
              } else {
                onRunAgent(activePhase);
              }
            }}
            disabled={isGenerating}
            className="flex items-center space-x-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-md transition-all disabled:opacity-50 cursor-pointer"
          >
            {isGenerating ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
            <span>{isCompleted ? `Re-Run ${agent.name}` : `Run ${agent.name}`}</span>
          </button>
        </div>
      </div>

      {/* Special Input Form for Seed Agent */}
      {activePhase === 'seed' && (
        <div className="mt-6 bg-[#09090B] border border-[#27272A] rounded-xl p-4">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 mb-3 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Story Brainstorming Seed Input</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
            <div>
              <label className="block text-[10px] uppercase tracking-wider font-semibold text-slate-400 mb-1">Genre</label>
              <input
                type="text"
                value={seedInput.genre}
                onChange={(e) => setSeedInput({ ...seedInput, genre: e.target.value })}
                className="w-full bg-[#121214] border border-[#27272A] rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                placeholder="e.g. Xianxia Martial Arts, Cyberpunk Noir"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider font-semibold text-slate-400 mb-1">Source Inspiration</label>
              <input
                type="text"
                value={seedInput.sourceInspiration}
                onChange={(e) => setSeedInput({ ...seedInput, sourceInspiration: e.target.value })}
                className="w-full bg-[#121214] border border-[#27272A] rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                placeholder="e.g. Murim lore, Blade Runner"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider font-semibold text-slate-400 mb-1">Target Reader</label>
              <input
                type="text"
                value={seedInput.targetAudience}
                onChange={(e) => setSeedInput({ ...seedInput, targetAudience: e.target.value })}
                className="w-full bg-[#121214] border border-[#27272A] rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                placeholder="e.g. Adult Fantasy & Mystery readers"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider font-semibold text-slate-400 mb-1">Raw Story Idea / Premise</label>
            <textarea
              rows={3}
              value={seedInput.ideaText}
              onChange={(e) => setSeedInput({ ...seedInput, ideaText: e.target.value })}
              className="w-full bg-[#121214] border border-[#27272A] rounded-lg p-2.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
              placeholder="Describe your story idea..."
            />
          </div>
        </div>
      )}

      {/* Main Output Display / JSON Editor */}
      <div className="mt-6">
        {isEditing ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="uppercase text-[10px] tracking-wider font-semibold text-indigo-400">Edit Agent JSON Bible Data Directly:</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-3 py-1 bg-[#18181b] text-slate-300 rounded hover:bg-[#27272a]"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="flex items-center space-x-1 px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-500 font-semibold"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
            <textarea
              rows={16}
              value={jsonDraft}
              onChange={(e) => setJsonDraft(e.target.value)}
              className="w-full font-mono text-xs bg-[#09090B] border border-[#27272A] rounded-xl p-4 text-emerald-400 focus:outline-none focus:border-indigo-500"
            />
          </div>
        ) : agentData ? (
          <div className="bg-[#09090B] border border-[#27272A] rounded-xl p-5">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#27272A]">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 flex items-center space-x-1.5">
                <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                <span>Generated Specialist Output</span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono">
                SCHEMA: {activePhase.toUpperCase()}
              </span>
            </div>

            {/* Pretty Visual Cards for Data */}
            <pre className="whitespace-pre-wrap font-mono text-xs text-slate-300 bg-[#121214] p-4 rounded-lg border border-[#27272A] max-h-[500px] overflow-y-auto leading-relaxed">
              {JSON.stringify(agentData, null, 2)}
            </pre>
          </div>
        ) : (
          <div className="text-center py-12 bg-[#09090B] border border-dashed border-[#27272A] rounded-xl">
            <Bot className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h4 className="text-sm font-semibold text-slate-300">
              No Output Generated Yet for {agent.name} Agent
            </h4>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              Click &quot;Run {agent.name}&quot; above to let this specialist process the story bible and generate detailed structural rules.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
