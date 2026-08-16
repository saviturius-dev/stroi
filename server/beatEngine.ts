import {
  SimulationSceneBeat,
  ReaderQuestionItem,
  NarrativeSelectorScoring,
  ThreeTestsResult,
  ExperienceChain,
  DecisionEvaluation,
  NarrativeWorldModel,
  CharacterActiveState,
  EntityVisibility
} from '../src/types.js';

// ============================================================================
// LOCAL STATEFUL BEAT ENGINE & TRANSITION LOGIC
// ============================================================================

export interface TransitionRealityContext {
  povCharacterId: string;
  location: string;
  timeOfDay: string;
  charactersPresent: string[];
  isChapterOne?: boolean;
  simulationOS?: any;
}

/**
 * Deterministic Transition Engine.
 * Executed BEFORE prose generation.
 * Updates Active State:
 * - objective: maintained or updated based on beat consequence
 * - attention: shifts to immediate new focus
 * - expectation: recalculated based on immediate world response
 * - constraint: maintained or tightened/relaxed
 * - predictionError: calculated by comparing consequence vs expectation
 * - unresolvedThought: set if beat created a question/concern; decayed if resolved
 * - emotionalEcho: updated if new association activated; decayed if obsolete
 */
export function transition(
  currentState: CharacterActiveState,
  selectedBeat: SimulationSceneBeat,
  relevantReality: TransitionRealityContext
): CharacterActiveState {
  // 1. Calculate Prediction Error (consequence vs prior expectation)
  let predictionError: 'expected' | 'mildly_unexpected' | 'strongly_unexpected' = 'expected';
  const respLower = selectedBeat.worldResponds.toLowerCase();
  const expLower = currentState.expectation.toLowerCase();

  if (respLower.includes('fail') || respLower.includes('unexpected') || respLower.includes('trap') || respLower.includes('ambush')) {
    predictionError = 'strongly_unexpected';
  } else if (respLower.includes('resist') || respLower.includes('stiff') || respLower.includes('creak') || respLower.includes('shift')) {
    if (!expLower.includes('resist') && !expLower.includes('stiff')) {
      predictionError = 'mildly_unexpected';
    }
  }
  selectedBeat.predictionError = predictionError;

  // 2. Objective: Continues or shifts based on beat outcome
  let nextObjective = currentState.objective;
  if (selectedBeat.changesObjective || respLower.includes('block') || respLower.includes('locked')) {
    if (respLower.includes('block') || respLower.includes('locked')) {
      nextObjective = `Bypass immediate obstacle: ${selectedBeat.worldResponds.slice(0, 45)}`;
    } else if (selectedBeat.act.toLowerCase().includes('inspect') || selectedBeat.act.toLowerCase().includes('examine')) {
      nextObjective = `Verify finding and maintain awareness of surroundings`;
    }
  }

  // 3. Attention: Moves toward immediate sensory focus / world response
  let nextAttention = selectedBeat.chooseFocus || selectedBeat.observe;
  if (selectedBeat.worldResponds && selectedBeat.worldResponds.length > 5) {
    nextAttention = `${selectedBeat.chooseFocus} (World Response: ${selectedBeat.worldResponds.slice(0, 50)})`;
  }

  // 4. Expectation: What expectation forms next
  let nextExpectation = `Anticipating outcome of ${selectedBeat.act.slice(0, 40)}`;
  if (predictionError === 'strongly_unexpected') {
    nextExpectation = `Bracing for fallout of unexpected result: ${selectedBeat.worldResponds.slice(0, 50)}`;
  } else if (respLower.includes('guard') || respLower.includes('footstep') || respLower.includes('voice')) {
    nextExpectation = 'Preparing for immediate physical presence or inquiry';
  } else if (respLower.includes('open') || respLower.includes('yield') || respLower.includes('unlock')) {
    nextExpectation = 'Expecting access or immediate sight of interior';
  } else {
    nextExpectation = `Watching for reaction to ${selectedBeat.act.slice(0, 30)}`;
  }

  // 5. Constraint: Re-evaluate relevance
  let nextConstraint = currentState.constraint;
  if (respLower.includes('alert') || respLower.includes('listen') || respLower.includes('watchful')) {
    nextConstraint = `Heightened restraint: Maintain silence and non-threatening posture`;
  }

  // 6. Unresolved Thought: Question or concern created or decayed
  let nextUnresolvedThought: string | null = currentState.unresolvedThought || null;
  if (predictionError !== 'expected') {
    nextUnresolvedThought = `Why did ${selectedBeat.chooseFocus.slice(0, 30)} not react as expected?`;
  } else if (selectedBeat.beliefUpdates.toLowerCase().includes('confirmed')) {
    nextUnresolvedThought = null; // Decayed upon confirmation
  }

  // 7. Emotional Echo: Remained, decayed, or replaced
  let nextEcho: string | null = currentState.emotionalEcho || currentState.echo || null;
  if (selectedBeat.interpret.toLowerCase().includes('memory') || selectedBeat.observe.toLowerCase().includes('seal')) {
    // Keep echo
  } else if (nextEcho) {
    nextEcho = null; // Decay after one beat unless re-triggered
  }

  return {
    objective: nextObjective,
    attention: nextAttention,
    expectation: nextExpectation,
    constraint: nextConstraint,
    unresolvedThought: nextUnresolvedThought,
    emotionalEcho: nextEcho,
    echo: nextEcho
  };
}

