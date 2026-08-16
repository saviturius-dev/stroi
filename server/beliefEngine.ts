import {
  NarrativeWorldModel,
  CharacterBelief,
  WorldCharacter
} from '../src/types.js';

// ============================================================================
// STEP 3: BELIEF STATE ENGINE
// Reality -> Perception -> Belief -> Decision
// Never allow character to reason directly from Reality!
// Reality is true; Belief may be wrong. Beliefs change only with evidence.
// ============================================================================

export function initCharacterBeliefs(
  characters: Record<string, WorldCharacter>,
  worldModel: NarrativeWorldModel
): Record<string, CharacterBelief> {
  const beliefs: Record<string, CharacterBelief> = {};

  Object.values(characters).forEach(char => {
    // Primary belief regarding security/threats
    const b1Id = `belief_${char.id}_security`;
    beliefs[b1Id] = {
      id: b1Id,
      characterId: char.id,
      subject: 'Archive Security Patrols',
      perceivedFact: 'Patrols inspect the gate every hour on the dot',
      realityFact: 'Patrols are disorganized and guard shift change happens every 45 minutes',
      confidence: 85,
      isAccurate: false, // Subjective belief is WRONG!
      evidenceAccumulated: ['Observed guard post at midnight'],
      lastUpdatedTick: 1
    };

    // Belief regarding allies
    const b2Id = `belief_${char.id}_loyalty`;
    beliefs[b2Id] = {
      id: b2Id,
      characterId: char.id,
      subject: 'Preceptor Intentions',
      perceivedFact: 'The Preceptor is unaware of the stolen archive key',
      realityFact: 'The Preceptor intentionally leaked the key as bait',
      confidence: 70,
      isAccurate: false, // Critical misconception driving drama
      evidenceAccumulated: ['Found key left in desk drawer without seal'],
      lastUpdatedTick: 1
    };
  });

  return beliefs;
}

/**
 * Update beliefs based on accumulated perception evidence.
 * Beliefs change ONLY when enough evidence accumulates (> 2 distinct evidence pieces).
 */
export function processPerceptionToBelief(
  beliefs: Record<string, CharacterBelief>,
  povCharacterId: string,
  perceivedEvents: string[],
  currentTick: number
): {
  updatedBeliefs: Record<string, CharacterBelief>;
  beliefChanges: string[];
} {
  const updatedBeliefs: Record<string, CharacterBelief> = JSON.parse(JSON.stringify(beliefs));
  const beliefChanges: string[] = [];

  Object.values(updatedBeliefs).forEach(belief => {
    if (belief.characterId === povCharacterId) {
      // Check if perceived events contain evidence contradicting or supporting belief
      perceivedEvents.forEach(evt => {
        if (
          evt.toLowerCase().includes('movement') ||
          evt.toLowerCase().includes('patrol') ||
          evt.toLowerCase().includes('guard')
        ) {
          belief.evidenceAccumulated.push(evt);

          // When evidence count reaches 3, belief updates/shifts
          if (belief.evidenceAccumulated.length >= 3 && !belief.isAccurate) {
            belief.perceivedFact = 'Guard shift times are irregular; the schedule is unpredictable';
            belief.confidence = 60;
            belief.isAccurate = true; // Evidence forces shift closer to reality
            belief.lastUpdatedTick = currentTick;
            beliefChanges.push(
              `Belief Shift (${belief.subject}): "${belief.perceivedFact}" (Shifted after accumulating ${belief.evidenceAccumulated.length} pieces of evidence)`
            );
          }
        }
      });
    }
  });

  return { updatedBeliefs, beliefChanges };
}

/**
 * Retrieve subjective beliefs for decision engine (ensures character acts on beliefs, NOT reality).
 */
export function getSubjectiveBeliefSummary(
  beliefs: Record<string, CharacterBelief>,
  povCharacterId: string
): string[] {
  return Object.values(beliefs)
    .filter(b => b.characterId === povCharacterId)
    .map(b => `[Subjective Belief - ${b.subject}]: ${b.perceivedFact} (Confidence: ${b.confidence}%)`);
}
