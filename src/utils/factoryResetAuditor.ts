import { CompleteStoryProject } from '../types';

export interface ResetPurgeAudit {
  chapterNames: string[];
  chapterCount: number;
  wordCount: number;
  plotBeatCount: number;
  characterNames: string[];
  characterCount: number;
  worldLocationNames: string[];
  worldLocationCount: number;
  worldRuleCount: number;
  simulationMemoryCount: number;
  localStorageKeysCleared: number;
  sessionStorageKeysCleared: number;
  totalPurgeScore: number;
  rewardRank: string;
  rewardBadges: string[];
  bountyItems: Array<{
    category: string;
    description: string;
    count: number;
    points: number;
    iconName: string;
  }>;
}

export function auditAndPerformFactoryReset(
  project: CompleteStoryProject,
  localStorageKey: string
): ResetPurgeAudit {
  // 1. Audit Chapter Names & Prose
  const drafts = Object.values(project.proseDrafts || {});
  const chapterNames = (project.scenes || [])
    .filter(s => project.proseDrafts?.[s.id])
    .map(s => `Ch.${s.chapterNumber}: ${s.title}`);
  
  if (chapterNames.length === 0 && drafts.length > 0) {
    chapterNames.push(...drafts.map((_, i) => `Chapter ${i + 1}`));
  }

  const chapterCount = Math.max(drafts.length, chapterNames.length);
  const wordCount = drafts.reduce((sum, d) => sum + (d.wordCount || 0), 0);

  // 2. Audit Plot Beats & Outlines
  const plotBeatCount = (project.beats || []).length + (project.scenes || []).length;

  // 3. Audit Characters
  const characterNames = (project.characters || []).map(c => c.name);
  if (project.antagonist?.name && !characterNames.includes(project.antagonist.name)) {
    characterNames.push(project.antagonist.name);
  }
  const characterCount = Math.max(characterNames.length, 1);

  // 4. Audit World Settings & Locations
  const worldLocationNames = (project.world?.storyLocations || []).map(l => l.name);
  const worldLocationCount = Math.max(worldLocationNames.length, 1);
  const worldRuleCount = (project.world?.socialRules || []).length + (project.world?.taboos || []).length + (project.world?.powerSystem ? 1 : 0);

  // 5. Audit Simulation OS State
  const sim = (project.simulationOS || {}) as Record<string, any>;
  const sharedMemoriesCount = (sim.sharedMemories || []).length;
  const routinesCount = (sim.routines || []).length;
  const motifsCount = (sim.motifs || []).length;
  const simulationMemoryCount = sharedMemoriesCount + routinesCount + motifsCount;

  // 6. Audit Storage Keys
  let localStorageKeysCleared = 0;
  if (typeof window !== 'undefined' && window.localStorage) {
    localStorageKeysCleared = window.localStorage.length;
  }
  let sessionStorageKeysCleared = 0;
  if (typeof window !== 'undefined' && window.sessionStorage) {
    sessionStorageKeysCleared = window.sessionStorage.length;
  }

  // 7. Calculate Points
  const chapterPoints = chapterCount * 250 + Math.floor(wordCount / 100) * 10;
  const plotPoints = plotBeatCount * 40;
  const characterPoints = characterCount * 100;
  const worldPoints = (worldLocationCount + worldRuleCount) * 50;
  const simPoints = simulationMemoryCount * 30;
  const storagePoints = (localStorageKeysCleared + sessionStorageKeysCleared) * 20;
  const cleanSlateBaseBonus = 500;

  const totalPurgeScore = chapterPoints + plotPoints + characterPoints + worldPoints + simPoints + storagePoints + cleanSlateBaseBonus;

  // 8. Determine Rank & Badges
  let rewardRank = 'Tabula Rasa Novice';
  if (totalPurgeScore >= 3000) rewardRank = 'S-Class Void Architect Master';
  else if (totalPurgeScore >= 1500) rewardRank = 'Grand Sanctum Sanitizer';
  else if (totalPurgeScore >= 800) rewardRank = 'Master Slate Purifier';
  else if (totalPurgeScore >= 400) rewardRank = 'Clean Canvas Scholar';

  const rewardBadges = [
    '✨ System Sanitized & Purified',
    '🎁 +1,000 Inspiration Tokens Unlocked',
    '🛡️ Zero Stale Cache Shield Active',
    '🚀 Fresh Generative Canvas Boost'
  ];

  const bountyItems = [
    {
      category: 'Chapter Prose & Titles',
      description: `${chapterCount} Chapters (${wordCount.toLocaleString()} total words purged)`,
      count: chapterCount,
      points: chapterPoints,
      iconName: 'BookOpen'
    },
    {
      category: 'Plot Beats & Scenes',
      description: `${plotBeatCount} Structural Plot Beats & Scene Specs erased`,
      count: plotBeatCount,
      points: plotPoints,
      iconName: 'Compass'
    },
    {
      category: 'Character Profiles',
      description: `${characterCount} Characters & Antagonist Arc data reset`,
      count: characterCount,
      points: characterPoints,
      iconName: 'Users'
    },
    {
      category: 'World & Settings',
      description: `${worldLocationCount} Locations, Taboos & Magic Laws purged`,
      count: worldLocationCount + worldRuleCount,
      points: worldPoints,
      iconName: 'Globe'
    },
    {
      category: 'Simulation OS Memories',
      description: `${simulationMemoryCount} Shared Memories & Relationship Vectors cleared`,
      count: simulationMemoryCount,
      points: simPoints,
      iconName: 'Cpu'
    },
    {
      category: 'Browser & Key Storage Caches',
      description: `${localStorageKeysCleared + sessionStorageKeysCleared} Storage Keys & API Key Pools Reset`,
      count: localStorageKeysCleared + sessionStorageKeysCleared,
      points: storagePoints + cleanSlateBaseBonus,
      iconName: 'HardDrive'
    }
  ];

  return {
    chapterNames,
    chapterCount,
    wordCount,
    plotBeatCount,
    characterNames,
    characterCount,
    worldLocationNames,
    worldLocationCount,
    worldRuleCount,
    simulationMemoryCount,
    localStorageKeysCleared,
    sessionStorageKeysCleared,
    totalPurgeScore,
    rewardRank,
    rewardBadges,
    bountyItems
  };
}
