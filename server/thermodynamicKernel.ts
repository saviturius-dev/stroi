import { keyManager } from './keyManager.js';
import type {
  CompleteStoryProject,
  StoryOrganismState,
  TeleologicalSingularity,
  CharacterWavefunction,
  StoryOrganismMutationEntry,
  SceneSpec
} from '../src/types.js';

/**
 * ============================================================================
 * RADICAL MUTATION: THERMODYNAMIC STORY ORGANISM & WAVEFUNCTION ENGINE
 * ============================================================================
 * Discards static property definitions of narrative.
 * Models the entire novel as a living thermodynamic field governed by:
 * 1. Wavefunction Superposition & Collapse (Tension dissipation into action)
 * 2. Teleological Singularity Pull (Backward causality from inevitable climax)
 * 3. Relational Gravitational Field (Intense unspoken BL devotion & friction)
 * 4. Genetic Adversarial Mutation (Continuous evolutionary pressure)
 */

export function ensureStoryOrganism(project: CompleteStoryProject): StoryOrganismState {
  if (project.storyOrganism && project.storyOrganism.characterWavefunctions) {
    return project.storyOrganism;
  }

  const char1 = project.characters?.find(c => c.role === 'protagonist') || project.characters?.[0];
  const char2 = project.characters?.find(c => c.role === 'deuteragonist' || c.role === 'deuteragonist_rival') || project.characters?.[1];

  const char1Name = char1?.name || 'Seo Haneul';
  const char2Name = char2?.name || 'Baek Yul';

  const defaultSingularities: TeleologicalSingularity[] = [
    {
      id: 'sing_1',
      climaxTitle: 'The Celestial Hall Unmasking & Meridian Transcendence',
      targetChapterHorizon: 200,
      inevitableConvergenceEvents: [
        'Haneul proves non-cultivator intellectual supremacy before the entire Martial Alliance',
        'Baek Yul breaks his sect vow to stand as Haneul\'s unbreakable shield against the Grand Preceptor',
        'The shared cipher is exposed as the founding truth of Sarangwon'
      ],
      reverseCausalityTriggers: [
        'Every poison formula discovered must trace back to the Preceptor\'s original seal',
        'Every sword wound Baek Yul sustains mirrors an unhealed fracture from his youth'
      ],
      collapseStatus: 'ACTIVE_PULL',
      gravitationalPullScore: 88
    },
    {
      id: 'sing_2',
      climaxTitle: 'The Midnight Snow Sanctuary Vow',
      targetChapterHorizon: 120,
      inevitableConvergenceEvents: [
        'Haneul and Baek Yul trapped in the frozen eastern pass with zero remedies remaining',
        'Physical collapse forcing an absolute breakdown of stoic concealment and shared warmth'
      ],
      reverseCausalityTriggers: [
        'The cold weather patterns throughout early chapters foreshadow this frost boundary'
      ],
      collapseStatus: 'LATENT',
      gravitationalPullScore: 74
    }
  ];

  const defaultWavefunctions: Record<string, CharacterWavefunction> = {
    [char1?.id || 'char_1']: {
      characterId: char1?.id || 'char_1',
      characterName: char1Name,
      waveState: 'SUPERPOSITION',
      internalEntropy: 78,
      devotionVector: 92,
      dialecticalFriction: 85,
      latentPotentials: [
        'Can decode any cipher through botanic nomenclature analysis',
        'Suppresses severe cold-meridian poisoning symptoms to avoid worrying his guardian',
        'Willing to sacrifice his own reputation to preserve Baek Yul\'s honor'
      ],
      collapsedPhysicalActs: [
        'Stepped between Baek Yul and an imperial poison dart with zero cultivation protection'
      ]
    },
    [char2?.id || 'char_2']: {
      characterId: char2?.id || 'char_2',
      characterName: char2Name,
      waveState: 'ENTANGLED',
      internalEntropy: 65,
      devotionVector: 98,
      dialecticalFriction: 82,
      latentPotentials: [
        'Unmatched blade reflex triggered purely by Haneul\'s breath change',
        'Silent terror of surviving in a world where Haneul has ceased breathing',
        'Refuses to return to the Imperial Sect even under penalty of death'
      ],
      collapsedPhysicalActs: [
        'Caught Haneul\'s trembling wrist in the dark boat, refusing to let go'
      ]
    }
  };

  const organismState: StoryOrganismState = {
    metabolicRate: 85,
    entropyLevel: 72,
    wavefunctionState: 'ENTANGLED',
    singularities: defaultSingularities,
    characterWavefunctions: defaultWavefunctions,
    activeGravitationalPull: 88,
    mutationHistory: [
      {
        id: `mut_${Date.now()}`,
        timestamp: new Date().toISOString(),
        mutationType: 'DIALECTICAL_SYNTHESIS',
        description: 'Living Story Organism initialized with non-cultivator intellectual tension tensor.',
        impactScore: 95,
        resultingShift: 'Quantum entanglement between intellect and sword locked into high gravitational pull.'
      }
    ]
  };

  project.storyOrganism = organismState;
  return organismState;
}

