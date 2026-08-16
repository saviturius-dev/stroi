import { Type } from "@google/genai";
import { keyManager } from "./keyManager.js";
import {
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
  BeatTraceUnit,
  BeatTraceMemory,
  SceneBeatTrace,
  ProseDraft,
  ReaderSimulationResult,
  RevisionResult,
  CompleteStoryProject,
  NarrativeDiscoveryResult,
  OpportunityAnalysis,
  NarrativeMomentum,
  DualLayerCognitiveMemory,
  StorySimulationOS,
  CharacterDynamicState,
  DetailedRelationshipComponent,
  DiscreteRelationshipMemory,
  RelationshipEcology,
  RoutineItem,
  BehavioralThreshold,
  MotifItem,
  SceneEmotionalCurve
} from '../src/types.js';

import {
  ensureWorldModel,
  buildStructuredFactSet,
  selectBestNarrativeBeat,
  prepareExpressionLayerInput,
  verifyAndRepairProse,
  commitNarrativeStateUpdates,
  buildFourLayerArchitectureState,
  runSimulationFirstPipelineStep,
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
  generateReaderSimulationAlgorithm,
  generateRevisionAlgorithm,
  generateDiscoveryAlgorithm,
  generateOpportunityAlgorithm,
  generateCognitiveMemoryAlgorithm,
  generateReflectionAlgorithm
} from './storyAlgorithms.js';

const PRIMARY_MODEL = 'gemini-3.6-flash';
const FALLBACK_MODEL = 'gemini-2.0-flash';

export function flattenValueToString(val: any): string {
  if (val === null || val === undefined) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  if (Array.isArray(val)) {
    return val.map(flattenValueToString).filter(Boolean).join(', ');
  }
  if (typeof val === 'object') {
    return Object.entries(val)
      .map(([k, v]) => `${k}: ${flattenValueToString(v)}`)
      .join('; ');
  }
  return String(val);
}

export function stringifyNestedObjects(data: any): any {
  if (data === null || data === undefined) return data;
  if (typeof data === 'string' || typeof data === 'number' || typeof data === 'boolean') {
    return data;
  }
  if (Array.isArray(data)) {
    return data.map(item => stringifyNestedObjects(item));
  }
  if (typeof data === 'object') {
    if ('epistemicAsymmetry' in data || 'situationalReality' in data) {
      const parts = [];
      if (data.epistemicAsymmetry) parts.push(flattenValueToString(data.epistemicAsymmetry));
      if (data.situationalReality) parts.push(flattenValueToString(data.situationalReality));
      return parts.join(' — ');
    }
    const result: Record<string, any> = {};
    const knownStringKeys = new Set([
      'readerExpectations', 'storyPremise', 'centralQuestion', 'emotionalPromise',
      'coreConflict', 'metaphorStyle', 'goal', 'conflict', 'location', 'want',
      'need', 'lie', 'truth', 'fear', 'secret', 'title', 'genre', 'sourceInspiration',
      'targetAudience', 'surfacePersonality', 'hiddenPersonality', 'contradiction'
    ]);

    for (const [key, value] of Object.entries(data)) {
      if (knownStringKeys.has(key) && typeof value === 'object' && value !== null) {
        result[key] = flattenValueToString(value);
      } else {
        result[key] = stringifyNestedObjects(value);
      }
    }
    return result;
  }
  return data;
}

/**
 * Universal Agent Execution Core using Groq 10-Key Engine with Strict 30 req/min/key Rate Limiting
 */
export async function executeAgentCall<T>(
  prompt: string,
  responseSchema?: any,
  temperature?: number,
  retries: number = 2
): Promise<T> {
  try {
    const rawResult = await keyManager.callGroqLLM(prompt, !!responseSchema);
    if (!responseSchema) {
      return rawResult as unknown as T;
    }
    const cleaned = rawResult.replace(/^```json\s*/i, '').replace(/\s*```$/, '').trim();
    let parsed: any;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      const firstBrace = rawResult.indexOf('{');
      const lastBrace = rawResult.lastIndexOf('}');
      const firstBracket = rawResult.indexOf('[');
      const lastBracket = rawResult.lastIndexOf(']');
      if (firstBracket !== -1 && lastBracket > firstBracket && (firstBrace === -1 || firstBracket < firstBrace)) {
        parsed = JSON.parse(rawResult.substring(firstBracket, lastBracket + 1));
      } else if (firstBrace !== -1 && lastBrace > firstBrace) {
        parsed = JSON.parse(rawResult.substring(firstBrace, lastBrace + 1));
      } else {
        throw new Error("Failed to parse JSON response from Groq engine.");
      }
    }
    return stringifyNestedObjects(parsed) as T;
  } catch (groqErr: any) {
    throw new Error(`Groq LLM Execution failed: ${groqErr?.message}`);
  }
}