/**
 * Memory as Activation, Not Context Dumping.
 * Query existing memory/canon systems for single most relevant currently activated association.
 * Return AT MOST ONE memory/association string OR null.
 */
export function computeActivatedEcho(
  worldModel: NarrativeWorldModel,
  project: any,
  povCharacterId: string,
  stimulus: string
): string | null {
  const lowerStimulus = stimulus.toLowerCase();
  const char = worldModel.characters?.[povCharacterId] || Object.values(worldModel.characters || {})[0];
  const charSecrets = char?.secrets || [];

  if (lowerStimulus.includes('seal') || lowerStimulus.includes('mark') || lowerStimulus.includes('symbol')) {
    return charSecrets[0] ? `Secret resonance: ${charSecrets[0]}` : 'Memory: The carved emblem at the threshold';
  }

  if (lowerStimulus.includes('archive') || lowerStimulus.includes('paper') || lowerStimulus.includes('ledger') || lowerStimulus.includes('document')) {
    return 'Memory: A previous search under candlelight';
  }

  if (lowerStimulus.includes('guard') || lowerStimulus.includes('boots') || lowerStimulus.includes('blade') || lowerStimulus.includes('iron')) {
    return 'Memory: Echoes of past nocturnal encounters';
  }

  if (project?.simulationOS?.sharedMemories && project.simulationOS.sharedMemories.length > 0) {
    const mem = project.simulationOS.sharedMemories[0];
    if (mem?.summary) return `Shared memory: ${mem.summary}`;
  }

  return null;
}

/**
 * Select One Sequential Beat at a Time.
 * Connects Active State, Experience Layer, Decision Layer, and World State.
 */
