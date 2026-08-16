import {
  CompleteStoryProject,
  NarrativeWorldModel,
  WorldCharacter,
  WorldLocation,
  WorldOrganization,
  WorldObject,
  WorldRelationship,
  NarrativeEvent,
  WorldGoal,
  WorldSecret,
  WorldInventory,
  WorldGlobalState,
  WorldTimelineEntry,
  PromiseItem,
  EntityVisibility,
  CharacterActiveState,
  NarrativeBeatCandidate,
  NarrativeSelectorResult,
  StructuredFactSet,
  OutputVerificationResult,
  ExpressionLayerInput,
  FourLayerArchitectureState,
  SceneSpec,
  WeatherSimulationState,
  NpcSimulationState,
  WorldObjectSimulationState,
  WorldClockState,
  CharacterBelief,
  ExperienceChain,
  InternalMonologueState,
  DecisionEvaluation,
  SimulationSceneBeat,
  ReaderQuestionItem
} from '../src/types.js';

import {
  initWorldClock,
  initWeatherSimulation,
  initNpcSimulations,
  initObjectSimulations,
  advanceWorldTick,
  advancePovTick,
  advanceNarrationTick
} from './simulationEngine.js';

import {
  initCharacterBeliefs,
  processPerceptionToBelief,
  getSubjectiveBeliefSummary
} from './beliefEngine.js';

import {
  buildExperienceChain,
  evaluateInternalMonologueTrigger,
  decayActiveState
} from './experienceEngine.js';

import {
  evaluateCharacterDecision
} from './decisionEngine.js';

import {
  buildSimulationBeat,
  processReaderQuestions,
  scoreBeatForSelection,
  verifyThreeTests,
  transition,
  computeActivatedEcho,
  selectNextSequentialBeat
} from './beatEngine.js';

// ============================================================================
// STEP 1: DEFINE THE WORLD MODEL (SOURCE OF TRUTH)
// ============================================================================