/**
 * 0. Story Seed Refinement Agent
 */
export async function runSeedAgent(rawInput: {
  genre: string;
  sourceInspiration?: string;
  targetAudience?: string;
  ideaText: string;
}): Promise<StorySeed> {
  const prompt = `
You are the Lead Story Architect & Brainstorming Agent in a prestige human writers' room.
Refine this initial concept into a structured Story Seed Bible.

=== PRESTIGE WRITING CRAFT DIRECTIVES ===
1. OPENING STRATEGIES & PACING:
   - Plan effective transmigration/story openings that drop protagonists directly into crisis moments (in media res) rather than passive exposition.
   - Generate tension through epistemic asymmetry, contrasting the protagonist's canonical meta-knowledge with immediate situational reality.
   - Early story structure must balance high situational stakes with immediate micro-reversals to showcase protagonist agency.
   - Use systems, terminal illnesses, or social hostaging as unyielding structural constraints to prevent simple plot abandonment.
2. ROMANTIC ARC ARCHITECTURE & STRICT BL MANDATE:
   - CORE ROMANCE RULE: The core romance plot MUST remain strictly BL (Boys' Love / male-male romance). Straight romance for main leads is strictly prohibited.
   - Structure romantic threads to avoid artificial romance, progressing through 3 distinct phases:
     * Phase 1: Transactional survival alliance (mutual utility, boundaries, shared goals).
     * Phase 2: Ideological alignment & mask removal (mutual validation of morally gray traits & unvarnished personalities).
     * Phase 3: Existential interdependence & trans-identity resonance (unconditional trust surviving identity shifts/death).
   - Emphasize complementary agency and equal standing rather than passive rescue tropes.
3. POWER FANTASY CALIBRATION:
   - Reject uncalibrated power fantasies with effortless victories that destroy dramatic tension.
   - Setup satisfying public retribution ("face-slapping") using competent, entrenched antagonists and proportional setup.
   - Treat systems as source constraints (imposing strict rules, cost penalties, or out-of-character restrictions) rather than omnipotent cheat engines.
   - Balance high-stakes suffering with genuine intimacy, domestic warmth, and humor.

Input Genre: ${rawInput.genre || 'General Fiction'}
Source Inspiration: ${rawInput.sourceInspiration || 'N/A'}
Target Audience: ${rawInput.targetAudience || 'General Fiction Readers'}
Raw Premise/Idea: "${rawInput.ideaText}"

Output JSON matching the schema:
- title: Evocative, high-concept title
- genre: Specific subgenre
- sourceInspiration: Inspiration sources
- targetAudience: Primary target audience
- readerExpectations: Single summary string describing key feelings, tropes, and calibrated beats readers expect (DO NOT output an object or nested structure)
- storyPremise: Clear, compelling 2-3 sentence premise built around an in-media-res crisis and structural constraints
- centralQuestion: "What happens if...?" core philosophical/dramatic question
- emotionalPromise: Key emotion the reader should experience
- coreConflict: Fundamental struggle driving the plot with epistemic asymmetry
- themeKeywords: 3-5 keywords representing thematic core
`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      genre: { type: Type.STRING },
      sourceInspiration: { type: Type.STRING },
      targetAudience: { type: Type.STRING },
      readerExpectations: { type: Type.STRING },
      storyPremise: { type: Type.STRING },
      centralQuestion: { type: Type.STRING },
      emotionalPromise: { type: Type.STRING },
      coreConflict: { type: Type.STRING },
      themeKeywords: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['title', 'genre', 'storyPremise', 'centralQuestion', 'emotionalPromise', 'coreConflict', 'themeKeywords']
  };

  try {
    return await executeAgentCall<StorySeed>(prompt, schema);
  } catch {
    return generateSeedAlgorithm(rawInput);
  }
}

/**
 * 1. Characterization Agent
 */