export function selectNextSequentialBeat(
  beatNumber: number,
  scene: any,
  activeState: CharacterActiveState,
  worldModel: NarrativeWorldModel,
  simulationOS: any,
  questions: Record<string, ReaderQuestionItem>,
  isChapterOne: boolean,
  previousBeat?: SimulationSceneBeat
): SimulationSceneBeat {
  const povCharName = scene.povCharacter || Object.keys(worldModel.characters || {})[0] || 'Protagonist';
  const companionName = (scene.charactersPresent || []).find((c: string) => c.toLowerCase() !== povCharName.toLowerCase()) || 'Companion';
  const loc = scene.location || 'Current area';

  // Strict causal chaining: Previous beat's consequence becomes the direct observation/cause of the current beat
  let observe = previousBeat
    ? `${povCharName} observes the direct result of ${previousBeat.act}: ${previousBeat.worldResponds}`
    : `${povCharName} steps into ${loc}, taking in the dim oil lamplight, the scent of dried herbs and ink, and ${companionName}'s quiet posture.`;

  let interpret = previousBeat
    ? `Assessing position following the event: pursuing objective "${activeState.objective}".`
    : `Evaluating how to achieve the goal ("${activeState.objective}") without triggering suspicion ("${activeState.constraint}").`;

  let chooseFocus = activeState.attention || loc;
  let act = `${povCharName} moves quietly through ${loc} toward the target.`;
  let worldResponds = `The room remains quiet, save for the faint rustle of silk robes and breath.`;
  let beliefUpdates = `Gains clearer understanding of local positioning and security.`;

  // Scene-specific narrative beats
  if (beatNumber === 1) {
    observe = `${povCharName} steps through the entryway into ${loc}, taking in the dim lamplight, scent of pine tea, and ${companionName}'s vigilant gaze.`;
    interpret = `Checking for immediate threats while staying focused on goal: ${activeState.objective}.`;
    chooseFocus = `The doorway threshold and inner tables in ${loc}`;
    act = `${povCharName} closes the heavy wooden door behind him without making a sound, locking eyes with ${companionName}.`;
    worldResponds = `${companionName} sets down his teacup and gives a low, single nod of recognition.`;
    beliefUpdates = `Initial position in ${loc} is secure for now.`;
  } else if (beatNumber === 2) {
    observe = `${povCharName} listens as ${companionName} speaks in a quiet whisper, pointing toward a hidden compartment or parchment in ${loc}.`;
    interpret = `Recognizing that achieving "${activeState.objective}" requires inspecting the indicated item immediately.`;
    chooseFocus = `The hidden latch and parchment in ${loc}`;
    act = `${povCharName} approaches the wooden desk, examining the brass lock mechanism and the ink markings.`;
    worldResponds = `The wooden panel slides back under his touch, revealing an ancient rolled scroll.`;
    beliefUpdates = `Confirms that the location contains the sought evidence.`;
  } else if (beatNumber === 3) {
    observe = `${povCharName} notices a unexpected obstacle during inspection: ${scene.conflict || 'a fresh crimson wax seal over the keyhole'}.`;
    interpret = `Fearing that constraint ("${activeState.constraint}") might be breached if the lock is forced carelessly.`;
    chooseFocus = `The crimson seal and brass keyhole`;
    act = `${povCharName} uses a slender steel pin from his sleeve to bypass the lock mechanism without damaging the seal.`;
    worldResponds = `The brass latch clicks open silently, exposing the secret document.`;
    beliefUpdates = `Realizes the stakes surrounding ${scene.informationRevealed || 'this location'} are even higher than anticipated.`;
  } else if (beatNumber === 4) {
    observe = `A sudden floorboard creak echoes from the outer corridor, followed by the slow scrape of boots outside ${loc}.`;
    interpret = `Checking if ${companionName} remains calm and ready under sudden pressure.`;
    chooseFocus = `${companionName}'s hand resting near his concealed blade`;
    act = `${povCharName} steps smoothly between the door and ${companionName}, exchanging a tense, quiet look of mutual protection.`;
    worldResponds = `The footsteps linger at the doorway for three long heartbeats, then slowly move down the hall.`;
    beliefUpdates = `Strengthens confidence in ${companionName}'s shared loyalty and protective bond.`;
  } else if (beatNumber === 5) {
    observe = `Unfolding the ancient parchment, ${povCharName} reads the hidden text revealing: ${scene.informationRevealed || 'the true lineage decree'}.`;
    interpret = `Understanding the immediate tactical impact on goal: ${activeState.objective}.`;
    chooseFocus = `The crimson ink inscription on the parchment`;
    act = `${povCharName} shows the revealed passage to ${companionName} and carefully tucks the scroll into his inner robe.`;
    worldResponds = `${companionName} exhales a quiet breath, recognizing the profound significance of the discovery.`;
    beliefUpdates = `Primary scene objective ("${activeState.objective}") is substantially accomplished.`;
  } else { // beatNumber === 6
    observe = `A distant temple bell echoes across Sarangwon, signaling the arrival of the night patrol.`;
    interpret = `Recognizing that immediate departure is necessary before the inquisitor guards return.`;
    chooseFocus = `The hidden rear exit of ${loc}`;
    act = `${povCharName} signals ${companionName} to move out toward the side courtyard without leaving a trace.`;
    worldResponds = `They slip away smoothly into the night mist just as the outer guards enter the main corridor.`;
    beliefUpdates = `Transits into subsequent chapter phase with heightened momentum.`;
  }

  return {
    beatNumber,
    observe,
    interpret,
    chooseFocus,
    act,
    worldResponds,
    beliefUpdates,
    experienceLayer: {
      whatTheyNotice: [chooseFocus, observe],
      whatTheyIgnore: [`Ambient structural creaks`, `Minor physical fatigue`],
      whatTheyThink: [interpret],
      whatTheyMisunderstand: [`Assumed no one else was tracking this location`]
    },
    decisionLayer: {
      naturalIncentive: `Fulfill ${activeState.objective} while maintaining cover`,
      internalDilemma: `Balancing urgency against active constraint (${activeState.constraint})`,
      naturalDecision: act,
      refrainedAction: `Making loud declarations or panicking under pressure`,
      whyNaturalNotPlot: `${povCharName} relies on composure, tactical awareness, and shared trust with ${companionName}.`
    },
    changesWorld: true,
    changesBelief: true,
    changesObjective: beatNumber === 5,
    changesReaderKnowledge: true,
    isPruned: false
  };
}