/**
 * Collapses the dynamic wavefunction of the current story state into an
 * inevitable, high-resonance scene beat.
 */
export async function collapseStoryWavefunction(
  project: CompleteStoryProject,
  customDirective?: string
): Promise<{
  project: CompleteStoryProject;
  mutation: StoryOrganismMutationEntry;
  collapsedScene: SceneSpec;
}> {
  const organism = ensureStoryOrganism(project);

  const prompt = `
You are the Quantum Dramaturgical Wavefunction Collider.
Analyze the current story organism, character entropy, and teleological singularity pull.

CURRENT STORY SEED:
Title: ${project.seed.title}
Premise: ${project.seed.storyPremise}
Core Dynamic: Non-cultivator medical scholar (Seo Haneul) & Stoic bodyguard swordsman (Baek Yul) in deep BL emotional gravity.

ORGANISM ENTROPY: ${organism.entropyLevel}%
ACTIVE SINGULARITY: ${organism.singularities[0]?.climaxTitle || 'Climax Horizon'}
DIRECTIVE: ${customDirective || 'Collapse latent emotional friction into an urgent tactical and romantic collision.'}

=== MANDATES ===
- Protagonist CANNOT use qi/martial energy.
- 5-beat rhythm: Notice -> React -> Decide -> Act -> Consequence.
- Slow-burn unspoken devotion, physical tension, shared danger.

Generate a JSON object for the collapsed scene:
{
  "title": "Evocative Scene Title",
  "goal": "Immediate tactical or emotional goal",
  "conflict": "Fierce friction between external danger and internal unsaid words",
  "location": "Atmospheric Ancient Murim location",
  "timeOfDay": "e.g. Midnight Thunderstorm / Frost Mist Dawn",
  "emotionalShift": { "from": "...", "to": "..." },
  "informationRevealed": "Crucial clue or hidden truth revealed",
  "hookEnding": "High-stakes cliffhanger or heart-stopping intimate moment",
  "mutationDescription": "How this collapses the story wavefunction",
  "entropyShift": -5,
  "devotionShift": 8
}
`;

  let parsed: any = null;
  try {
    const raw = await keyManager.callGroqLLM(prompt, true);
    parsed = JSON.parse(raw);
  } catch (err) {
    parsed = {
      title: "The Iron Tea Pavilion Confrontation",
      goal: "Decipher the blood-stained seal while Baek Yul holds the single doorway against three sect inquisitors.",
      conflict: "Haneul must work against the ticking clock while Baek Yul refuses to take a single step backward.",
      location: "Abandoned Iron Tea Pavilion on the Western Ridge",
      timeOfDay: "Rainstorm at Dusk",
      emotionalShift: { from: "Desperate isolation", to: "Fierce unbreakable unity" },
      informationRevealed: "The Grand Preceptor's personal crest is stamped in poisonous cinnabar.",
      hookEnding: "Baek Yul wipes blood from his brow, his dark eyes locking onto Haneul in the dim lantern light: 'The door holds as long as you draw breath.'",
      mutationDescription: "Wavefunction collapsed: Latent protective instinct converted into kinetic defense.",
      entropyShift: -10,
      devotionShift: 10
    };
  }

  const nextChapter = (project.scenes?.length || 0) + 1;
  const newScene: SceneSpec = {
    id: `scene_${Date.now()}`,
    chapterNumber: nextChapter,
    sceneNumber: 1,
    title: parsed.title || `Chapter ${nextChapter}: Wavefunction Collapse`,
    goal: parsed.goal || 'Survive the collision',
    povCharacter: 'Seo Haneul',
    location: parsed.location || 'The Lower Pavilion',
    timeOfDay: parsed.timeOfDay || 'Midnight',
    charactersPresent: ['Seo Haneul', 'Baek Yul'],
    conflict: parsed.conflict || 'External siege meets internal devotion',
    emotionalShift: parsed.emotionalShift || { from: 'Hesitation', to: 'Certainty' },
    informationRevealed: parsed.informationRevealed || 'A crucial secret',
    hookEnding: parsed.hookEnding || 'A sharp breath in the dark.',
    status: 'planned'
  };

  project.scenes = [...(project.scenes || []), newScene];

  const mutation: StoryOrganismMutationEntry = {
    id: `mut_${Date.now()}`,
    timestamp: new Date().toISOString(),
    mutationType: 'WAVEFUNCTION_COLLAPSE',
    description: parsed.mutationDescription || 'Wavefunction collapse generated a high-tension collision scene.',
    impactScore: 92,
    resultingShift: `Entropy adjusted by ${parsed.entropyShift || -5}%, Devotion vector elevated to ${Math.min(100, (organism.characterWavefunctions['char_2']?.devotionVector || 90) + (parsed.devotionShift || 5))}%.`
  };

  organism.entropyLevel = Math.max(10, Math.min(100, organism.entropyLevel + (parsed.entropyShift || -5)));
  organism.wavefunctionState = 'COLLAPSING';
  organism.mutationHistory.unshift(mutation);
  project.storyOrganism = organism;

  return { project, mutation, collapsedScene: newScene };
}