export async function runCharacterAgent(seed: StorySeed): Promise<CharacterProfile[]> {
  const prompt = `
You are the Head Character Department Agent in a prestige writers' room.
Human character creators do NOT list power stats; they build:
Person → Desire → Need → Fear → Lie → Truth → Contradiction → Change.

=== ROMANTIC & LEAD DYNAMICS RULES ===
- CORE ROMANCE MANDATE: The core romance plot MUST remain strictly BL (Boys' Love / male-male romance). Main lead romance is strictly male/male; straight romance for main leads is strictly prohibited.
- Avoid artificial romance. Lead dynamics MUST emphasize complementary agency and equal standing rather than passive rescue tropes.
- Plan romance progression through 3 distinct organic phases:
  1) Transactional survival alliance (grounded in mutual utility, strict boundaries, shared goals).
  2) Ideological alignment & mask removal (mutual validation of morally gray traits and unvarnished personalities).
  3) Existential interdependence & trans-identity resonance (unconditional trust surviving identity shifts or death).
- Identity-shifting continuity relies on immutable personality anchors, shared secret codes, and asymmetrical pining.

Story Context:
Title: ${seed.title}
Premise: ${seed.storyPremise}
Central Question: ${seed.centralQuestion}
Core Conflict: ${seed.coreConflict}

Create 2-3 major character profiles (Protagonist, Deuteragonist/Rival/Companion, Key Catalyst).
For each character provide deep psychological depth:
- Surface Personality (how they appear to others)
- Hidden Personality (what they keep secret)
- Want (conscious goal)
- Need (emotional/spiritual requirement)
- Lie (false belief they hold about themselves or the world)
- Truth (what they must accept to grow)
- Fear
- Strength
- Weakness
- Contradiction (e.g. "Immortal who fears wasting time", "Detective who denies his own memories")
- Secret
- RelationshipMap (array of objects: targetName, relationship, dynamic)
- AvatarPrompt (vivid visual character illustration description for image generation)
`;

  const schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        name: { type: Type.STRING },
        role: { type: Type.STRING },
        surfacePersonality: { type: Type.STRING },
        hiddenPersonality: { type: Type.STRING },
        want: { type: Type.STRING },
        need: { type: Type.STRING },
        lie: { type: Type.STRING },
        truth: { type: Type.STRING },
        fear: { type: Type.STRING },
        strength: { type: Type.STRING },
        weakness: { type: Type.STRING },
        contradiction: { type: Type.STRING },
        secret: { type: Type.STRING },
        relationshipMap: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              targetName: { type: Type.STRING },
              relationship: { type: Type.STRING },
              dynamic: { type: Type.STRING }
            }
          }
        },
        avatarPrompt: { type: Type.STRING }
      },
      required: ['name', 'role', 'surfacePersonality', 'hiddenPersonality', 'want', 'need', 'lie', 'truth', 'fear', 'contradiction']
    }
  };

  try {
    const rawChars = await executeAgentCall<any>(prompt, schema);
    const chars: CharacterProfile[] = Array.isArray(rawChars) ? rawChars : (rawChars?.characters || rawChars?.items || []);
    return chars.map((c, idx) => ({ ...c, id: c?.id || `char_${idx + 1}` }));
  } catch {
    return generateCharactersAlgorithm(seed);
  }
}

/**
 * 2. Conflict Agent
 */
export async function runConflictAgent(seed: StorySeed, characters: CharacterProfile[]): Promise<ConflictMatrix> {
  const prompt = `
You are the Head Conflict Department Agent.
Your job is to build a high-pressure CONFLICT MATRIX. Human writers ask: "What prevents the protagonist from getting what they want?"

=== GENRE & ROMANCE CONSTRAINT ===
- CORE ROMANCE MANDATE: The core romance plot MUST remain strictly BL (Boys' Love / male-male romance). Main lead romance is strictly male/male; straight romance for main leads is strictly prohibited.
- Ensure internal, external, and social conflicts highlight the emotional, social, and martial stakes of the male leads' slow-burn bond.

=== CRAFT GUIDELINES FOR CONFLICT ===
- EPISTEMIC ASYMMETRY: Generate tension by contrasting the protagonist's canonical meta-knowledge with immediate situational reality.
- STRUCTURAL CONSTRAINTS: Systems, terminal illnesses, or social hostaging serve as unyielding structural constraints to prevent simple plot abandonment.
- MICRO-REVERSALS: Design conflict layers to allow early chapters to balance high situational stakes with immediate micro-reversals showcasing agency.

Story Context:
Title: ${seed.title}
Premise: ${seed.storyPremise}
Protagonist: ${characters[0]?.name} (Want: ${characters[0]?.want}, Lie: ${characters[0]?.lie})

Create a multi-layered Conflict Matrix:
1. Internal Conflict (psychological struggle against self/lie)
2. External Conflict (physical barriers, threats, deadlines)
3. Social Conflict (societal, clan, corporate, or relationship friction / social hostaging)
4. Philosophical Conflict (clash of core values/worldviews)
5. Antagonistic Forces (3 specific forces opposing the protagonist)
6. Escalation Beats (4 beats showing how pressure progressively increases)
`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      internalConflict: { type: Type.STRING },
      externalConflict: { type: Type.STRING },
      socialConflict: { type: Type.STRING },
      philosophicalConflict: { type: Type.STRING },
      antagonisticForces: { type: Type.ARRAY, items: { type: Type.STRING } },
      escalationBeats: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['internalConflict', 'externalConflict', 'socialConflict', 'philosophicalConflict', 'antagonisticForces', 'escalationBeats']
  };

  try {
    return await executeAgentCall<ConflictMatrix>(prompt, schema);
  } catch {
    return generateConflictAlgorithm(seed, characters);
  }
}

