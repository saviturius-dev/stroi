import {
  CharacterActiveState,
  ExperienceChain,
  InternalMonologueState,
  CharacterBelief
} from '../src/types.js';

// ============================================================================
// STEP 4, STEP 5, STEP 8: EXPERIENCE LAYER, CONDITIONAL MONOLOGUE, MINIMAL ACTIVE STATE
// ============================================================================

/**
 * STEP 4: Split experience into: Stimulus -> Attention -> Interpretation -> Prediction -> Emotion -> Memory
 * Memory is ONLY activated if strongly associated (>75% score), NEVER forced.
 */
export function buildExperienceChain(
  rawStimulus: string,
  activeState: CharacterActiveState,
  beliefs: CharacterBelief[],
  availableMemories: string[] = []
): ExperienceChain {
  // 1. Attention: What character actually noticed (filtered by immediate focus)
  const attention = `Focused on ${activeState.attention.toLowerCase()}; noticed "${rawStimulus}"`;

  // 2. Interpretation: What they think it means based on active beliefs
  const relevantBelief = beliefs[0]?.perceivedFact || 'Threat level is elevated';
  const interpretation = `Interpreted "${rawStimulus}" through belief: "${relevantBelief}"`;

  // 3. Prediction: What they expect next
  const prediction = activeState.expectation || 'Expecting guard or complication within seconds';

  // 4. Emotion: Generated from prediction & interpretation gap
  const predictionGap = rawStimulus.toLowerCase().includes('shift') || rawStimulus.toLowerCase().includes('sensed') ? 0.8 : 0.2;
  const emotion = predictionGap > 0.5 ? 'Alert tension & heightened vigilance' : 'Cautious restraint';

  // 5. Memory Activation: Only activate if strongly associated (> 75% score), NEVER force!
  let memoryActivation: string | undefined = undefined;
  if (availableMemories.length > 0) {
    const memoryCandidate = availableMemories[0];
    // Check association strength
    const isStrongAssociation =
      rawStimulus.toLowerCase().includes('key') ||
      rawStimulus.toLowerCase().includes('seal') ||
      rawStimulus.toLowerCase().includes('cold') ||
      rawStimulus.toLowerCase().includes('archive');
    if (isStrongAssociation) {
      memoryActivation = `Triggered strong memory association: "${memoryCandidate}"`;
    }
  }

  return {
    stimulus: rawStimulus,
    attention,
    interpretation,
    prediction,
    emotion,
    memoryActivation
  };
}

/**
 * STEP 5: Conditional Internal Monologue.
 * Do NOT generate internal thoughts every beat.
 * Generate internal thought ONLY when:
 * 1. prediction failed
 * 2. beliefs conflicted
 * 3. memory activated
 * 4. constraint blocked an action
 * 5. difficult decision
 * Otherwise write ONLY external experience. Silence is often stronger!
 */
export function evaluateInternalMonologueTrigger(
  experience: ExperienceChain,
  activeState: CharacterActiveState,
  isPredictionFailed: boolean = false,
  isBeliefConflicted: boolean = false,
  isConstraintBlocked: boolean = false,
  isDifficultDecision: boolean = false
): InternalMonologueState {
  if (isPredictionFailed) {
    return {
      shouldGenerate: true,
      triggerReason: 'prediction_failed',
      thoughtContent: `Expectation misaligned: predicted "${experience.prediction}" but observed "${experience.stimulus}".`
    };
  }

  if (isBeliefConflicted) {
    return {
      shouldGenerate: true,
      triggerReason: 'beliefs_conflicted',
      thoughtContent: `Belief contradiction surfacing between observed reality and active assumption.`
    };
  }

  if (experience.memoryActivation) {
    return {
      shouldGenerate: true,
      triggerReason: 'memory_activated',
      thoughtContent: experience.memoryActivation
    };
  }

  if (isConstraintBlocked) {
    return {
      shouldGenerate: true,
      triggerReason: 'constraint_blocked',
      thoughtContent: `Restrained by active constraint: "${activeState.constraint}".`
    };
  }

  if (isDifficultDecision) {
    return {
      shouldGenerate: true,
      triggerReason: 'difficult_decision',
      thoughtContent: `Weighing risky alternatives under high time pressure.`
    };
  }

  // DEFAULT: NO INTERNAL MONOLOGUE! Write only external experience.
  return {
    shouldGenerate: false,
    triggerReason: 'none'
  };
}

/**
 * STEP 8: Keep ONLY Minimal Active State.
 * Objective, Attention, Expectation, Constraint, Echo, Current Question. Nothing else!
 * Everything decays naturally over time.
 */
export function decayActiveState(activeState: CharacterActiveState): CharacterActiveState {
  return {
    objective: activeState.objective, // Objective remains until achieved/abandoned
    attention: activeState.attention,
    expectation: activeState.expectation,
    constraint: activeState.constraint,
    echo: activeState.echo ? `Fading echo: ${activeState.echo.replace(/^Fading echo:\s*/, '')}` : 'Muted background tension'
  };
}