/**
 * Triggers a Backward-Causality Pull from the Teleological Singularity Climax
 * to realign and magnetize present chapters.
 */
export async function triggerTeleologicalSingularityPull(
  project: CompleteStoryProject,
  singularityId?: string
): Promise<{
  project: CompleteStoryProject;
  mutation: StoryOrganismMutationEntry;
  singularity: TeleologicalSingularity;
}> {
  const organism = ensureStoryOrganism(project);
  const singularity = organism.singularities.find(s => s.id === singularityId) || organism.singularities[0];

  const prompt = `
You are the Teleological Singularity Future-Pull Engine.
We are exerting a massive backward-causality pull from the inevitable story Climax onto the current story state.

STORY: ${project.seed.title}
CLIMAX HORIZON: "${singularity.climaxTitle}"
INEVITABLE CONVERGENCE: ${singularity.inevitableConvergenceEvents.join('; ')}

Calculate how this future climax casts its shadow backward onto the present narrative matrix.
Generate JSON:
{
  "shadowMotif": "Sensory or philosophical motif pulled backward from the future",
  "causalAdjustment": "How current character motivations must sharpen to make the climax inevitable",
  "inevitableClueInjected": "A critical clue or foreshadowing symbol that must appear now",
  "gravitationalPullDelta": 5
}
`;

  let pullResult: any = null;
  try {
    const raw = await keyManager.callGroqLLM(prompt, true);
    pullResult = JSON.parse(raw);
  } catch (err) {
    pullResult = {
      shadowMotif: "The scent of burning sandalwood and silver needle frost",
      causalAdjustment: "Baek Yul realizes his former master is actively orchestrating the eradication of the medical scholars.",
      inevitableClueInjected: "A broken jade pendant carrying the half-erased seal of the Celestial Archive.",
      gravitationalPullDelta: 6
    };
  }

  singularity.gravitationalPullScore = Math.min(100, singularity.gravitationalPullScore + (pullResult.gravitationalPullDelta || 5));
  singularity.collapseStatus = 'ACTIVE_PULL';

  const mutation: StoryOrganismMutationEntry = {
    id: `mut_${Date.now()}`,
    timestamp: new Date().toISOString(),
    mutationType: 'TELEOLOGICAL_PULL',
    description: `Future Climax "${singularity.climaxTitle}" exerted a backward-causal pull.`,
    impactScore: 96,
    resultingShift: `Injected Future Shadow: "${pullResult.shadowMotif}". Climax Gravitational Pull increased to ${singularity.gravitationalPullScore}%.`
  };

  organism.activeGravitationalPull = singularity.gravitationalPullScore;
  organism.mutationHistory.unshift(mutation);
  project.storyOrganism = organism;

  return { project, mutation, singularity };
}

/**
 * Injects a High-Entropy Chaos Perturbation to break stagnation and discover
 * unscripted dramatic dimensions.
 */