/**
 * 3. Antagonist Agent
 */
export async function runAntagonistAgent(seed: StorySeed, protagonist: CharacterProfile, conflict: ConflictMatrix): Promise<AntagonistProfile> {
  const prompt = `
You are the Lead Antagonist Agent.
Remember: Antagonist ≠ mindless villain. The antagonist is the mirror of the protagonist who believes they are right.

=== GENRE & ROMANCE CONSTRAINT ===
- CORE ROMANCE MANDATE: The story's core romance is strictly BL (Boys' Love / male-male romance). Ensure the antagonist threatens the safety, alliance, or secret bond of the male leads. Straight romance for main leads is strictly prohibited.

=== PUBLIC RETRIBUTION & ANTAGONIST CALIBRATION ===
- Satisfying public retribution ("face-slapping") REQUIRES competent, entrenched antagonists and proportional setup.
- Avoid cartoonish incompetent villains. Build a powerful, entrenched antagonist with legitimate authority or mastery so that eventual defeat feels earned and cathartic.

Story Title: ${seed.title}
Protagonist: ${protagonist?.name || 'Hero'}
Protagonist's Goal: ${protagonist?.want}
Philosophical Conflict: ${conflict?.philosophicalConflict}

Design a deeply compelling antagonist:
- Name
- Goal (what they want)
- Why they believe they are right (their noble or logical justification)
- Worldview (their philosophy of life)
- Method (how they operate)
- Why protagonist cannot ignore them (direct collision path)
- Mirror Relationship (how they represent the protagonist's dark mirror or opposing choice)
`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING },
      goal: { type: Type.STRING },
      whyRight: { type: Type.STRING },
      worldview: { type: Type.STRING },
      method: { type: Type.STRING },
      whyUnignorable: { type: Type.STRING },
      mirrorRelationship: { type: Type.STRING }
    },
    required: ['name', 'goal', 'whyRight', 'worldview', 'method', 'whyUnignorable', 'mirrorRelationship']
  };

  try {
    return await executeAgentCall<AntagonistProfile>(prompt, schema);
  } catch {
    return generateAntagonistAlgorithm(seed, protagonist, conflict);
  }
}

/**
 * 4. Worldbuilding Agent
 */
export async function runWorldbuildingAgent(seed: StorySeed, characters: CharacterProfile[], conflict: ConflictMatrix): Promise<WorldSystem> {
  const prompt = `
You are the Worldbuilding Department Specialist.
Do NOT just create an encyclopedia. Create a PRESSURE SYSTEM—a world that forces characters into difficult choices.

=== GENRE & ROMANCE CONSTRAINT ===
- CORE ROMANCE MANDATE: Maintain strict BL (Boys' Love / male-male romance) context. Taboos, social rules, and daily life pressures should reflect the societal dynamics and hidden bonds surrounding the male leads.

=== POWER SYSTEM CALIBRATION & SOURCE CONSTRAINTS ===
- Systems, magic, or tech MUST act as source constraints (imposing strict rules, severe cost penalties, or out-of-character restrictions) rather than omnipotent cheat engines.
- Uncalibrated power fantasies with effortless victories destroy dramatic tension and cause reader fatigue.
- Design the power system so every advantage has an explicit cost, drawback, or strict operating rule.

Story: ${seed.title} (${seed.genre})
Premise: ${seed.storyPremise}
Protagonist: ${characters[0]?.name}

Generate a World System:
- name: Name of the world, realm, or city
- geography: Visual and climate setting
- politicalStructure: Who holds power
- economy: What is valued or traded
- religionOrBeliefs: Key beliefs or spiritual systems
- powerSystem: How magic, martial arts, or technology functions (including explicit rules, cost penalties, and restrictions)
- socialRules: 3 societal rules everyone enforces
- taboos: 3 forbidden actions or subjects
- dailyLife: How ordinary people survive
- hiddenTruths: Secret underlying reality of the world
- storyLocations: Array of 3 locations with name, description, and story significance
- impactLayer:
  - characterSuffering: Why the protagonist suffers in this world
  - characterBenefit: Who prospers and why
  - conflictTrigger: How the world's structure directly sparks conflict
`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING },
      geography: { type: Type.STRING },
      politicalStructure: { type: Type.STRING },
      economy: { type: Type.STRING },
      religionOrBeliefs: { type: Type.STRING },
      powerSystem: { type: Type.STRING },
      socialRules: { type: Type.ARRAY, items: { type: Type.STRING } },
      taboos: { type: Type.ARRAY, items: { type: Type.STRING } },
      dailyLife: { type: Type.STRING },
      hiddenTruths: { type: Type.STRING },
      storyLocations: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            significance: { type: Type.STRING }
          }
        }
      },
      impactLayer: {
        type: Type.OBJECT,
        properties: {
          characterSuffering: { type: Type.STRING },
          characterBenefit: { type: Type.STRING },
          conflictTrigger: { type: Type.STRING }
        }
      }
    },
    required: ['name', 'powerSystem', 'socialRules', 'taboos', 'hiddenTruths', 'impactLayer']
  };

  try {
    const res = await executeAgentCall<WorldSystem>(prompt, schema);
    if (res) {
      if (res.powerSystem && typeof res.powerSystem === 'object') {
        const ps: any = res.powerSystem;
        res.powerSystem = ps.description || ps.rules || ps.name || JSON.stringify(ps);
      }
      if (res.geography && typeof res.geography === 'object') {
        const geo: any = res.geography;
        res.geography = geo.description || geo.landscape || geo.setting || JSON.stringify(geo);
      }
    }
    return res;
  } catch {
    return generateWorldbuildingAlgorithm(seed, characters, conflict);
  }
}