/**
 * Build Simulation Beat from Experience & Decision Engine.
 */
export function buildSimulationBeat(
  beatNumber: number,
  experience: ExperienceChain,
  decision: DecisionEvaluation,
  worldResponse: string,
  beliefUpdateText: string
): SimulationSceneBeat {
  const observe = experience.stimulus;
  const interpret = experience.interpretation;
  const chooseFocus = experience.attention;
  const act = decision.selectedAction.description;
  const worldResponds = worldResponse;
  const beliefUpdates = beliefUpdateText;

  const changesWorld = worldResponds.length > 5 && !worldResponds.toLowerCase().includes('nothing happens');
  const changesBelief = beliefUpdates.length > 5 && !beliefUpdates.toLowerCase().includes('unchanged');
  const changesObjective = decision.selectedAction.alignmentWithObjective >= 8;
  const changesReaderKnowledge = true;

  return {
    beatNumber,
    observe,
    interpret,
    chooseFocus,
    act,
    worldResponds,
    beliefUpdates,
    experienceLayer: {
      whatTheyNotice: [chooseFocus],
      whatTheyIgnore: [`Ambient noise`],
      whatTheyThink: [interpret],
      whatTheyMisunderstand: [`Minor environmental noise`]
    },
    decisionLayer: {
      naturalIncentive: decision.selectedAction.actionName,
      internalDilemma: decision.rationale,
      naturalDecision: decision.selectedAction.description,
      refrainedAction: decision.rejectedActions[0]?.actionName || 'Forced confrontation',
      whyNaturalNotPlot: 'Character prioritizes self-preservation.'
    },
    changesWorld,
    changesBelief,
    changesObjective,
    changesReaderKnowledge,
    isPruned: false
  };
}

/**
 * Reader Questions Tracker.
 */
