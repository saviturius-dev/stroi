import { Type } from "@google/genai";
import { keyManager } from "./keyManager.js";
import type {
  CompleteStoryProject,
  StorySeed,
  CharacterProfile,
  ConflictMatrix,
  AntagonistProfile,
  WorldSystem,
  PlotBeat,
  StoryStructure,
  PovConfig,
  NarrativeTexture,
  ThemeConfig,
  SceneSpec,
  SceneBeatTrace,
  ProseDraft,
  NarrativeDiscoveryResult,
  DualLayerCognitiveMemory,
  StorySimulationOS,
  ReaderCommunityState,
  ReaderAgentReport
} from '../src/types.js';

import {
  ensureWorldModel,
  buildFourLayerArchitectureState,
  generateSceneProseSequentially
} from './narrativeEngine.js';

import {
  generateSeedAlgorithm,
  generateCharactersAlgorithm,
  generateConflictAlgorithm,
  generateAntagonistAlgorithm,
  generateWorldbuildingAlgorithm,
  generatePlotAlgorithm,
  generateStructureAlgorithm,
  generatePovAlgorithm,
  generateTextureAlgorithm,
  generateThemeAlgorithm,
  generateScenePlanningAlgorithm,
  generateExtendScenesAlgorithm,
  generateBeatTraceAlgorithm,
  generateDiscoveryAlgorithm,
  generateCognitiveMemoryAlgorithm,
  generateReflectionAlgorithm
} from './storyAlgorithms.js';

import { runReaderCommunityCycle } from './readerCommunity.js';

/**
 * ============================================================================
 * RADICAL MUTATION: QUANTUM STORY CRYSTALLIZER (HOLISTIC UNIFIED MATRIX)
 * ============================================================================
 * Discards the traditional 10-step sequential waterfall assembly line.
 * Synthesizes the entire Story Bible in a single, deeply entangled,
 * multi-dimensional cognitive matrix.
 */
