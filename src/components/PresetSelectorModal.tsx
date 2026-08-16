import React, { useState } from 'react';
import { X, Sparkles, BookOpen, ArrowRight } from 'lucide-react';
import { STORY_PRESETS, StoryPreset } from '../data/presets';
import { StorySeed } from '../types';

interface PresetSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPreset: (seed: StorySeed) => void;
}

export const PresetSelectorModal: React.FC<PresetSelectorModalProps> = ({
  isOpen,
  onClose,
  onSelectPreset
}) => {
  const [customIdea, setCustomIdea] = useState('');
  const [customGenre, setCustomGenre] = useState('');

  if (!isOpen) return null;

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customIdea.trim()) return;

    const seed: StorySeed = {
      title: 'Custom Novel Idea',
      genre: customGenre || 'General Fiction',
      targetAudience: 'General Readers',
      readerExpectations: 'Engaging character development and high stakes',
      storyPremise: customIdea,
      centralQuestion: 'What lies at the heart of this struggle?',
      emotionalPromise: 'Tension, intrigue, and resolution.',
      coreConflict: customIdea,
      themeKeywords: ['Identity', 'Choice', 'Conflict']
    };

    onSelectPreset(seed);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#09090B]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#121214] border border-[#27272A] rounded-2xl max-w-3xl w-full p-6 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#27272A] pb-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Select Story Concept or Preset</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-[#18181B] rounded-lg border border-transparent hover:border-[#27272A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Custom Wizard Input */}
        <form onSubmit={handleCustomSubmit} className="bg-[#09090B] border border-[#27272A] rounded-xl p-4 space-y-3">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 flex items-center space-x-1.5">
            <BookOpen className="w-4 h-4" />
            <span>Create Custom Story Idea</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Genre</label>
              <input
                type="text"
                value={customGenre}
                onChange={(e) => setCustomGenre(e.target.value)}
                placeholder="e.g., Urban Fantasy, Sci-Fi Thriller"
                className="w-full bg-[#121214] border border-[#27272A] rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Premise / Concept Idea</label>
              <input
                type="text"
                value={customIdea}
                onChange={(e) => setCustomIdea(e.target.value)}
                placeholder="e.g. A disgraced memory detective discovers a sentient soul backup in his neural chip..."
                className="w-full bg-[#121214] border border-[#27272A] rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={!customIdea.trim()}
            className="w-full flex items-center justify-center space-x-2 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold uppercase tracking-wider shadow transition-colors disabled:opacity-50"
          >
            <span>Start Writers&apos; Room Pipeline with Custom Idea</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Predefined Presets */}
        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
            Or Choose from Preset Story Architecture Seeds
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STORY_PRESETS.map((preset: StoryPreset) => (
              <button
                key={preset.id}
                onClick={() => {
                  onSelectPreset(preset.seed);
                  onClose();
                }}
                className="text-left bg-[#09090B] hover:bg-[#18181B] border border-[#27272A] hover:border-indigo-500/80 p-4 rounded-xl transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                    {preset.genre}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                </div>
                <h5 className="text-xs font-bold text-white group-hover:text-indigo-200 uppercase tracking-wider">
                  {preset.name}
                </h5>
                <p className="text-xs text-slate-400 line-clamp-2">
                  {preset.tagline}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