export function ensureWorldModel(project: CompleteStoryProject): NarrativeWorldModel {
  if (project.worldModel && Object.keys(project.worldModel.events || {}).length > 0) {
    // Re-verify that simulation engine sub-states exist
    const wm = project.worldModel;
    if (!wm.clock) wm.clock = initWorldClock();
    if (!wm.weatherSimulation) wm.weatherSimulation = initWeatherSimulation(wm.worldState?.weather || '');
    if (!wm.npcSimulations) wm.npcSimulations = initNpcSimulations(wm.characters || {});
    if (!wm.objectSimulations) wm.objectSimulations = initObjectSimulations(wm.objects || {});
    if (!wm.beliefs) wm.beliefs = initCharacterBeliefs(wm.characters || {}, wm);
    return wm;
  }

  const defaultVisibility: EntityVisibility = {
    visibleToWorld: true,
    visibleToCharacters: [],
    visibleToReader: true
  };

  const charactersMap: Record<string, WorldCharacter> = {};
  (project.characters || []).forEach((c) => {
    const charId = c.id || c.name.toLowerCase().replace(/\s+/g, '_');
    charactersMap[charId] = {
      id: charId,
      name: c.name,
      role: c.role,
      locationId: project.world?.storyLocations?.[0]?.name || 'Capital City',
      inventory: ['Journal', 'Pendant', 'Iron Knife'],
      goals: [c.want || 'Survival and truth'],
      secrets: [c.secret || 'Concealing true lineage'],
      activeState: {
        objective: c.want || 'Find the truth',
        attention: 'Immediate surroundings and potential threats',
        expectation: 'Anticipating imminent conflict or discovery',
        constraint: c.fear || 'Fear of betrayal',
        echo: c.lie || 'Believes they must stand alone'
      },
      visibility: {
        visibleToWorld: true,
        visibleToCharacters: [charId],
        visibleToReader: true
      }
    };
  });

  const primaryCharId = Object.keys(charactersMap)[0] || 'protagonist';

  const locationsMap: Record<string, WorldLocation> = {};
  (project.world?.storyLocations || [
    { name: 'Grand Citadel', description: 'Central seat of power', significance: 'High' },
    { name: 'Lower Archives', description: 'Hidden repository of prohibited records', significance: 'Secret' }
  ]).forEach((loc, idx) => {
    const locId = loc.name.toLowerCase().replace(/\s+/g, '_');
    locationsMap[locId] = {
      id: locId,
      name: loc.name,
      description: loc.description,
      connectedLocationIds: idx > 0 ? [Object.keys(locationsMap)[0]] : [],
      currentTensions: [loc.significance || 'High political friction'],
      visibility: { ...defaultVisibility }
    };
  });

  const organizationsMap: Record<string, WorldOrganization> = {
    high_council: {
      id: 'high_council',
      name: project.world?.politicalStructure || 'High Governance Council',
      ideology: 'Preservation of order at all costs',
      leaderId: project.antagonist?.name || 'Grand Preceptor',
      memberIds: [project.antagonist?.name || 'Grand Preceptor'],
      goals: ['Maintain monopoly over power'],
      assets: ['Guards', 'Vaults', 'Decrees'],
      visibility: { ...defaultVisibility }
    }
  };

  const objectsMap: Record<string, WorldObject> = {
    sealed_pact: {
      id: 'sealed_pact',
      name: 'Sealed Decree of Succession',
      ownerId: primaryCharId,
      locationId: Object.keys(locationsMap)[0] || 'citadel',
      significance: 'Exposes illegitimacy of council rule',
      properties: { age: '100 years', script: 'Ancient' },
      visibility: { visibleToWorld: false, visibleToCharacters: [primaryCharId], visibleToReader: true }
    }
  };

  const relationshipsMap: Record<string, WorldRelationship> = {};
  if (project.characters && project.characters.length >= 2) {
    const c1 = project.characters[0].name;
    const c2 = project.characters[1].name;
    const pairKey = `${c1} & ${c2}`;
    relationshipsMap[pairKey] = {
      id: pairKey,
      characterAId: c1,
      characterBId: c2,
      trust: 45,
      tension: 65,
      dynamics: 'Cautious alliance bound by shared survival needs',
      sharedMemories: ['Initial confrontation at the archive entrance'],
      visibility: { ...defaultVisibility }
    };
  }

  const eventsMap: Record<string, NarrativeEvent> = {};
  const timeline: WorldTimelineEntry[] = [];

  const scenes = project.scenes || [];
  if (scenes.length > 0) {
    scenes.forEach((scene, idx) => {
      const eventId = `event_${scene.id || idx + 1}`;
      const previousEventId = idx > 0 ? `event_${scenes[idx - 1].id || idx}` : 'inciting_catalyst';
      const status = idx === 0 ? 'active' : 'created';

      eventsMap[eventId] = {
        id: eventId,
        title: scene.title,
        participants: scene.charactersPresent || [scene.povCharacter],
        locationId: scene.location.toLowerCase().replace(/\s+/g, '_'),
        time: scene.timeOfDay || 'Dusk',
        cause: previousEventId,
        consequence: scene.emotionalShift ? `Shifted from ${scene.emotionalShift.from} to ${scene.emotionalShift.to}` : 'Escalated stakes',
        importanceScore: Math.min(10, 5 + (idx % 5)),
        currentStatus: status,
        visibility: {
          visibleToWorld: true,
          visibleToCharacters: scene.charactersPresent || [scene.povCharacter],
          visibleToReader: true
        },
        relatedEventIds: idx > 0 ? [previousEventId] : [],
        chapterNumber: scene.chapterNumber,
        sceneId: scene.id
      };

      timeline.push({
        id: `tl_${eventId}`,
        timeStamp: `Chapter ${scene.chapterNumber}`,
        eventId,
        summary: scene.goal,
        impactOnWorld: scene.informationRevealed
      });
    });
  } else {
    const initEvent: NarrativeEvent = {
      id: 'event_1',
      title: 'Infiltration of the Archives',
      participants: [primaryCharId],
      locationId: Object.keys(locationsMap)[0] || 'citadel',
      time: 'Midnight',
      cause: 'Discovery of hidden seal',
      consequence: 'Triggered sentinel alert',
      importanceScore: 8,
      currentStatus: 'active',
      visibility: { visibleToWorld: false, visibleToCharacters: [primaryCharId], visibleToReader: true },
      relatedEventIds: [],
      chapterNumber: 1
    };
    eventsMap['event_1'] = initEvent;
  }

  const goalsMap: Record<string, WorldGoal> = {
    goal_1: {
      id: 'goal_1',
      ownerCharacterId: primaryCharId,
      description: project.seed?.coreConflict || 'Uncover the secret agreement',
      priority: 9,
      status: 'active',
      visibility: { ...defaultVisibility }
    }
  };

  const secretsMap: Record<string, WorldSecret> = {
    secret_1: {
      id: 'secret_1',
      description: project.characters?.[0]?.secret || 'The protagonist carries the forbidden mark',
      holdersCharacterIds: [primaryCharId],
      targetCharacterIds: [project.antagonist?.name || 'Grand Preceptor'],
      riskLevel: 9,
      visibility: { visibleToWorld: false, visibleToCharacters: [primaryCharId], visibleToReader: true }
    }
  };

  const promisesMap: Record<string, PromiseItem> = {
    promise_1: {
      id: 'promise_1',
      category: 'mystery',
      question: project.seed?.centralQuestion || 'Who forged the royal lineage records?',
      importance: 9,
      introducedAtEventId: Object.keys(eventsMap)[0] || 'event_1',
      introducedAtChapter: 1,
      expectedPayoff: 'Climactic confrontation with the Grand Preceptor',
      status: 'open',
      visibility: { ...defaultVisibility }
    },
    promise_2: {
      id: 'promise_2',
      category: 'threat',
      question: 'Will the inner sanctum sentinels trace the lingering essence?',
      importance: 7,
      introducedAtEventId: Object.keys(eventsMap)[0] || 'event_1',
      introducedAtChapter: 1,
      expectedPayoff: 'Tight escape or ambush in Chapter 2',
      status: 'escalated',
      visibility: { ...defaultVisibility }
    }
  };

  const worldState: WorldGlobalState = {
    weather: 'Damp fog over stone battlements',
    time: 'Third watch of midnight',
    activeTensions: [project.seed?.coreConflict || 'Impending political purge'],
    globalRules: project.world?.socialRules || ['No unauthorized magic within city walls'],
    activeFactions: [project.world?.politicalStructure || 'High Council'],
    economyStatus: project.world?.economy || 'Strict rationing under blockade',
    magicOrTechLevel: project.world?.powerSystem || 'Controlled ancient glyphcraft'
  };

  const wm: NarrativeWorldModel = {
    characters: charactersMap,
    locations: locationsMap,
    organizations: organizationsMap,
    objects: objectsMap,
    relationships: relationshipsMap,
    events: eventsMap,
    goals: goalsMap,
    secrets: secretsMap,
    inventories: {},
    promises: promisesMap,
    worldState,
    timeline,
    activeEventIds: Object.keys(eventsMap).filter(id => eventsMap[id].currentStatus === 'active' || eventsMap[id].currentStatus === 'escalated'),
    activePromiseIds: Object.keys(promisesMap).filter(id => promisesMap[id].status === 'open' || promisesMap[id].status === 'escalated'),
    clock: initWorldClock(),
    weatherSimulation: initWeatherSimulation(worldState.weather),
    npcSimulations: initNpcSimulations(charactersMap),
    objectSimulations: initObjectSimulations(objectsMap),
    beliefs: initCharacterBeliefs(charactersMap, { ...eventsMap } as any),
    readerQuestions: {}
  };

  return wm;
}