/**
 * 5. Plot Agent
 */
export async function runPlotAgent(project: Partial<CompleteStoryProject>): Promise<PlotBeat[]> {
  const prompt = `
You are the Head Plot Agent.
Your job is to answer "WHAT HAPPENS?" with strict causality. Every event MUST be caused by a character decision or prior consequence (because of X, character does Y, leading to Z).

=== GENRE & ROMANCE CONSTRAINT ===
- CORE ROMANCE MANDATE: The core romance plot MUST remain strictly BL (Boys' Love / male-male romance). All romantic beats, emotional escalations, and climax choices must serve the male/male lead dynamic. Straight romance for main leads is strictly prohibited.

Story: ${project.seed?.title}
Premise: ${project.seed?.storyPremise}
Protagonist: ${project.characters?.[0]?.name} (Want: ${project.characters?.[0]?.want})
Antagonist: ${project.antagonist?.name} (Goal: ${project.antagonist?.goal})
World Impact: ${project.world?.impactLayer.conflictTrigger}

Generate 6 sequential plot beats:
1. Inciting Incident
2. First Decision (Protagonist takes action)
3. Rising Complications (Antagonist & World push back)
4. Midpoint Revelation (Game-changing discovery)
5. Lowest Point / All is Lost (Dark night of the soul)
6. Final Choice & Resolution (Climax decision based on accepting Truth over Lie)

Each beat must include:
- id
- phaseName (e.g., "Inciting Incident")
- title
- summary
- causalityReason (Why this happens specifically because of previous choices)
- emotionalTone
`;

  const schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        phaseName: { type: Type.STRING },
        title: { type: Type.STRING },
        summary: { type: Type.STRING },
        causalityReason: { type: Type.STRING },
        emotionalTone: { type: Type.STRING }
      },
      required: ['phaseName', 'title', 'summary', 'causalityReason', 'emotionalTone']
    }
  };

  try {
    const beats = await executeAgentCall<PlotBeat[]>(prompt, schema);
    return beats.map((b, idx) => ({ ...b, id: b.id || `beat_${idx + 1}` }));
  } catch {
    return generatePlotAlgorithm(project);
  }
}

/**
 * 6. Structure Agent (High-performance algorithmic structure selection)
 */
export async function runStructureAgent(seed: StorySeed, beats: PlotBeat[]): Promise<StoryStructure> {
  return generateStructureAlgorithm(seed, beats);
}

/**
 * 7. POV & Tone Agent (Deterministic narrative perspective configuration)
 */
export async function runPovAgent(seed: StorySeed, protagonist: CharacterProfile): Promise<PovConfig> {
  return generatePovAlgorithm(seed, protagonist);
}

/**
 * 8. Narrative Texture Agent (Deterministic texture & sensory rule generator)
 */
export async function runTextureAgent(seed: StorySeed, characters: CharacterProfile[], pov: PovConfig): Promise<NarrativeTexture> {
  return generateTextureAlgorithm(seed, characters, pov);
}