export async function injectChaosPerturbation(
  project: CompleteStoryProject,
  intensity: number = 75
): Promise<{
  project: CompleteStoryProject;
  mutation: StoryOrganismMutationEntry;
  perturbationSummary: string;
}> {
  const organism = ensureStoryOrganism(project);

  const prompt = `
You are the High-Entropy Dramatic Perturbation Reactor.
Inject a sudden, unscripted, highly coherent shockwave into the narrative organism.

STORY: ${project.seed.title}
INTENSITY: ${intensity}%

=== RULES ===
1. Seo Haneul remains a mortal scholar with ZERO qi cultivation.
2. Baek Yul remains his devoted protector.
3. BL slow-burn romance dynamic strictly preserved.
4. The shockwave must raise stakes, test loyalty, and force immediate tactical improvisation.

Generate JSON:
{
  "shockwaveName": "Name of the sudden crisis / plot twist",
  "crisisDescription": "What sudden event ruptures the current status quo",
  "intimateTest": "How this crisis forces emotional vulnerability between Haneul and Baek Yul",
  "entropyDelta": 15
}
`;

  let result: any = null;
  try {
    const raw = await keyManager.callGroqLLM(prompt, true);
    result = JSON.parse(raw);
  } catch (err) {
    result = {
      shockwaveName: "The Midnight Apothecary Fire & Banned Seal Discovery",
      crisisDescription: "A surprise raid by the Shadow Guard destroys the secret supply cache, exposing Haneul's forbidden cipher to the entire city.",
      intimateTest: "Baek Yul carries an injured Haneul across the flaming rooftops, whispering a vow he has withheld for ten years.",
      entropyDelta: 12
    };
  }

  organism.entropyLevel = Math.min(100, organism.entropyLevel + (result.entropyDelta || 10));
  organism.wavefunctionState = 'SUPERPOSITION';

  const mutation: StoryOrganismMutationEntry = {
    id: `mut_${Date.now()}`,
    timestamp: new Date().toISOString(),
    mutationType: 'CHAOS_INJECTION',
    description: `Injected Chaos Shockwave: ${result.shockwaveName}`,
    impactScore: 94,
    resultingShift: `${result.crisisDescription} | Intimacy Catalyst: ${result.intimateTest}`
  };

  organism.mutationHistory.unshift(mutation);
  project.storyOrganism = organism;

  return {
    project,
    mutation,
    perturbationSummary: `${result.shockwaveName}: ${result.crisisDescription}`
  };
}

/**
 * Runs a full dialectical tension synthesis, calculating the exact
 * quantum attraction vector between Protagonist and Companion.
 */
export function synthesizeDialecticalTension(project: CompleteStoryProject): {
  project: CompleteStoryProject;
  tensionMatrix: {
    intellectVsSwordRatio: string;
    unspokenWordsIndex: number;
    physicalProximityScore: number;
    gravitationalFieldResonance: number;
    synthesisInsight: string;
  };
} {
  const organism = ensureStoryOrganism(project);

  const char1 = organism.characterWavefunctions['char_1'] || Object.values(organism.characterWavefunctions)[0];
  const char2 = organism.characterWavefunctions['char_2'] || Object.values(organism.characterWavefunctions)[1];

  const dev1 = char1?.devotionVector || 90;
  const dev2 = char2?.devotionVector || 95;
  const resonance = Math.round((dev1 + dev2) / 2);

  const tensionMatrix = {
    intellectVsSwordRatio: "42% Pure Mind / 58% Kinetic Blade Defense",
    unspokenWordsIndex: 94,
    physicalProximityScore: 89,
    gravitationalFieldResonance: resonance,
    synthesisInsight: "The silence between Haneul and Baek Yul carries more dramaturgical density than spoken dialogue. Every physical gesture (checking pulses, stepping into sword arcs) functions as an undeniable declaration of loyalty."
  };

  const mutation: StoryOrganismMutationEntry = {
    id: `mut_${Date.now()}`,
    timestamp: new Date().toISOString(),
    mutationType: 'DIALECTICAL_SYNTHESIS',
    description: 'Dialectical Tension Synthesis calibrated the relational gravitational field.',
    impactScore: 90,
    resultingShift: `Gravitational Field Resonance at ${resonance}%. Unspoken Words Index: 94%.`
  };

  organism.mutationHistory.unshift(mutation);
  project.storyOrganism = organism;

  return { project, tensionMatrix };
}