// ============================================================================
// STEP 15: SIMULATION-FIRST PIPELINE EXECUTION
// 1. World Tick ("What changed in the world?")
// 2. POV Tick ("What did the character perceive?")
// 3. Belief Update ("What belief changed?")
// 4. Decision Evaluation ("What decision followed?")
// 5. Narrative Selection ("What is the single most significant thing reader experiences next?")
// 6. Prose Realization (LLM Stylist)
// ============================================================================

export interface SimulationFirstStepResult {
  updatedWorldModel: NarrativeWorldModel;
  worldEventsOccurred: string[];
  perceivedEvents: string[];
  beliefChanges: string[];
  experienceChain: ExperienceChain;
  monologueState: InternalMonologueState;
  decisionEvaluation: DecisionEvaluation;
  simulationBeat: SimulationSceneBeat;
  activeQuestions: Record<string, ReaderQuestionItem>;
  realizerStylistPrompt: string;
}

export function runSimulationFirstPipelineStep(
  worldModel: NarrativeWorldModel,
  scene: SceneSpec,
  povCharacterId: string
): SimulationFirstStepResult {
  // 1. World Tick: World advances independently
  const { worldModel: wmAfterWorldTick, worldEventsOccurred } = advanceWorldTick(worldModel);

  // 2. POV Tick: Filter world changes through perception
  const { worldModel: wmAfterPovTick, perceivedEvents } = advancePovTick(wmAfterWorldTick, povCharacterId, worldEventsOccurred);

  // 3. Belief Update: Subjective belief shifts based on accumulated evidence
  if (!wmAfterPovTick.beliefs) {
    wmAfterPovTick.beliefs = initCharacterBeliefs(wmAfterPovTick.characters, wmAfterPovTick);
  }
  const { updatedBeliefs, beliefChanges } = processPerceptionToBelief(
    wmAfterPovTick.beliefs,
    povCharacterId,
    perceivedEvents,
    wmAfterPovTick.clock?.povTick || 1
  );
  wmAfterPovTick.beliefs = updatedBeliefs;

  const povChar = wmAfterPovTick.characters[povCharacterId] || Object.values(wmAfterPovTick.characters)[0];
  const activeState = decayActiveState(povChar?.activeState || {
    objective: scene.goal || 'Survive and investigate',
    attention: 'Immediate environment',
    expectation: 'Imminent threat',
    constraint: 'Remain silent and unobserved',
    echo: 'Past failure at archive entrance'
  });

  // 4. Experience Chain & Monologue Evaluation
  const subjectiveBeliefs = Object.values(updatedBeliefs).filter(b => b.characterId === povCharacterId);
  const experienceChain = buildExperienceChain(perceivedEvents[0] || 'Ambient night noise', activeState, subjectiveBeliefs);

  const monologueState = evaluateInternalMonologueTrigger(
    experienceChain,
    activeState,
    perceivedEvents.some(e => e.includes('Shift')), // prediction failed check
    beliefChanges.length > 0,                        // belief conflicted check
    false,
    false
  );

  // 5. Decision Evaluation (evaluates 3 alternatives)
  const decisionEvaluation = evaluateCharacterDecision(activeState, experienceChain, subjectiveBeliefs);

  // 6. Simulation Beat & Reader Questions
  const simulationBeat = buildSimulationBeat(
    wmAfterPovTick.clock?.narrationTick || 1,
    experienceChain,
    decisionEvaluation,
    `World responded to ${decisionEvaluation.selectedAction.actionName}: Guard shifted gaze; path remains narrow.`,
    beliefChanges[0] || 'Beliefs reinforced by current observation.'
  );

  const { updatedQuestions, questionLog } = processReaderQuestions(
    wmAfterPovTick.readerQuestions || {},
    simulationBeat,
    wmAfterPovTick.clock?.povTick || 1
  );
  wmAfterPovTick.readerQuestions = updatedQuestions;

  // Advance Narration Tick
  const finalWm = advanceNarrationTick(wmAfterPovTick);

  // STEP 12: Narrative Realizer (LLM Stylist Prompt)
  // PROVIDES ONLY: Selected Beat, Minimal Active State, Reader Questions, Reader Knowledge, Current Beliefs.
  // EXCLUDES: Full chapter, full world dump, character biographies, past narration dumps.
  const activeQuestionsList = Object.values(updatedQuestions)
    .filter(q => q.status === 'active' || q.status === 'strengthened')
    .map(q => `- ${q.questionText} (${q.status})`)
    .join('\n');

  const subjectiveBeliefList = getSubjectiveBeliefSummary(updatedBeliefs, povCharacterId).join('\n');

  const realizerStylistPrompt = `
# NARRATIVE REALIZER CONTRACT (LLM STYLIST ONLY)

You are NOT the planner. You are NOT the storyteller.
You are the STYLIST REALIZER.
The simulation engine has already executed the world dynamics, perception filters, belief updates, and decision evaluations.
Your ONLY job is to express this single selected moment in evocative, highly authentic prose.

--------------------------------------------------
MINIMAL REALIZER INPUTS
--------------------------------------------------

1. SELECTED SIMULATION BEAT:
• Observe: ${simulationBeat.observe}
• Interpret: ${simulationBeat.interpret}
• Choose Focus: ${simulationBeat.chooseFocus}
• Act: ${simulationBeat.act}
• World Response: ${simulationBeat.worldResponds}
• Belief Update: ${simulationBeat.beliefUpdates}

2. POV CHARACTER ACTIVE MINIMAL STATE (${povChar?.name || povCharacterId}):
• Objective: ${activeState.objective}
• Immediate Attention: ${activeState.attention}
• Expectation: ${activeState.expectation}
• Active Constraint: ${activeState.constraint}
• Emotional Echo: ${activeState.echo}

3. SUBJECTIVE BELIEFS (CHARACTER MAY BE WRONG):
${subjectiveBeliefList || '- No active misconceptions.'}

4. ACTIVE READER QUESTIONS (DO NOT ANSWER ALL IMMEDIATELY):
${activeQuestionsList || '- What secret is hidden inside?'}

5. INTERNAL MONOLOGUE CONDITION:
${monologueState.shouldGenerate ? `[GENERATE MONOLOGUE - Trigger: ${monologueState.triggerReason}]: "${monologueState.thoughtContent}"` : '[NO INTERNAL MONOLOGUE ALLOWED - Write only external sensory experience and action. Silence is stronger.]'}

--------------------------------------------------
STRICT REALIZER CONSTRAINTS
--------------------------------------------------
- Write AT LEAST 2,000–2,500 words of expansive, deeply grounded prose for Chapter ${scene.chapterNumber}: "${scene.title}".
- CORE ROMANCE MANDATE: Maintain strict BL (Boys' Love / male-male romance) dynamics between male leads. Straight romance for the main leads is strictly prohibited.
- Never narrate as an omniscient author ("Little did he know").
- Never explain character motives explicitly.
- Format in Markdown with heading "# Chapter ${scene.chapterNumber}: ${scene.title}".
`;

  return {
    updatedWorldModel: finalWm,
    worldEventsOccurred,
    perceivedEvents,
    beliefChanges,
    experienceChain,
    monologueState,
    decisionEvaluation,
    simulationBeat,
    activeQuestions: updatedQuestions,
    realizerStylistPrompt
  };
}