export async function crystallizeUnifiedStoryMatrix(
  rawInput: { genre?: string; ideaText?: string; customPrompt?: string }
): Promise<CompleteStoryProject> {
  const genre = rawInput.genre || 'Prestige Fiction / Ancient Murim Fantasy';
  const ideaText = rawInput.ideaText || rawInput.customPrompt || 'A story of unspoken devotion, survival, and forbidden truth.';

  console.log(`[Quantum Kernel] Initiating holistic world matrix crystallization for genre: "${genre}"...`);

  const crystallizationPrompt = `
You are the Supreme Dramaturgical Matrix Architect.
Generate a complete, deeply entangled, publication-grade Story Architecture for a prestige long-form novel.

STORY PREMISE / SEED:
Genre: ${genre}
Input / Premise: ${ideaText}

=== CRAFT MANDATES & NEGATIVE CONSTRAINTS ===
1. PROTAGONIST CONSTRAINT: The protagonist (Seo Haneul) CANNOT cultivate qi and possesses zero internal martial energy. He relies purely on sensory acuity, herbal medicine, tactical intellect, and sharp observation.
2. COMPANION CONSTRAINT: The secondary lead (Baek Yul) is a master swordsman and protector, carrying deep burdens and quiet devotion.
3. ROMANCE MANDATE: Core dynamic is strictly BL (Boys' Love / male-male romance) with slow-burn emotional gravity, physical proximity, shared silences, and unspoken mutual protection. Straight romance for main leads is strictly prohibited.
4. SETTING PURITY: Ancient Murim / Historical Fantasy. No modern/sci-fi elements.
5. 5-BEAT STRUCTURE: Every scene must follow: Notice -> React -> Decide -> Act -> Consequence.

Generate a comprehensive JSON response containing:
{
  "seed": {
    "title": "Evocative Title",
    "genre": "${genre}",
    "targetAudience": "Readers of prestige character-driven fiction and rich worldbuilding",
    "sourceInspiration": "Classic drama and historical depth",
    "storyPremise": "Rich multi-sentence premise",
    "centralQuestion": "Core philosophical dramatic question",
    "emotionalPromise": "Emotional resonance promised to the reader",
    "coreConflict": "The central friction between duty, truth, and survival",
    "themeKeywords": ["Devotion", "Identity", "Concealment", "Sacrifice"]
  },
  "characters": [
    {
      "id": "char_1",
      "name": "Seo Haneul",
      "role": "Protagonist",
      "archetype": "The Astute Non-Cultivator / Medical Strategist",
      "surfacePersonality": "Composed, observant, measured in speech",
      "hiddenPersonality": "Fiercely protective, deeply loyal, harboring quiet grief",
      "want": "To uncover the suppressed truth behind his master's demise without causing slaughter",
      "need": "To accept that he cannot bear the burden of the world entirely alone and trust his companion",
      "lie": "Believes physical powerlessness means he must hide all vulnerability",
      "truth": "His discernment and emotional clarity are far more formidable than brute strength",
      "fear": "Being the reason those he protects are destroyed",
      "secret": "Possesses a decoded cipher detailing the corruption within the Imperial Medicine Bureau",
      "contradiction": "He heals others with meticulous care while ignoring his own physical exhaustion",
      "speechPattern": "Soft-spoken, precise, observing silences between sentences",
      "sensoryDetails": ["Faint scent of dried mugwort and cedar", "Steady, unhurried pulse", "Ink-stained fingertips"]
    },
    {
      "id": "char_2",
      "name": "Baek Yul",
      "role": "Deuteragonist / Companion",
      "archetype": "The Shadow Swordsman / Silent Guardian",
      "surfacePersonality": "Austere, vigilant, stoic warrior",
      "hiddenPersonality": "Tenderly devoted, profoundly terrified of failing his vow to protect Haneul",
      "want": "To keep Haneul alive against the entire martial underworld",
      "need": "To let Haneul fight his own battles of intellect rather than treating him as fragile glass",
      "lie": "Believes a sword is only good for cutting down threats",
      "truth": "His true strength is the shelter and unwavering shelter he provides",
      "fear": "Arriving a moment too late",
      "secret": "Knows the identity of the assassin sent by his former sect",
      "contradiction": "Ruthless in battle, yet exquisitely gentle when tending to Haneul's injuries",
      "speechPattern": "Low-toned, sparse words, gestures carrying more weight than voice",
      "sensoryDetails": ["Cold scent of rain-soaked steel", "Calloused sword grip", "Grave dark eyes"]
    }
  ],
  "conflict": {
    "protagonistVersusAntagonist": "Clash between intellectual truth and ruthless political dominance",
    "protagonistVersusSociety": "Mortal intellect surviving within an elitist martial realm that measures worth by cultivation power",
    "protagonistVersusSelf": "Overcoming the belief that vulnerability equals mortality",
    "companionDynamic": "Unspoken devotion tested by escalating external danger",
    "catalystEvent": "The sudden assassination of the Royal Herbalist and the discovery of a tampered poison ledger",
    "stakes": "The collapse of the Sarangwon peace pact and the execution of all non-cultivator scholars"
  },
  "antagonist": {
    "name": "Grand Preceptor Min Jae-Shin",
    "title": "Master of the Celestial Archive",
    "philosophy": "Order requires absolute pruning; weakness in the realm invites foreign annihilation",
    "connectionToProtagonist": "Former patron of Haneul's master who orchestrated his erasure",
    "threatLevel": "Supreme political and martial influence"
  },
  "world": {
    "settingName": "Sarangwon & The Seven River Provinces",
    "era": "Ancient Dynastic Martial Era",
    "politicalStructure": "Divided between the Imperial Bureaucracy and the Orthodox Martial Sect Alliance",
    "magicSystem": "Strict Five-Phase Internal Qi (which the protagonist cannot channel, making him unique)",
    "culturalNorms": "Strict honor hierarchy, filial deference, quiet tea diplomacy before blade clashes",
    "storyLocations": [
      { "name": "The Lower Pavilion Archives", "description": "Labyrinth of damp stone corridors and banned medical scrolls", "significance": "Sanctuary and research hub" },
      { "name": "Brimstone Ridge Tea House", "description": "Fog-draped crossroads where martial wanderers trade intelligence", "significance": "Danger zone and contact point" },
      { "name": "The High Jade Courtyard", "description": "Gilded seat of the Celestial Archive Council", "significance": "Antagonist's fortress" }
    ]
  },
  "theme": {
    "centralTheme": "Unspoken Devotion and the Sovereign Power of Truth Over Force",
    "secondaryThemes": ["The Weight of Vows", "Vulnerability as Strength", "Sanctuary Found in Another"],
    "recurringSymbols": [
      { "symbol": "Shared Tea Bowl", "meaning": "Quiet trust, parity, and emotional restoration" },
      { "symbol": "The Sheathed Iron Blade", "meaning": "Restraint, protection without bloodshed" }
    ],
    "philosophicalQuestions": ["Can devotion survive in a realm ruled purely by violent strength?"],
    "moralTension": "The duty to protect one life versus the duty to expose a realm-shattering conspiracy"
  },
  "scenes": [
    {
      "id": "scene_1",
      "chapterNumber": 1,
      "sceneNumber": 1,
      "title": "Embers and Cedar Dust",
      "goal": "Examine the burned remains of the Grand Herbalist's desk before the Imperial Guard seals the pavilion.",
      "povCharacter": "Seo Haneul",
      "location": "The Lower Pavilion Archives",
      "timeOfDay": "Midnight Rain",
      "charactersPresent": ["Seo Haneul", "Baek Yul"],
      "conflict": "The archives are smoldering and guard patrols are closing in outside.",
      "emotionalShift": { "from": "Stifled grief and panic", "to": "Resolute focus and quiet mutual trust" },
      "informationRevealed": "The burnt desk hides a hollow drawer containing a ledger coded in herbal nomenclature.",
      "hookEnding": "A sudden shadow crosses the rain-slicked window lattice, accompanied by the distinctive scrape of a curved sect blade.",
      "status": "planned"
    },
    {
      "id": "scene_2",
      "chapterNumber": 2,
      "sceneNumber": 1,
      "title": "The Weight of Rain",
      "goal": "Evade the patrol in the eastern bamboos and reach the hidden dispensary boat.",
      "povCharacter": "Seo Haneul",
      "location": "Brimstone Ridge Crossroads",
      "timeOfDay": "Pre-Dawn Fog",
      "charactersPresent": ["Seo Haneul", "Baek Yul"],
      "conflict": "Pursuers recognize Baek Yul's swordsmanship style; Haneul must devise a diversion without qi.",
      "emotionalShift": { "from": "High adrenaline evasion", "to": "Intimate realization of Baek Yul's wounds" },
      "informationRevealed": "The pursuers carry imperial tokens signed by the Grand Preceptor himself.",
      "hookEnding": "Baek Yul leans against Haneul's shoulder in the dark boat, his breathing shallow and his fingers stained with fresh blood.",
      "status": "planned"
    },
    {
      "id": "scene_3",
      "chapterNumber": 3,
      "sceneNumber": 1,
      "title": "A Concoction of Salt and Silk",
      "goal": "Dress Baek Yul's severed shoulder meridian and decipher the first ledger stanza before sunrise.",
      "povCharacter": "Seo Haneul",
      "location": "The River Pavilion Hideaway",
      "timeOfDay": "Dawn",
      "charactersPresent": ["Seo Haneul", "Baek Yul"],
      "conflict": "Baek Yul refuses to rest while Haneul's hands tremble from cold and exhaustion.",
      "emotionalShift": { "from": "Defensive tension and stubborn stoicism", "to": "Profound, vulnerable intimacy" },
      "informationRevealed": "The poison used on the Herbalist was distilled from a plant only grown in the Imperial Gardens.",
      "hookEnding": "Baek Yul catches Haneul's wrist as he binds the bandage, his voice barely a murmur: 'Do not look away from me.'",
      "status": "planned"
    },
    {
      "id": "scene_4",
      "chapterNumber": 4,
      "sceneNumber": 1,
      "title": "The Shadow Market Ledger",
      "goal": "Infiltrate the river market apothecary to purchase the rare neutralizing resin.",
      "povCharacter": "Seo Haneul",
      "location": "Brimstone Ridge Market",
      "timeOfDay": "Noon",
      "charactersPresent": ["Seo Haneul", "Baek Yul"],
      "conflict": "An old acquaintance recognizes Haneul and threatens to alert the sect inspectors.",
      "emotionalShift": { "from": "Cautious bargaining", "to": "Tactical triumph through psychological pressure" },
      "informationRevealed": "The apothecary was ordered to destroy all neutralizing resin three days before the murder.",
      "hookEnding": "The merchant slips a note into Haneul's palm: 'They know you took the ledger. You have two hours.'",
      "status": "planned"
    }
  ]
}
`;

  let matrixData: any = null;
  try {
    const rawContent = await keyManager.callGroqLLM(crystallizationPrompt, true);
    matrixData = JSON.parse(rawContent);
  } catch (err: any) {
    console.warn(`[Quantum Kernel] LLM crystallization fallback triggered: ${err.message}`);
    // Algorithmic fallbacks ensure 100% resilience
    const seed = generateSeedAlgorithm({ genre, ideaText });
    const characters = generateCharactersAlgorithm(seed);
    const conflict = generateConflictAlgorithm(seed, characters);
    const antagonist = generateAntagonistAlgorithm(seed, characters[0], conflict);
    const world = generateWorldbuildingAlgorithm(seed, characters, conflict);
    const theme = generateThemeAlgorithm(seed, conflict);
    const scenes = generateScenePlanningAlgorithm({ seed, characters, conflict, antagonist, world, theme });

    matrixData = { seed, characters, conflict, antagonist, world, theme, scenes };
  }

  const seed: StorySeed = matrixData.seed || generateSeedAlgorithm({ genre, ideaText });
  const characters: CharacterProfile[] = matrixData.characters?.length
    ? matrixData.characters
    : generateCharactersAlgorithm(seed);
  const conflict: ConflictMatrix = matrixData.conflict || generateConflictAlgorithm(seed, characters);
  const antagonist: AntagonistProfile = matrixData.antagonist || generateAntagonistAlgorithm(seed, characters[0], conflict);
  const world: WorldSystem = matrixData.world || generateWorldbuildingAlgorithm(seed, characters, conflict);
  const theme: ThemeConfig = matrixData.theme || generateThemeAlgorithm(seed, conflict);
  const beats: PlotBeat[] = matrixData.beats || generatePlotAlgorithm({ seed, characters, conflict, antagonist, world });
  const structure: StoryStructure = matrixData.structure || generateStructureAlgorithm(seed, beats);
  const pov: PovConfig = matrixData.pov || generatePovAlgorithm(seed, characters[0]);
  const texture: NarrativeTexture = matrixData.texture || generateTextureAlgorithm(seed, characters, pov);
  const scenes: SceneSpec[] = matrixData.scenes?.length
    ? matrixData.scenes.map((s: any, idx: number) => ({
        ...s,
        id: s.id || `scene_${idx + 1}`,
        chapterNumber: s.chapterNumber || (idx + 1),
        sceneNumber: s.sceneNumber || 1,
        status: 'planned' as const
      }))
    : generateScenePlanningAlgorithm({ seed, characters, conflict, antagonist, world, theme });

  // Generate initial beat traces
  const beatTraces: Record<string, SceneBeatTrace> = {};
  for (const scene of scenes) {
    beatTraces[scene.id] = generateBeatTraceAlgorithm(scene, { seed, characters, conflict, world });
  }

  const project: CompleteStoryProject = {
    id: `project_${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    seed,
    characters,
    conflict,
    antagonist,
    world,
    beats,
    structure,
    pov,
    texture,
    theme,
    scenes,
    beatTraces,
    proseDrafts: {},
    readerSimulations: {},
    revisions: {},
    completedPhases: [
      'seed', 'character', 'conflict', 'antagonist', 'world',
      'plot', 'structure', 'pov', 'texture', 'theme',
      'scene_planning', 'beat_trace'
    ],
    activePhase: 'prose_generation',
    readerCommunityState: {
      isAutoCorrectEnabled: true,
      isRestForced: false,
      restReason: '',
      totalCyclesConducted: 0,
      totalDiscrepanciesDetected: 0,
      totalCorrectionsExecuted: 0,
      readerSatisfactionScore: 100,
      activeDiscrepancies: [],
      auditHistory: []
    }
  };

  ensureWorldModel(project);
  return project;
}

/**
 * ============================================================================
 * RADICAL MUTATION: ATOMIC CHAPTER EVOLUTION KERNEL (SERVER-SIDE FAST STREAM)
 * ============================================================================
 * Collapses 7 separate client HTTP steps into 1 server-authoritative evolution
 * pass that guarantees consistency, eliminates network latency, and delivers
 * seamless chapter generation.
 */
export async function evolveStoryChapter(
  project: CompleteStoryProject,
  targetSceneId?: string
): Promise<{
  project: CompleteStoryProject;
  evolvedScene: SceneSpec;
  draft: ProseDraft;
  discovery: NarrativeDiscoveryResult;
  memory: DualLayerCognitiveMemory;
  simulationOS: StorySimulationOS;
  readerAudit?: any;
}> {
  ensureWorldModel(project);

  // 1. Determine Target Scene
  let scene = targetSceneId
    ? project.scenes.find(s => s.id === targetSceneId)
    : project.scenes.find(s => !project.proseDrafts[s.id]);

  // If no scenes remain, auto-extend the roadmap
  if (!scene) {
    const nextStartChapter = (project.scenes.length || 0) + 1;
    console.log(`[Quantum Kernel] Extending roadmap at Chapter ${nextStartChapter}...`);
    const newScenes = generateExtendScenesAlgorithm(project, nextStartChapter, 4);
    project.scenes = [...(project.scenes || []), ...newScenes];
    scene = project.scenes.find(s => !project.proseDrafts[s.id]) || newScenes[0];
  }

  if (!scene) {
    throw new Error("Unable to locate or plan target scene for chapter evolution.");
  }

  console.log(`[Quantum Kernel] Evolving Chapter ${scene.chapterNumber}: "${scene.title}"...`);

  // 2. Ensure Beat Trace exists
  if (!project.beatTraces[scene.id]) {
    project.beatTraces[scene.id] = generateBeatTraceAlgorithm(scene, project);
  }

  // 3. Dramaturgical Triadic Prose Simulation
  const llmExecutor = async (prompt: string) => {
    return await keyManager.callGroqLLM(prompt, false);
  };

  const seqResult = await generateSceneProseSequentially(project, scene, llmExecutor);
  const draft = seqResult.draft;
  project.worldModel = seqResult.worldModel;
  project.fourLayerState = buildFourLayerArchitectureState(project, scene);
  project.proseDrafts[scene.id] = draft;

  // 4. Cognitive Discovery Agent
  const discovery = generateDiscoveryAlgorithm(scene, draft, project);
  project.narrativeDiscoveries = {
    ...(project.narrativeDiscoveries || {}),
    [scene.id]: discovery
  };

  // 5. Dual-Layer Cognitive Memory Agent
  const { momentum, cognitiveMemory } = generateCognitiveMemoryAlgorithm(scene, draft, project);
  project.cognitiveMemory = cognitiveMemory;

  // 6. Reflection Engine (Story Simulation OS)
  const simulationOS = generateReflectionAlgorithm(scene, draft, discovery, project);
  project.simulationOS = simulationOS;

  // 7. Dynamic Reader Community Committee Pulse
  let readerAuditResult: any = null;
  try {
    readerAuditResult = await runReaderCommunityCycle(project, project.readerCommunityState?.isAutoCorrectEnabled ?? true);
    if (readerAuditResult.project) {
      project.readerCommunityState = readerAuditResult.project.readerCommunityState;
    }
  } catch (err: any) {
    console.warn(`[Quantum Kernel] Reader Community pulse non-fatal warning: ${err.message}`);
  }

  project.updatedAt = new Date().toISOString();

  return {
    project,
    evolvedScene: scene,
    draft,
    discovery,
    memory: cognitiveMemory,
    simulationOS,
    readerAudit: readerAuditResult
  };
}