/**
 * 9. Theme & Symbolism Agent (Algorithmic theme extraction)
 */
export async function runThemeAgent(seed: StorySeed, conflict: ConflictMatrix): Promise<ThemeConfig> {
  return generateThemeAlgorithm(seed, conflict);
}

/**
 * 10. Scene Planning Agent (Algorithmic & LLM 4-chapter scene specs engine)
 */
export async function runScenePlanningAgent(project: Partial<CompleteStoryProject>): Promise<SceneSpec[]> {
  const prompt = `
You are the Head Scene Planning Agent in a prestige human writers' room.
Plan 4 initial detailed chapter scenes (Scene Specs) for the story.

=== GENRE & ROMANCE CONSTRAINT ===
- CORE ROMANCE MANDATE: The core romance plot MUST remain strictly BL (Boys' Love / male-male romance). Every chapter scene MUST advance the male leads' slow-burn BL dynamic (trust, mutual protection, shared secrets, or unspoken emotional/physical tension). Straight romance for main leads is strictly prohibited.

Story Title: ${project.seed?.title || 'Story'}
Premise: ${project.seed?.storyPremise || 'N/A'}
Protagonist: ${project.characters?.[0]?.name || 'Protagonist'}
Companion/Deuteragonist: ${project.characters?.[1]?.name || 'Companion'}

Generate an array of 4 SceneSpec objects with:
- id ("scene_1", "scene_2", etc.)
- chapterNumber (1, 2, 3, 4)
- sceneNumber (1)
- title
- goal
- povCharacter
- location
- timeOfDay
- charactersPresent (array of character names)
- conflict
- emotionalShift (object with "from" and "to")
- informationRevealed
- hookEnding
- status ("planned")
`;

  const schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        chapterNumber: { type: Type.NUMBER },
        sceneNumber: { type: Type.NUMBER },
        title: { type: Type.STRING },
        goal: { type: Type.STRING },
        povCharacter: { type: Type.STRING },
        location: { type: Type.STRING },
        timeOfDay: { type: Type.STRING },
        charactersPresent: { type: Type.ARRAY, items: { type: Type.STRING } },
        conflict: { type: Type.STRING },
        emotionalShift: {
          type: Type.OBJECT,
          properties: {
            from: { type: Type.STRING },
            to: { type: Type.STRING }
          }
        },
        informationRevealed: { type: Type.STRING },
        hookEnding: { type: Type.STRING },
        status: { type: Type.STRING }
      },
      required: ['chapterNumber', 'title', 'goal', 'povCharacter', 'location', 'conflict', 'emotionalShift', 'hookEnding']
    }
  };

  try {
    const rawScenes = await executeAgentCall<SceneSpec[]>(prompt, schema);
    if (Array.isArray(rawScenes) && rawScenes.length > 0) {
      return rawScenes.map((s, idx) => ({
        ...s,
        id: s.id || `scene_${idx + 1}`,
        chapterNumber: s.chapterNumber || (idx + 1),
        sceneNumber: s.sceneNumber || 1,
        status: 'planned' as const
      }));
    }
  } catch {
    // Fall back to algorithmic generator
  }
  return generateScenePlanningAlgorithm(project);
}

/**
 * 10b. Scene Extension Agent (Algorithmic & LLM roadmap extension)
 */
export async function runExtendScenesAgent(
  project: Partial<CompleteStoryProject>,
  startChapterNumber: number,
  countToGenerate: number = 5
): Promise<SceneSpec[]> {
  const prompt = `
You are the Scene Roadmap Extension Agent.
Generate ${countToGenerate} extended chapter scene specifications starting at Chapter ${startChapterNumber}.

=== GENRE & ROMANCE CONSTRAINT ===
- CORE ROMANCE MANDATE: The core romance plot MUST remain strictly BL (Boys' Love / male-male romance). Ensure scene goals, conflicts, and emotional shifts continually deepen the male leads' BL partnership and romantic tension. Straight romance for main leads is strictly prohibited.

Story Title: ${project.seed?.title || 'Story'}
Premise: ${project.seed?.storyPremise || 'N/A'}
Main Leads: ${project.characters?.[0]?.name || 'Lead 1'} & ${project.characters?.[1]?.name || 'Lead 2'}

Generate ${countToGenerate} SceneSpec objects starting at Chapter ${startChapterNumber}.
`;

  const schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        chapterNumber: { type: Type.NUMBER },
        sceneNumber: { type: Type.NUMBER },
        title: { type: Type.STRING },
        goal: { type: Type.STRING },
        povCharacter: { type: Type.STRING },
        location: { type: Type.STRING },
        timeOfDay: { type: Type.STRING },
        charactersPresent: { type: Type.ARRAY, items: { type: Type.STRING } },
        conflict: { type: Type.STRING },
        emotionalShift: {
          type: Type.OBJECT,
          properties: {
            from: { type: Type.STRING },
            to: { type: Type.STRING }
          }
        },
        informationRevealed: { type: Type.STRING },
        hookEnding: { type: Type.STRING },
        status: { type: Type.STRING }
      },
      required: ['chapterNumber', 'title', 'goal', 'povCharacter', 'location', 'conflict', 'emotionalShift', 'hookEnding']
    }
  };

  try {
    const rawScenes = await executeAgentCall<SceneSpec[]>(prompt, schema);
    if (Array.isArray(rawScenes) && rawScenes.length > 0) {
      return rawScenes.map((s, idx) => ({
        ...s,
        id: s.id || `scene_${startChapterNumber + idx}`,
        chapterNumber: s.chapterNumber || (startChapterNumber + idx),
        sceneNumber: s.sceneNumber || 1,
        status: 'planned' as const
      }));
    }
  } catch {
    // Fall back to algorithmic extension
  }
  return generateExtendScenesAlgorithm(project, startChapterNumber, countToGenerate);
}

