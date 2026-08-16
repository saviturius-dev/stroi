import {
  CharacterActiveState,
  DecisionEvaluation,
  EvaluatedAction,
  CharacterBelief,
  ExperienceChain
} from '../src/types.js';

// ============================================================================
// STEP 6: REPLACE DECISION LAYER
// Objective -> Possible Actions -> Evaluation -> Selected Action -> Rejected Actions
// Every important decision evaluates alternatives. Humans compare possibilities.
// ============================================================================

export function evaluateCharacterDecision(
  activeState: CharacterActiveState,
  experience: ExperienceChain,
  beliefs: CharacterBelief[]
): DecisionEvaluation {
  const objective = activeState.objective || 'Secure entrance without alerting sentinels';
  const constraint = activeState.constraint || 'Must not leave physical trace';

  // Generate 3 distinct possible actions
  const actionA: EvaluatedAction = {
    actionName: 'Direct Swift Infiltration',
    description: 'Cross the open courtyard during the next guard shadow gap',
    expectedOutcome: 'Reach door in 5 seconds, but high risk if patrol turns back',
    perceivedRisk: 8,
    alignmentWithObjective: 9,
    score: 0
  };

  const actionB: EvaluatedAction = {
    actionName: 'Covert Wall Hugging & Observation',
    description: 'Press against wall shadows, waiting for full patrol rotation',
    expectedOutcome: 'Safest path, but risks losing time and missing opportunity window',
    perceivedRisk: 3,
    alignmentWithObjective: 8,
    score: 0
  };

  const actionC: EvaluatedAction = {
    actionName: 'Sensory Distraction Creation',
    description: 'Throw a small stone toward outer courtyard to draw guard gaze',
    expectedOutcome: 'Clears direct line of sight, but leaves audio artifact that increases alert status',
    perceivedRisk: 6,
    alignmentWithObjective: 7,
    score: 0
  };

  const possibleActions = [actionA, actionB, actionC];

  // Evaluate each action deterministically based on objective & constraint
  possibleActions.forEach(action => {
    const riskPenalty = action.perceivedRisk * 0.6;
    const constraintBonus = action.description.toLowerCase().includes('shadow') ? 2.5 : 0;
    action.score = action.alignmentWithObjective * 1.5 + constraintBonus - riskPenalty;
  });

  // Sort by score
  possibleActions.sort((a, b) => b.score - a.score);

  const selectedAction = possibleActions[0];
  const rejectedActions = possibleActions.slice(1);

  const rationale = `Selected "${selectedAction.actionName}" over "${rejectedActions[0].actionName}" because it minimizes risk (${selectedAction.perceivedRisk}/10 vs ${rejectedActions[0].perceivedRisk}/10) while respecting constraint "${constraint}".`;

  return {
    objective,
    possibleActions,
    selectedAction,
    rejectedActions,
    rationale
  };
}