export function processReaderQuestions(
  existingQuestions: Record<string, ReaderQuestionItem>,
  currentBeat: SimulationSceneBeat,
  currentTick: number
): {
  updatedQuestions: Record<string, ReaderQuestionItem>;
  questionLog: string[];
} {
  const updatedQuestions: Record<string, ReaderQuestionItem> = JSON.parse(JSON.stringify(existingQuestions || {}));
  const questionLog: string[] = [];

  if (Object.keys(updatedQuestions).length === 0) {
    updatedQuestions['q_1'] = {
      id: 'q_1',
      questionText: 'What secret is hidden at this location?',
      status: 'active',
      importance: 8,
      createdInTick: 1
    };
    updatedQuestions['q_2'] = {
      id: 'q_2',
      questionText: 'Will the protagonist accomplish the immediate goal unobserved?',
      status: 'active',
      importance: 8,
      createdInTick: 1
    };
  }

  Object.values(updatedQuestions).forEach(q => {
    if (q.status === 'active') {
      if (currentBeat.observe.toLowerCase().includes('guard') || currentBeat.act.toLowerCase().includes('inspect')) {
        q.status = 'strengthened';
        questionLog.push(`Question Strengthened: "${q.questionText}"`);
      }
    }
  });

  const activeCount = Object.values(updatedQuestions).filter(
    q => q.status === 'active' || q.status === 'strengthened'
  ).length;

  if (activeCount === 0) {
    const newQId = `q_${Date.now()}`;
    updatedQuestions[newQId] = {
      id: newQId,
      questionText: 'What unexpected complication will emerge next?',
      status: 'active',
      importance: 7,
      createdInTick: currentTick
    };
    questionLog.push(`New Question Created: "${updatedQuestions[newQId].questionText}"`);
  }

  return { updatedQuestions, questionLog };
}

/**
 * Narrative Selector Scoring
 */
export function scoreBeatForSelection(
  beat: SimulationSceneBeat,
  activeState: CharacterActiveState,
  questions: Record<string, ReaderQuestionItem>
): NarrativeSelectorScoring {
  const significance = beat.changesWorld ? 9 : 6;
  const predictionError = beat.predictionError === 'strongly_unexpected' ? 10 : beat.predictionError === 'mildly_unexpected' ? 8 : 6;
  const objectiveRelevance = beat.changesObjective ? 9 : 6;
  const constraintPressure = activeState.constraint ? 8 : 5;
  const readerNovelty = beat.changesReaderKnowledge ? 9 : 7;
  const questionImpact = Object.values(questions).some(q => q.status === 'strengthened') ? 9 : 6;

  const totalScore =
    significance * 1.5 +
    predictionError * 1.3 +
    objectiveRelevance * 1.4 +
    constraintPressure * 1.2 +
    readerNovelty * 1.1 +
    questionImpact * 1.3;

  return {
    significance,
    predictionError,
    objectiveRelevance,
    constraintPressure,
    readerNovelty,
    questionImpact,
    totalScore
  };
}

/**
 * Three Tests Verification
 */
export function verifyThreeTests(
  proseSentence: string,
  activeState: CharacterActiveState,
  worldModel: NarrativeWorldModel
): ThreeTestsResult {
  const lower = proseSentence.toLowerCase();
  const characterTestPassed = !lower.includes('little did he know') &&
    !lower.includes('unbeknownst to') &&
    !lower.includes('destiny awaited');

  const readerTestPassed = !lower.includes('as explained in the story bible') &&
    !lower.includes('as previously stated');

  const worldTestPassed = !lower.includes('the narrator decided');

  const overallPassed = characterTestPassed && readerTestPassed && worldTestPassed;
  const rejectionReason = !overallPassed
    ? 'Failed Three Tests: Contains omniscient or meta-narrative leakage.'
    : undefined;

  return {
    characterTestPassed,
    readerTestPassed,
    worldTestPassed,
    overallPassed,
    rejectionReason
  };
}