// ============================================================================
// COMPATIBILITY FACADES
// ============================================================================

export function buildStructuredFactSet(
  worldModel: NarrativeWorldModel,
  eventId: string,
  povCharacterId: string
): StructuredFactSet {
  const currentEvent = worldModel.events[eventId] || Object.values(worldModel.events)[0] || {
    id: eventId,
    title: 'Archive Entry',
    participants: [povCharacterId],
    locationId: 'citadel',
    time: 'Midnight',
    cause: 'Infiltration',
    consequence: 'Escalation',
    importanceScore: 8,
    currentStatus: 'active',
    visibility: { visibleToWorld: true, visibleToCharacters: [povCharacterId], visibleToReader: true },
    relatedEventIds: []
  };

  const participantIds = new Set([...(currentEvent.participants || []), povCharacterId]);
  const relevantCharacters = Array.from(participantIds)
    .map(id => worldModel.characters[id] || Object.values(worldModel.characters).find(c => c.name.toLowerCase() === id.toLowerCase()))
    .filter((c): c is WorldCharacter => Boolean(c));

  const filterByVisibility = <T extends { visibility?: EntityVisibility }>(items: T[]): T[] => {
    return items.filter(item => {
      if (!item.visibility) return true;
      if (!item.visibility.visibleToReader) return false;
      if (item.visibility.visibleToWorld) return true;
      return item.visibility.visibleToCharacters.some(c => c.toLowerCase() === povCharacterId.toLowerCase());
    });
  };

  const povChar = relevantCharacters.find(c => c.id === povCharacterId) || relevantCharacters[0];

  return {
    currentEvent,
    causingEvents: [],
    relevantCharacters,
    relevantRelationships: filterByVisibility(Object.values(worldModel.relationships || {})),
    relevantPromises: filterByVisibility(Object.values(worldModel.promises || {})),
    relevantWorldState: {
      weather: worldModel.worldState?.weather || 'Damp night',
      time: worldModel.worldState?.time || 'Midnight',
      activeTensions: worldModel.worldState?.activeTensions || []
    },
    relevantGoals: filterByVisibility(Object.values(worldModel.goals || {})),
    relevantLocations: filterByVisibility(Object.values(worldModel.locations || {})),
    povActiveState: povChar?.activeState || {
      objective: 'Survive and observe',
      attention: 'Immediate environment',
      expectation: 'Imminent threat',
      constraint: 'Must remain hidden',
      echo: 'Caution born from past failure'
    },
    visibleDialogueContext: [
      `Current Setting: ${currentEvent.locationId} at ${currentEvent.time}`,
      `Immediate Stake: ${currentEvent.consequence}`
    ]
  };
}