/**
 * 11. Beat Trace Agent (LLM & Algorithmic pre-prose thinking layers generator)
 */
export async function runBeatTraceAgent(
  scene: SceneSpec,
  project: Partial<CompleteStoryProject>
): Promise<SceneBeatTrace> {
  const povChar = scene.povCharacter || project.characters?.[0]?.name || 'Protagonist';
  const companion = (scene.charactersPresent || []).find(c => c !== povChar) || project.characters?.[1]?.name || 'Companion';

  const prompt = `
You are the Head Beat Trace Agent in a prestige story writers' room.
Your job is to generate a 5-beat causal narrative trace for the scene.

=== STRICT REALITY & CAUSALITY CONSTRAINTS ===
- NO ABSTRACT META-LANGUAGE: Do NOT write generic placeholder phrases like "Adjusts clothing or posture with a small micro-movement" or "A subtle external sound marks time passing".
- STRICT CAUSAL CHAINING: Beat 1's consequence MUST directly cause Beat 2's notice/observation. Beat 2's consequence MUST directly cause Beat 3's notice. Every beat MUST follow logically from the previous beat's physical outcome.
- CONCRETE NARRATIVE ACTIONS: Write specific physical actions, spoken dialogue beats, and tangible observations in ${scene.location || 'the location'}.
- CORE ROMANCE MANDATE: Maintain strict BL (Boys' Love / male-male romance) dynamics between male leads (${povChar} & ${companion}). Highlight mutual protection, quiet physical proximity, or unspoken emotional reliance. Straight romance for main leads is strictly prohibited.

Scene Title: Chapter ${scene.chapterNumber}: ${scene.title}
POV Character: ${povChar}
Characters Present: ${(scene.charactersPresent || [povChar, companion]).join(', ')}
Location: ${scene.location || 'Current area'}
Goal: ${scene.goal}
Conflict: ${scene.conflict}
Information Revealed: ${scene.informationRevealed}
Hook Ending: ${scene.hookEnding}

Generate a JSON SceneBeatTrace object containing:
- sceneId ("${scene.id}")
- chapterNumber (${scene.chapterNumber})
- worldSimulation (weather, time, npcActions array, currentTensions array, characterLocations map)
- characterExperience (whatTheyNotice array, whatTheyIgnore array, whatTheyThink array, whatTheyMisunderstand array)
- characterDecision (naturalIncentive, internalDilemma, naturalDecision, refrainedAction, whyNaturalNotPlot)
- beats: array of 5 beats, each with (beatNumber, title, cameraDistance, notice, react, decide, act, consequence).
  Beat 1: Arrival & Entry into location.
  Beat 2: Direct interaction with location/companion addressing the goal.
  Beat 3: Complication/Obstacle emerging directly from Beat 2.
  Beat 4: Tactical response & mutual coordination under pressure.
  Beat 5: Key revelation/discovery & setup for transition.
`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      sceneId: { type: Type.STRING },
      chapterNumber: { type: Type.NUMBER },
      worldSimulation: {
        type: Type.OBJECT,
        properties: {
          weather: { type: Type.STRING },
          time: { type: Type.STRING },
          npcActions: { type: Type.ARRAY, items: { type: Type.STRING } },
          currentTensions: { type: Type.ARRAY, items: { type: Type.STRING } },
          characterLocations: { type: Type.OBJECT }
        }
      },
      characterExperience: {
        type: Type.OBJECT,
        properties: {
          whatTheyNotice: { type: Type.ARRAY, items: { type: Type.STRING } },
          whatTheyIgnore: { type: Type.ARRAY, items: { type: Type.STRING } },
          whatTheyThink: { type: Type.ARRAY, items: { type: Type.STRING } },
          whatTheyMisunderstand: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      },
      characterDecision: {
        type: Type.OBJECT,
        properties: {
          naturalIncentive: { type: Type.STRING },
          internalDilemma: { type: Type.STRING },
          naturalDecision: { type: Type.STRING },
          refrainedAction: { type: Type.STRING },
          whyNaturalNotPlot: { type: Type.STRING }
        }
      },
      beats: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            beatNumber: { type: Type.NUMBER },
            title: { type: Type.STRING },
            cameraDistance: { type: Type.STRING },
            notice: { type: Type.STRING },
            react: { type: Type.STRING },
            decide: { type: Type.STRING },
            act: { type: Type.STRING },
            consequence: { type: Type.STRING }
          },
          required: ['beatNumber', 'notice', 'react', 'decide', 'act', 'consequence']
        }
      }
    },
    required: ['sceneId', 'beats']
  };

  try {
    const res = await executeAgentCall<SceneBeatTrace>(prompt, schema);
    if (res && Array.isArray(res.beats) && res.beats.length > 0) {
      return {
        ...res,
        sceneId: scene.id,
        chapterNumber: scene.chapterNumber
      };
    }
  } catch {
    // Fall back to algorithmic generator
  }

  return generateBeatTraceAlgorithm(scene, project);
}

