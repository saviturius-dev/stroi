import React, { useState } from 'react';
import {
  BookOpen,
  Users,
  Zap,
  Globe,
  GitCommit,
  Compass,
  ShieldAlert,
  Flame,
  Award,
  Eye,
  Volume2
} from 'lucide-react';
import { CompleteStoryProject } from '../types';
import { safeText } from '../utils/safeRender';

interface StoryBibleViewProps {
  project: CompleteStoryProject;
}

export const StoryBibleView: React.FC<StoryBibleViewProps> = ({ project }) => {
  const [activeTab, setActiveTab] = useState<'seed' | 'characters' | 'conflict' | 'world' | 'plot' | 'tone'>('seed');

  const { seed, characters, conflict, antagonist, world, beats, structure, pov, texture, theme } = project;

  return (
    <div className="space-y-6">
      {/* Sub-navigation tabs */}
      <div className="flex items-center space-x-2 border-b border-[#27272A] pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('seed')}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
            activeTab === 'seed'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-[#121214]'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>01. Premise & Seed</span>
        </button>

        <button
          onClick={() => setActiveTab('characters')}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
            activeTab === 'characters'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-[#121214]'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>02. Character Bibles ({characters.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('conflict')}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
            activeTab === 'conflict'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-[#121214]'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>03. Conflict & Antagonist</span>
        </button>

        <button
          onClick={() => setActiveTab('world')}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
            activeTab === 'world'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-[#121214]'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>04. World System</span>
        </button>

        <button
          onClick={() => setActiveTab('plot')}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
            activeTab === 'plot'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-[#121214]'
          }`}
        >
          <GitCommit className="w-3.5 h-3.5" />
          <span>05. Plot & Structure</span>
        </button>

        <button
          onClick={() => setActiveTab('tone')}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
            activeTab === 'tone'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-[#121214]'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>06. POV, Texture & Theme</span>
        </button>
      </div>

      {/* Tab 1: Premise & Seed */}
      {activeTab === 'seed' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 shadow-lg space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-indigo-400" />
              <span>Core Story Premise</span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed bg-[#09090B] p-4 rounded-lg border border-[#27272A]">
              {seed.storyPremise || "No premise generated yet."}
            </p>

            <div className="space-y-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Central Dramatic Question</span>
                <p className="text-xs text-amber-200 font-medium italic mt-0.5">
                  &quot;{seed.centralQuestion}&quot;
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Emotional Promise</span>
                <p className="text-xs text-slate-300 mt-0.5">
                  {seed.emotionalPromise}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Core Driving Conflict</span>
                <p className="text-xs text-slate-300 mt-0.5">
                  {seed.coreConflict}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 shadow-lg space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Target & Expectations</span>
            </h3>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                <span className="font-semibold text-slate-400 block mb-1 uppercase text-[10px] tracking-wider">Genre & Style:</span>
                <span className="text-slate-200 font-mono">{seed.genre}</span>
              </div>

              {seed.sourceInspiration && (
                <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                  <span className="font-semibold text-slate-400 block mb-1 uppercase text-[10px] tracking-wider">Source Inspiration:</span>
                  <span className="text-slate-200">{seed.sourceInspiration}</span>
                </div>
              )}

              <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                <span className="font-semibold text-slate-400 block mb-1 uppercase text-[10px] tracking-wider">Target Reader Expectations:</span>
                <span className="text-slate-200">{safeText(seed.readerExpectations)}</span>
              </div>

              <div>
                <span className="font-semibold text-slate-400 block mb-2 uppercase text-[10px] tracking-wider">Thematic Keywords:</span>
                <div className="flex flex-wrap gap-1.5">
                  {seed.themeKeywords?.map((kw, i) => (
                    <span key={i} className="px-2.5 py-1 rounded bg-indigo-950/80 text-indigo-300 border border-indigo-800/60 text-[10px] font-mono font-semibold">
                      #{safeText(kw)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Character Bibles */}
      {activeTab === 'characters' && (
        <div className="space-y-6">
          {characters.length === 0 ? (
            <div className="p-8 text-center text-slate-400 bg-[#121214] border border-[#27272A] rounded-xl">
              No character bibles generated yet. Run Phase 1 (Characterization Agent).
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {characters.map((char) => (
                <div key={char.id} className="bg-[#121214] border border-[#27272A] rounded-xl p-5 shadow-lg space-y-4">
                  <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-indigo-950/80 text-indigo-400 border border-indigo-800/60 font-bold">
                        {char.role}
                      </span>
                      <h4 className="text-lg font-bold text-white mt-1">{char.name}</h4>
                    </div>
                  </div>

                  {/* Want, Need, Lie, Truth Matrix */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                      <span className="text-indigo-400 font-bold uppercase text-[10px] tracking-wider block">Conscious Want</span>
                      <p className="text-slate-200 mt-0.5">{char.want}</p>
                    </div>

                    <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                      <span className="text-purple-400 font-bold uppercase text-[10px] tracking-wider block">Emotional Need</span>
                      <p className="text-slate-200 mt-0.5">{char.need}</p>
                    </div>

                    <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                      <span className="text-red-400 font-bold uppercase text-[10px] tracking-wider block">False Lie Believed</span>
                      <p className="text-slate-200 mt-0.5">{char.lie}</p>
                    </div>

                    <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                      <span className="text-emerald-400 font-bold uppercase text-[10px] tracking-wider block">Truth to Accept</span>
                      <p className="text-slate-200 mt-0.5">{char.truth}</p>
                    </div>
                  </div>

                  {/* Personality & Contradiction */}
                  <div className="space-y-2 text-xs">
                    <div className="bg-[#09090B] p-2.5 rounded border border-[#27272A]">
                      <span className="text-amber-400 font-bold uppercase text-[10px] tracking-wider block">Core Contradiction:</span>
                      <p className="text-slate-300 mt-0.5 italic">{char.contradiction}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-slate-400 font-semibold block uppercase text-[10px] tracking-wider">Surface Personality:</span>
                        <p className="text-slate-300 mt-0.5">{char.surfacePersonality}</p>
                      </div>
                      <div>
                        <span className="text-slate-400 font-semibold block uppercase text-[10px] tracking-wider">Hidden Inner Life:</span>
                        <p className="text-slate-300 mt-0.5">{char.hiddenPersonality}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#27272A]">
                      <div>
                        <span className="text-slate-400 font-semibold block uppercase text-[10px] tracking-wider">Strength:</span>
                        <p className="text-emerald-300">{char.strength}</p>
                      </div>
                      <div>
                        <span className="text-slate-400 font-semibold block uppercase text-[10px] tracking-wider">Weakness:</span>
                        <p className="text-red-300">{char.weakness}</p>
                      </div>
                      <div>
                        <span className="text-slate-400 font-semibold block uppercase text-[10px] tracking-wider">Deep Secret:</span>
                        <p className="text-amber-300">{char.secret}</p>
                      </div>
                    </div>
                  </div>

                  {/* Relationships */}
                  {char.relationshipMap && char.relationshipMap.length > 0 && (
                    <div className="border-t border-[#27272A] pt-3">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">Relationship Dynamics:</span>
                      <div className="space-y-1">
                        {char.relationshipMap.map((rel, idx) => (
                          <div key={idx} className="text-xs bg-[#09090B] p-2 rounded border border-[#27272A] flex justify-between items-center">
                            <span className="font-medium text-indigo-300">vs {rel.targetName}:</span>
                            <span className="text-slate-400">{rel.relationship} ({rel.dynamic})</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Visual Avatar Prompt */}
                  {char.avatarPrompt && (
                    <div className="bg-indigo-950/40 border border-indigo-900/60 p-2.5 rounded text-[11px] text-indigo-200">
                      <span className="font-bold block text-indigo-400 uppercase text-[10px] tracking-wider">Illustration Prompt:</span>
                      <p className="italic">{char.avatarPrompt}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Conflict Matrix & Antagonist */}
      {activeTab === 'conflict' && (
        <div className="space-y-6">
          {/* Conflict Matrix */}
          <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 shadow-lg">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Multi-Layered Conflict Matrix</span>
            </h3>

            {conflict ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#09090B] p-4 rounded-lg border border-[#27272A]">
                  <span className="text-indigo-400 font-bold uppercase tracking-widest text-[10px] block mb-1">Internal Conflict</span>
                  <p className="text-slate-200 leading-relaxed">{safeText(conflict.internalConflict)}</p>
                </div>

                <div className="bg-[#09090B] p-4 rounded-lg border border-[#27272A]">
                  <span className="text-red-400 font-bold uppercase tracking-widest text-[10px] block mb-1">External Threat</span>
                  <p className="text-slate-200 leading-relaxed">{safeText(conflict.externalConflict)}</p>
                </div>

                <div className="bg-[#09090B] p-4 rounded-lg border border-[#27272A]">
                  <span className="text-purple-400 font-bold uppercase tracking-widest text-[10px] block mb-1">Social / Clan Friction</span>
                  <p className="text-slate-200 leading-relaxed">{safeText(conflict.socialConflict)}</p>
                </div>

                <div className="bg-[#09090B] p-4 rounded-lg border border-[#27272A]">
                  <span className="text-amber-400 font-bold uppercase tracking-widest text-[10px] block mb-1">Philosophical Clash</span>
                  <p className="text-slate-200 leading-relaxed">{safeText(conflict.philosophicalConflict)}</p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">Conflict matrix not generated yet.</p>
            )}

            {conflict?.escalationBeats && (
              <div className="mt-4 pt-4 border-t border-[#27272A]">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-2">Escalation Arc Beats:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
                  {conflict.escalationBeats.map((beat, idx) => (
                    <div key={idx} className="bg-[#09090B] p-3 rounded border border-[#27272A]">
                      <span className="text-amber-400 font-mono font-bold block mb-1 text-[10px]">STEP 0{idx + 1}</span>
                      <p className="text-slate-300">{safeText(beat)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Antagonist Foil Profile */}
          {antagonist && (
            <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 shadow-lg space-y-4">
              <div className="flex items-center space-x-2 text-red-400">
                <ShieldAlert className="w-5 h-5" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Antagonist Foil: {antagonist.name}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                  <span className="font-bold text-slate-400 block mb-1 uppercase text-[10px] tracking-wider">Antagonist Goal:</span>
                  <p className="text-slate-200">{antagonist.goal}</p>
                </div>

                <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                  <span className="font-bold text-emerald-400 block mb-1 uppercase text-[10px] tracking-wider">Why They Believe They Are Right:</span>
                  <p className="text-slate-200">{antagonist.whyRight}</p>
                </div>

                <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                  <span className="font-bold text-slate-400 block mb-1 uppercase text-[10px] tracking-wider">Worldview & Philosophy:</span>
                  <p className="text-slate-200">{antagonist.worldview}</p>
                </div>

                <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                  <span className="font-bold text-amber-400 block mb-1 uppercase text-[10px] tracking-wider">Mirror Relationship to Hero:</span>
                  <p className="text-slate-200">{antagonist.mirrorRelationship}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Worldbuilding System */}
      {activeTab === 'world' && (
        <div className="space-y-6">
          {world ? (
            <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 shadow-lg space-y-5">
              <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
                <div className="flex items-center space-x-2">
                  <Globe className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">{world.name || "World System"}</h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="bg-[#09090B] p-3.5 rounded-lg border border-[#27272A]">
                  <span className="font-bold text-indigo-400 block mb-1 uppercase text-[10px] tracking-wider">Geography & Environment</span>
                  <p className="text-slate-300">{world.geography}</p>
                </div>

                <div className="bg-[#09090B] p-3.5 rounded-lg border border-[#27272A]">
                  <span className="font-bold text-purple-400 block mb-1 uppercase text-[10px] tracking-wider">Political & Economic Structure</span>
                  <p className="text-slate-300">{world.politicalStructure} | Economy: {world.economy}</p>
                </div>

                <div className="bg-[#09090B] p-3.5 rounded-lg border border-[#27272A]">
                  <span className="font-bold text-amber-400 block mb-1 uppercase text-[10px] tracking-wider">Power System & Magic</span>
                  <p className="text-slate-300">
                    {typeof world.powerSystem === 'object'
                      ? ((world.powerSystem as any)?.description || (world.powerSystem as any)?.rules || JSON.stringify(world.powerSystem))
                      : String(world.powerSystem || 'N/A')}
                  </p>
                </div>
              </div>

              {/* Character Impact Layer */}
              {world.impactLayer && (
                <div className="bg-indigo-950/40 border border-indigo-900/60 p-4 rounded-xl space-y-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 flex items-center space-x-2">
                    <Flame className="w-4 h-4 text-amber-400" />
                    <span>Character Impact Matrix (World as Pressure System)</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="text-red-400 font-bold block uppercase text-[10px] tracking-wider">Hero Suffers Because:</span>
                      <p className="text-slate-200 mt-0.5">{world.impactLayer.characterSuffering}</p>
                    </div>
                    <div>
                      <span className="text-emerald-400 font-bold block uppercase text-[10px] tracking-wider">Who Benefits:</span>
                      <p className="text-slate-200 mt-0.5">{world.impactLayer.characterBenefit}</p>
                    </div>
                    <div>
                      <span className="text-amber-400 font-bold block uppercase text-[10px] tracking-wider">Conflict Trigger:</span>
                      <p className="text-slate-200 mt-0.5">{world.impactLayer.conflictTrigger}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Locations */}
              {world.storyLocations && world.storyLocations.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Key Story Locations</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {world.storyLocations.map((loc, i) => (
                      <div key={i} className="bg-[#09090B] p-3 rounded-lg border border-[#27272A] text-xs">
                        <span className="font-bold text-indigo-300 block mb-1">{loc.name}</span>
                        <p className="text-slate-400 mb-2">{loc.description}</p>
                        <span className="text-[10px] text-amber-300 italic block">Significance: {loc.significance}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs text-slate-400">World system not generated yet.</p>
          )}
        </div>
      )}

      {/* Tab 5: Plot & Structure */}
      {activeTab === 'plot' && (
        <div className="space-y-6">
          {structure && (
            <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 shadow-lg flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                  Framework: {structure.frameworkName}
                </span>
                <p className="text-xs text-slate-300 mt-2">
                  <strong>Pacing Note:</strong> {structure.pacingNote}
                </p>
              </div>
            </div>
          )}

          <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 shadow-lg space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <GitCommit className="w-4 h-4 text-indigo-400" />
              <span>Causality-Driven Plot Beat Sheet</span>
            </h3>

            {beats.length === 0 ? (
              <p className="text-xs text-slate-400">Plot beats not generated yet.</p>
            ) : (
              <div className="space-y-3">
                {beats.map((beat, idx) => (
                  <div key={beat.id} className="bg-[#09090B] p-4 rounded-xl border border-[#27272A] relative pl-10">
                    <div className="absolute left-3 top-4 w-5 h-5 rounded-full bg-indigo-950 border border-indigo-700 text-[10px] font-mono font-bold text-indigo-300 flex items-center justify-center">
                      {idx + 1}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-amber-400">{beat.phaseName}: {beat.title}</span>
                      <span className="text-[10px] text-slate-500 font-mono">Tone: {beat.emotionalTone}</span>
                    </div>
                    <p className="text-xs text-slate-200 mt-1 leading-relaxed">{beat.summary}</p>
                    <div className="mt-2 text-[11px] bg-indigo-950/40 border border-indigo-900/60 p-2 rounded text-indigo-200">
                      <strong>Causality Chain:</strong> {beat.causalityReason}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 6: POV, Texture & Theme */}
      {activeTab === 'tone' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* POV & Narrator */}
          <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 shadow-lg space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Eye className="w-4 h-4 text-indigo-400" />
              <span>POV & Voice Architecture</span>
            </h3>

            {pov ? (
              <div className="space-y-2 text-xs">
                <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A] flex justify-between">
                  <span className="text-slate-400 font-semibold uppercase text-[10px]">Narrator Type:</span>
                  <span className="font-bold text-indigo-300">{pov.narratorType} ({pov.distance})</span>
                </div>
                <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                  <span className="text-slate-400 block font-semibold uppercase text-[10px] mb-1">Knowledge Limit:</span>
                  <p className="text-slate-300">{pov.knowledgeLimit}</p>
                </div>
                <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                  <span className="text-slate-400 block font-semibold uppercase text-[10px] mb-1">Voice Style & Rhythm:</span>
                  <p className="text-slate-300">{pov.voiceStyle} | {pov.sentenceRhythm}</p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">POV configuration missing.</p>
            )}
          </div>

          {/* Texture & Theme */}
          <div className="bg-[#121214] border border-[#27272A] rounded-xl p-5 shadow-lg space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Volume2 className="w-4 h-4 text-amber-400" />
              <span>Sensory Texture & Motifs</span>
            </h3>

            {texture && (
              <div className="space-y-2 text-xs">
                <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                  <span className="text-slate-400 font-semibold uppercase text-[10px] block mb-1">Sensory Focus Rules:</span>
                  <ul className="list-disc list-inside text-slate-300 space-y-1">
                    {texture.sensoryRules?.map((rule, idx) => (
                      <li key={idx}>{safeText(rule)}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                  <span className="text-slate-400 font-semibold uppercase text-[10px] block mb-1">Metaphor Framework:</span>
                  <p className="text-slate-300">{texture.metaphorStyle}</p>
                </div>
              </div>
            )}

            {theme && (
              <div className="pt-3 border-t border-[#27272A] space-y-2 text-xs">
                <span className="text-indigo-400 font-bold uppercase text-[10px] block">Central Philosophical Theme:</span>
                <p className="text-slate-200 font-medium">{theme.centralTheme}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