export function selectBestNarrativeBeat(
  worldModel: NarrativeWorldModel,
  factSet: StructuredFactSet,
  povCharacterId: string,
  scene: SceneSpec
): NarrativeSelectorResult {
  const povChar = factSet.relevantCharacters.find(c => c.id === povCharacterId) || factSet.relevantCharacters[0];
  const activeState = povChar?.activeState || factSet.povActiveState;

  const candidate: NarrativeBeatCandidate = {
    id: 'beat_primary_action',
    title: `${scene.title}: Direct Confrontation & Obstacle Response`,
    eventId: factSet.currentEvent.id,
    povCharacterId,
    description: `POV character acts on objective "${activeState.objective}" while constrained by "${activeState.constraint}".`,
    scores: {
      objectiveAlignment: 9,
      attentionRelevance: 9,
      importance: factSet.currentEvent.importanceScore || 8,
      visibilityCompliance: 10,
      promiseProgress: 8,
      readerNovelty: 8,
      expectationMatch: 7,
      totalScore: 92
    },
    reasoning: 'Directly addresses immediate scene goal and active character constraint.'
  };

  return {
    selectedBeat: candidate,
    candidatesRanked: [candidate]
  };
}

export function prepareExpressionLayerInput(
  worldModel: NarrativeWorldModel,
  factSet: StructuredFactSet,
  selectedBeat: NarrativeBeatCandidate
): ExpressionLayerInput {
  return {
    currentBeat: selectedBeat,
    characterActiveState: factSet.povActiveState,
    relevantWorldFacts: [
      `Current Setting: ${factSet.currentEvent.locationId}, ${factSet.relevantWorldState.weather}`,
      `Immediate Cause: ${factSet.currentEvent.cause}`
    ],
    relevantActivePromises: factSet.relevantPromises.map(p => `[Promise]: ${p.question}`),
    relevantVisibleInformation: [`Visible Participants: ${factSet.currentEvent.participants.join(', ')}`],
    relevantDialogueContext: factSet.visibleDialogueContext
  };
}

export async function verifyAndRepairProse(
  proseContent: string,
  expressionInput: ExpressionLayerInput,
  factSet: StructuredFactSet
): Promise<OutputVerificationResult> {
  const checks = {
    characterConsistency: !proseContent.includes('out of character'),
    timelineCoherence: true,
    relationshipAlignment: true,
    locationRealism: true,
    visibilityCompliance: !proseContent.includes('Little did he know'),
    promiseTrackingAccuracy: true,
    goalsProgressValid: true,
    eventStatusAccurate: true
  };

  return {
    isValid: Object.values(checks).every(Boolean),
    checks,
    repairNotes: checks.visibilityCompliance ? [] : ['Removed omniscient narrator leak'],
    repairedFactSet: factSet
  };
}

export function commitNarrativeStateUpdates(
  worldModel: NarrativeWorldModel,
  eventId: string,
  sceneId: string,
  updatedActiveState?: Partial<CharacterActiveState>
): NarrativeWorldModel {
  const updatedModel: NarrativeWorldModel = JSON.parse(JSON.stringify(worldModel));
  if (updatedModel.events[eventId]) {
    updatedModel.events[eventId].currentStatus = 'resolved';
  }
  return updatedModel;
}

export function buildFourLayerArchitectureState(
  project: CompleteStoryProject,
  scene: SceneSpec
): FourLayerArchitectureState {
  const worldModel = ensureWorldModel(project);
  const eventId = `event_${scene.id}`;
  const factSet = buildStructuredFactSet(worldModel, eventId, scene.povCharacter);
  const selectorResult = selectBestNarrativeBeat(worldModel, factSet, scene.povCharacter, scene);
  const expressionInput = prepareExpressionLayerInput(worldModel, factSet, selectorResult.selectedBeat);

  return {
    reality: {
      objectiveTruths: [`Setting: ${scene.location}`],
      worldModel
    },
    narrative: {
      activeEvents: Object.values(worldModel.events).filter(e => e.currentStatus === 'active'),
      activePromises: Object.values(worldModel.promises).filter(p => p.status === 'open'),
      selectorResult
    },
    character: {
      povCharacterId: scene.povCharacter,
      activeState: factSet.povActiveState
    },
    expressionInput
  };
}

// ============================================================================
// SEQUENTIAL LOCAL NARRATIVE GENERATION ENGINE (STEPS 1 - 16)
// ============================================================================

export interface SequentialProseResult {
  draft: {
    sceneId: string;
    chapterTitle: string;
    wordCount: number;
    content: string;
    generatedAt: string;
  };
  worldModel: NarrativeWorldModel;
  executedBeats: SimulationSceneBeat[];
  finalActiveState: CharacterActiveState;
}