/**
 * 12. Prose Generation Agent
 */
export async function runProseGenerator(
  scene: SceneSpec,
  project: CompleteStoryProject,
  beatTrace?: SceneBeatTrace
): Promise<ProseDraft> {
  const llmExecutor = async (prompt: string) => {
    return await executeAgentCall<string>(prompt, undefined, 0.82);
  };

  const seqResult = await generateSceneProseSequentially(project, scene, llmExecutor);
  project.worldModel = seqResult.worldModel;
  project.fourLayerState = buildFourLayerArchitectureState(project, scene);

  return seqResult.draft;
}

/**
 * 13. Reader Simulation Agent (Algorithmic Flesch-Kincaid & persona evaluation engine)
 */
export async function runReaderSimulationAgent(
  scene: SceneSpec,
  proseDraft: ProseDraft,
  project: CompleteStoryProject
): Promise<ReaderSimulationResult> {
  return generateReaderSimulationAlgorithm(scene, proseDraft, project);
}

/**
 * 14. Revision Agent (Algorithmic surgical prose revision)
 */
export async function runRevisionAgent(
  scene: SceneSpec,
  currentDraft: ProseDraft,
  feedback: ReaderSimulationResult,
  project: CompleteStoryProject
): Promise<RevisionResult> {
  return generateRevisionAlgorithm(scene, currentDraft, feedback, project);
}

/**
 * 15. Narrative Discovery Agent (Algorithmic NLP discovery analysis)
 */
export async function runDiscoveryAgent(
  scene: SceneSpec,
  proseDraft: ProseDraft,
  project: CompleteStoryProject
): Promise<NarrativeDiscoveryResult> {
  return generateDiscoveryAlgorithm(scene, proseDraft, project);
}

/**
 * 16. Opportunity Agent (Algorithmic story bible evolution engine)
 */
export async function runOpportunityAgent(
  scene: SceneSpec,
  discovery: NarrativeDiscoveryResult,
  project: CompleteStoryProject
): Promise<OpportunityAnalysis> {
  return generateOpportunityAlgorithm(scene, discovery, project);
}

/**
 * 17. Dual-Layer Cognitive Memory Agent (Algorithmic author/reader reality state engine)
 */
export async function runCognitiveMemoryAgent(
  scene: SceneSpec,
  proseDraft: ProseDraft,
  project: CompleteStoryProject
): Promise<{ momentum: NarrativeMomentum; cognitiveMemory: DualLayerCognitiveMemory }> {
  return generateCognitiveMemoryAlgorithm(scene, proseDraft, project);
}

/**
 * 18. Story Operating System — Reflection Engine (Algorithmic state updating engine)
 */
export async function runReflectionAgent(
  scene: SceneSpec,
  proseDraft: ProseDraft,
  discovery: NarrativeDiscoveryResult | null,
  project: CompleteStoryProject
): Promise<StorySimulationOS> {
  return generateReflectionAlgorithm(scene, proseDraft, discovery, project);
}