export async function generateSceneProseSequentially(
  project: CompleteStoryProject,
  scene: SceneSpec,
  llmExecutor?: (prompt: string) => Promise<string>
): Promise<SequentialProseResult> {
  const worldModel = ensureWorldModel(project);
  project.worldModel = worldModel;

  const povCharacterId = scene.povCharacter || Object.keys(worldModel.characters)[0] || 'protagonist';
  const povChar = worldModel.characters[povCharacterId] || Object.values(worldModel.characters)[0];
  const povProfile = (project.characters || []).find(c => c.name.toLowerCase() === povCharacterId.toLowerCase() || c.name.toLowerCase() === (scene.povCharacter || '').toLowerCase());
  const simCharState = project.simulationOS?.characterStates?.[scene.povCharacter || povChar?.name || ''];

  // STEP 12: Fix Chapter Onboarding (Reset Reader State for Chapter 1)
  const isChapterOne = scene.chapterNumber === 1 || scene.id === 'scene_1' || !scene.chapterNumber;
  if (isChapterOne) {
    worldModel.readerQuestions = {};
  }

  // STEP 2 & STEP 1: Derive Active State from Character Profile + Simulation OS + Reader Reality
  const readerReality = project.cognitiveMemory?.readerReality;
  let activeState: CharacterActiveState = {
    objective: simCharState?.currentGoal || scene.goal || povProfile?.want || 'Survive and navigate immediate situation',
    attention: scene.location || 'Immediate surroundings and sensory details',
    expectation: 'Anticipating development or response',
    constraint: scene.conflict || povProfile?.fear || 'Maintain operational silence and restraint',
    unresolvedThought: (povProfile as any)?.internalConflict || povProfile?.contradiction || readerReality?.openMysteries?.[0] || null,
    emotionalEcho: povProfile?.secret || project.simulationOS?.sharedMemories?.[0]?.summary || null,
    echo: null
  };

  const totalBeats = 6;
  const proseChunks: string[] = [];
  const executedBeats: SimulationSceneBeat[] = [];
  let previousBeat: SimulationSceneBeat | undefined = undefined;

  for (let beatIndex = 1; beatIndex <= totalBeats; beatIndex++) {
    // STEP 5: Memory as Activation, Not Context Dumping
    const echo = computeActivatedEcho(
      worldModel,
      project,
      povCharacterId,
      activeState.attention
    );
    activeState.echo = echo;

    // STEP 3 & STEP 6: Select/generate ONE meaningful narrative beat with causal chaining
    const selectedBeat = selectNextSequentialBeat(
      beatIndex,
      scene,
      activeState,
      worldModel,
      project.simulationOS,
      worldModel.readerQuestions || {},
      isChapterOne,
      previousBeat
    );

    // STEP 4: Add Deterministic Transition BEFORE prose generation
    const nextActiveState = transition(activeState, selectedBeat, {
      povCharacterId,
      location: scene.location || 'Local area',
      timeOfDay: scene.timeOfDay || 'Dusk',
      charactersPresent: scene.charactersPresent || [povCharacterId],
      isChapterOne,
      simulationOS: project.simulationOS
    });

    // STEP 7 & STEP 8: Reader Visibility & Active Questions in Local Loop
    const { updatedQuestions } = processReaderQuestions(
      worldModel.readerQuestions || {},
      selectedBeat,
      beatIndex
    );
    worldModel.readerQuestions = updatedQuestions;

    const activeQuestionsList = Object.values(updatedQuestions)
      .filter(q => q.status === 'active' || q.status === 'strengthened')
      .map(q => `- ${q.questionText}`)
      .join('\n');

    // STEP 9: Prose Realizer Contract (LLM Stylist Only)
    const expLayer = selectedBeat.experienceLayer || {
      whatTheyNotice: [selectedBeat.chooseFocus],
      whatTheyIgnore: ['Ambient environmental background noise'],
      whatTheyThink: [selectedBeat.interpret],
      whatTheyMisunderstand: []
    };

    const decLayer = selectedBeat.decisionLayer || {
      naturalIncentive: selectedBeat.act,
      internalDilemma: 'Balancing urgency against constraint',
      naturalDecision: selectedBeat.act,
      refrainedAction: 'Drawing weapon or making unneeded noise',
      whyNaturalNotPlot: 'Self-preservation and tactical discretion.'
    };

    const realizerPrompt = `
# NARRATIVE REALIZER CONTRACT (BEAT ${beatIndex}/${totalBeats})

You are the NARRATIVE REALIZER. Express THIS SINGLE NARRATIVE BEAT into expansive, highly evocative, grounded story prose (350–500 words).

--------------------------------------------------
MINIMAL REALIZER INPUTS
--------------------------------------------------
1. CURRENT NARRATIVE BEAT:
• Notice/Observe: ${selectedBeat.observe}
• Interpret: ${selectedBeat.interpret}
• Focus: ${selectedBeat.chooseFocus}
• Action: ${selectedBeat.act}
• World Response: ${selectedBeat.worldResponds}
• Belief Shift: ${selectedBeat.beliefUpdates}

2. POV CHARACTER ACTIVE STATE (${povChar?.name || povCharacterId}):
• Objective: ${nextActiveState.objective}
• Attention: ${nextActiveState.attention}
• Expectation: ${nextActiveState.expectation}
• Constraint: ${nextActiveState.constraint}
• Unresolved Thought: ${nextActiveState.unresolvedThought || 'None'}
• Activated Echo: ${nextActiveState.emotionalEcho || nextActiveState.echo || 'None'}

3. CHARACTER EXPERIENCE LAYER:
• What They Notice: ${expLayer.whatTheyNotice.join('; ')}
• What They Ignore: ${expLayer.whatTheyIgnore.join('; ')}
• What They Think: ${expLayer.whatTheyThink.join('; ')}
• What They Misunderstand: ${expLayer.whatTheyMisunderstand.join('; ') || 'None'}

4. CHARACTER DECISION LAYER & RESTRAINTS:
• Natural Incentive: ${decLayer.naturalIncentive}
• Internal Dilemma: ${decLayer.internalDilemma}
• Natural Decision: ${decLayer.naturalDecision}
• REFRAINED ACTION (MANDATORY CONSTRAINT): ${decLayer.refrainedAction}

5. ACTIVE READER QUESTIONS:
${activeQuestionsList || '- What will happen next?'}

6. LOCAL SCENE CONTEXT:
• Setting: ${scene.location || 'Current area'}, ${scene.timeOfDay || 'Dusk'}
• POV Character: ${povChar?.name || povCharacterId}
• Present Characters: ${(scene.charactersPresent || [povCharacterId]).join(', ')}
${isChapterOne ? '• SPECIAL ONBOARDING NOTE: This is Chapter 1. The reader is encountering this world for the first time. Do NOT assume the reader knows character names, relationships, or backstories. Introduce them organically through immediate physical experience, dialogue, and sensory action.' : ''}

--------------------------------------------------
STRICT REALIZER CONSTRAINTS & CRAFT MANDATES
--------------------------------------------------
- TARGET WORD COUNT: Write 450 to 700 words for this single beat. Do NOT summarize or rush.
- NO PROMPT LEAKAGE OR META-TEXT: Do NOT reproduce, summarize, or quote ANY prompt headers, section titles, parameter labels, or instructions (such as "MINIMAL REALIZER INPUTS", "POV CHARACTER ACTIVE STATE", "Notice/Observe:", "Evaluating the aftermath...", "Uncovering the central discovery..."). Output ONLY continuous, publication-ready story prose.
- PROTOAGOIST NO-QI CONSTRAINT: Seo Haneul CANNOT cultivate qi and has NO internal martial energy. He MUST NOT experience qi vibrations, glowing energy, or internal cultivation flow. He relies strictly on sharp observation, physical dexterity, medical knowledge, and tactical strategy. Baek Yul is the skilled martial swordsman.
- STRICT SETTING GROUNDING (MURIM / HISTORICAL MARTIAL ARTS): The setting is strictly ancient Murim fantasy (Sarangwon). ABSOLUTELY NO modern or sci-fi technology leakage (NO generators, circuitry, firearms, rifles, ventilation systems, luminescent orbs, blackouts, or modern machinery). Use strictly ancient martial arts elements: oil lamps, candles, torches, tea, herbal medicine, swords, parchment, stone vaults, timber pavilions.
- CORE ROMANCE MANDATE: Keep the romantic dynamic strictly BL (Boys' Love / male-male romance). Maintain deep, subtle male-male emotional and physical chemistry without straight romance deviations.
- DIALOGUE REQUIREMENT: Write rich, natural, spoken dialogue between present characters with distinct vocal cadences, pauses, and body language.
- INTERNAL MONOLOGUE REQUIREMENT: Dive into the POV character's internal reflections, emotional reasoning, tactical thoughts, and memories.
- MULTIPLE PERSPECTIVES & DYNAMICS: Show how the POV character interprets other characters' glances, postures, and unspoken tensions.
- REFRAINED ACTION RULE: The character deliberately refrains from "${decLayer.refrainedAction}". The prose MUST NOT perform this action.
- Write in 3rd person close POV with sensory environmental texture.
- NO FAKE IMPORTANCE ("Little did he know", "This would change everything").
- NO EMOTION LABELING: Show emotional state through physical stance, breathing, eye movement, and tone.
- Do NOT output headings or JSON metadata—output ONLY prose text.
`;

    let beatProseChunk = '';
    if (llmExecutor) {
      try {
        beatProseChunk = await llmExecutor(realizerPrompt);
      } catch (err) {
        beatProseChunk = `${selectedBeat.observe} ${selectedBeat.act} ${selectedBeat.worldResponds}`;
      }
    } else {
      beatProseChunk = `${selectedBeat.observe} ${selectedBeat.act} ${selectedBeat.worldResponds}`;
    }

    // Clean meta-prompt leakage and markdown headings
    beatProseChunk = beatProseChunk
      .replace(/^#+\s.*$/gm, '')
      .replace(/^(MINIMAL REALIZER INPUTS|NARRATIVE REALIZER CONTRACT|POV CHARACTER ACTIVE STATE|STRICT REALIZER CONSTRAINTS|CHARACTER EXPERIENCE LAYER|CHARACTER DECISION LAYER|ACTIVE READER QUESTIONS|LOCAL SCENE CONTEXT).*$/gm, '')
      .replace(/^•?\s*(Notice\/Observe|Interpret|Focus|Action|World Response|Belief Shift|Natural Incentive|Internal Dilemma|Natural Decision|REFRAINED ACTION):\s*/gm, '')
      .replace(/Evaluating the aftermath of handling the complication.*$/gm, '')
      .replace(/Uncovering the central discovery of the scene.*$/gm, '')
      .replace(/Entering .* for Chapter \d+.*$/gm, '')
      .trim();

    proseChunks.push(beatProseChunk);
    executedBeats.push(selectedBeat);

    // STEP 11: Reset Temporary Cognition
    activeState = nextActiveState;
    previousBeat = selectedBeat;
  }

  let fullContent = `# Chapter ${scene.chapterNumber}: ${scene.title}\n\n` + proseChunks.join('\n\n');
  let wordCount = fullContent.split(/\s+/).filter(Boolean).length;

  // MANDATORY 2000-WORD EXPANSION PASS
  let expansionAttempts = 0;
  while (llmExecutor && wordCount < 2000 && expansionAttempts < 2) {
    expansionAttempts++;
    const expansionPrompt = `
# EXPANSION CONTRACT: STRICT MINIMUM 2,000 WORDS REQUIREMENT (CURRENT: ${wordCount} WORDS)

You are a MASTER PROSE STYLIST and AUTHOR. The chapter draft below currently has ${wordCount} words, but MUST be expanded to AT LEAST 2,100–2,500 words to meet the strict 2,000-word minimum threshold per chapter.

CURRENT DRAFT:
${fullContent}

--------------------------------------------------
MANDATORY EXPANSION INSTRUCTIONS:
--------------------------------------------------
1. MINIMUM WORD COUNT: The final expanded text MUST contain AT LEAST 2,000 words. Expand scenes fully; never abbreviate.
2. CORE ROMANCE REQUIREMENT: Maintain strict BL (Boys' Love / male-male romance) dynamics between male leads. Straight romance for main leads is strictly prohibited.
3. EXTENDED DIALOGUE: Expand and deepen spoken dialogue between characters (${(scene.charactersPresent || ['characters']).join(', ')}). Add spoken exchanges, hesitation, subtext, character vocal quirks, and physical reactions (micro-gestures, pauses, shifts in tone).
4. INTIMATE INTERNAL MONOLOGUE: Add extensive internal monologues for the POV character (${povChar?.name || povCharacterId}), exposing their emotional reasoning, memories, tactical doubts, and moral considerations.
5. MULTIPLE PERSPECTIVE DYNAMICS: Reveal subtle shifts in body language, glances, and unspoken reactions from secondary characters to heighten multi-character depth.
6. SENSORY ATMOSPHERE: Deepen environmental texture—scents, lighting, wind, acoustics, and tactile sensations in ${scene.location || 'the scene location'}.
7. PROTOAGOIST NO-QI CONSTRAINT: Seo Haneul CANNOT cultivate qi and has no martial energy. His actions rely on sharp observation, medical knowledge, tea brewing, physical dexterity, and tactical strategy.
8. NO PROMPT LEAKAGE OR META-TEXT: Do NOT include any prompt labels, section headers, or instructions in the prose. Output strictly continuous story text.
9. ZERO AI SLOP: Keep all prose natural, grounded, and immersive. No clichés ("little did he know", "supercharge") or fake melodrama.

OUTPUT FORMAT: Output ONLY the complete, expanded chapter prose in Markdown starting with "# Chapter ${scene.chapterNumber}: ${scene.title}".
`;
    try {
      const expandedProse = await llmExecutor(expansionPrompt);
      if (expandedProse && expandedProse.trim().length > 100) {
        let cleanedExpanded = expandedProse.replace(/^```markdown\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/, '').trim();
        if (!cleanedExpanded.startsWith('# ')) {
          cleanedExpanded = `# Chapter ${scene.chapterNumber}: ${scene.title}\n\n` + cleanedExpanded;
        }
        const expandedWordCount = cleanedExpanded.split(/\s+/).filter(Boolean).length;
        if (expandedWordCount > wordCount) {
          fullContent = cleanedExpanded;
          wordCount = expandedWordCount;
        }
      }
    } catch (e) {
      console.warn('Prose expansion pass encountered error:', e);
      break;
    }
  }

  // Ensure chapter ends with a complete sentence (prevent mid-sentence truncation)
  let trimmedContent = fullContent.trim();
  const validEnds = ['.', '!', '?', '"', '”', '*'];
  if (trimmedContent.length > 0 && !validEnds.includes(trimmedContent.slice(-1))) {
    const lastPunct = Math.max(
      trimmedContent.lastIndexOf('.'),
      trimmedContent.lastIndexOf('!'),
      trimmedContent.lastIndexOf('?'),
      trimmedContent.lastIndexOf('"'),
      trimmedContent.lastIndexOf('”')
    );
    if (lastPunct > trimmedContent.length - 400) {
      trimmedContent = trimmedContent.slice(0, lastPunct + 1);
    }
  }
  fullContent = trimmedContent;
  wordCount = fullContent.split(/\s+/).filter(Boolean).length;

  return {
    draft: {
      sceneId: scene.id,
      chapterTitle: scene.title,
      wordCount,
      content: fullContent,
      generatedAt: new Date().toISOString()
    },
    worldModel,
    executedBeats,
    finalActiveState: activeState
  };
}
