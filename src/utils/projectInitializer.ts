import { CompleteStoryProject, StorySeed } from '../types';
import { STORY_PRESETS } from '../data/presets';

export const DEFAULT_BLANK_SEED: StorySeed = {
  title: 'Six Spiritual Hearts',
  genre: 'Original Murim • Martial Arts Fantasy • Slow-Burn BL',
  sourceInspiration: 'Original Murim Lore, Transmigration, Soul Mutation, Daoist Vitality Alchemy, Slow-Burn BL',
  targetAudience: 'YA / New Adult readers who love character-driven Murim fantasy, slow-burn BL romance (strictly male/male romance, straight romance strictly prohibited), non-overpowered weak-to-clever protagonists, and high-stakes finite life mechanics',
  readerExpectations: 'Third-person limited multiple POVs (primarily Seo Haneul), past tense, natural dialogue, zero qi/martial arts cheat, measurable sacrifices, deep BL dynamics with Baek Yul, and rich slice-of-life',
  storyPremise: 'Unable to cultivate qi or learn martial arts, transmigrator Seo Haneul (formerly Aarav Sharma, age 19) must build a life in an original Murim world while uncovering the mystery of his Six Spiritual Hearts—knowing that if he ever exhausts every remaining life before another heart spontaneously regenerates during peaceful non-combat activity (10% chance per instance), his next death will be permanent.',
  centralQuestion: 'If every remaining life could be counted, how would you choose to spend them? Can a man who cannot become the strongest learn how to make every life worth living?',
  emotionalPromise: 'Deep emotional resonance, tender slow-burn BL romance with Baek Yul (strictly BL romance, straight romance strictly prohibited), high suspense during life consumption or heart loss, and poignant slice-of-life moments.',
  coreConflict: 'Seo Haneul must hide his six spiritual hearts from greedy sects and political factions, while balancing the terrifying price of life consumption when defending his companion Baek Yul.',
  themeKeywords: ['Finite Life', 'Mortality & Immortality', 'Strength Beyond Martial Power', 'Slow-Burn BL Romance', 'Identity & Belonging', 'Chosen Family', 'Ordinary Life in Murim']
};

/**
 * Single source of truth function for initializing a fresh project state.
 * Guaranteed to create a completely new reference tree with zero lingering caches or mutated objects.
 */
export function createInitialProject(customSeed?: StorySeed): CompleteStoryProject {
  const baseSeed = customSeed || STORY_PRESETS[0]?.seed || DEFAULT_BLANK_SEED;
  // Deep clone seed to guarantee complete reference isolation
  const seed: StorySeed = JSON.parse(JSON.stringify(baseSeed));

  const timestamp = new Date().toISOString();
  const randomSuffix = Math.random().toString(36).substring(2, 9);
  const projectId = `project_${Date.now()}_${randomSuffix}`;

  return {
    id: projectId,
    createdAt: timestamp,
    updatedAt: timestamp,
    seed,
    characters: [
      {
        id: 'char_seo_haneul',
        name: 'Seo Haneul',
        role: 'protagonist',
        surfacePersonality: 'Gentle, approachable, curious, observant, and sociable with a deep love for medicine, engineering, and tea brewing.',
        hiddenPersonality: 'Intensely cautious and deeply aware of mortality; harbors a secret flaw of sacrificing his lives too easily for others.',
        want: 'To build a peaceful, meaningful life in Murim, understand his mutated soul, and protect those he cares for.',
        need: 'To realize that his own single life matters deeply and that having multiple lives does not make him disposable.',
        lie: 'Because I have extra spiritual hearts, my survival is less important than preserving others.',
        truth: 'A man who cannot become the strongest must learn that every life—including his own—is irreplaceable.',
        fear: 'Exhausting his final heart before discovering his soul\'s origin and leaving Baek Yul alone.',
        strength: 'Exceptional intelligence, medical knowledge, calm diplomacy, and life force manipulation.',
        weakness: 'Incapable of cultivating qi or using martial arts; physically fragile against trained martial artists.',
        contradiction: 'Cherishes ordinary human life above all, yet treats his own resurrective hearts as negotiable currency.',
        secret: 'Harbors Six Spiritual Hearts in his mutated soul from transmigration and cannot cultivate qi.',
        relationshipMap: [
          {
            targetName: 'Baek Yul',
            relationship: 'Stranger/Rival turning to Trusted Partner and Slow-Burn BL Love Interest',
            dynamic: 'Quiet mutual protection, deep subtextual trust, vulnerability, and emotional anchor.'
          }
        ]
      },
      {
        id: 'char_baek_yul',
        name: 'Baek Yul',
        role: 'deuteragonist',
        surfacePersonality: 'Stoic, sharp, highly skilled swordsman of few words with an icy martial presence.',
        hiddenPersonality: 'Deeply loyal, fiercely protective, and vulnerable to Haneul\'s gentle warmth.',
        want: 'To break free from clan obligations and protect Haneul from hidden Murim threats.',
        need: 'To open his guarded heart and accept that true strength comes from emotional connection, not isolated martial mastery.',
        lie: 'Martial power is the only shield against the cruelty of Murim.',
        truth: 'A life lived purely for combat is hollow without a place and person to return to.',
        fear: 'Failing to protect Haneul when martial strength alone proves insufficient.',
        strength: 'Mastery of sword qi, flawless reflexes, tactical battle field vision.',
        weakness: 'Guarded emotions, difficulty expressing affection, tendency to shoulder burdens alone.',
        contradiction: 'Feared as a ruthless martial prodigy, yet gentle and attentive in Haneul\'s presence.',
        secret: 'Bound by a secret clan oath that he is willing to break for Haneul.',
        relationshipMap: [
          {
            targetName: 'Seo Haneul',
            relationship: 'Comrade, Emotional Anchor, and Slow-Burn BL Partner',
            dynamic: 'Unspoken devotion, fierce physical defense, and growing romantic tenderness.'
          }
        ]
      }
    ],
    conflict: {
      internalConflict: 'Seo Haneul must overcome his willingness to sacrifice his finite spiritual hearts, learning that his own existence has intrinsic value.',
      externalConflict: 'Navigating sect rivalries, clan politics, and greedy martial factions without qi or martial arts ability.',
      socialConflict: 'Living as an ordinary non-martial transmigrator in a society where martial strength dictates power and authority.',
      philosophicalConflict: 'Strength through martial dominance vs. meaning found in ordinary human warmth, craftsmanship, and chosen family.',
      antagonisticForces: [
        'Corrupt Sect Elders seeking immortal vitality alchemy',
        'Inquisitors and Shadow Enforcers hunting rare soul anomalies',
        'Rival Clan Factions exploiting ordinary villagers'
      ],
      escalationBeats: [
        'First heart consumed during a sudden ambush',
        'Resurrection Pulse triggering unwanted attention from local observers',
        'Baek Yul discovering Haneul\'s physical frailty after life consumption',
        'Deepening slow-burn BL trust amidst a high-stakes sect confrontation'
      ]
    },
    antagonist: {
      name: 'Grand Elder Mu',
      goal: 'Locate rare Daoist vitality anomalies to extend his waning lifespan and achieve artificial immortality.',
      whyRight: 'Believes that sacrificing ordinary lives is a minor price for unlocking the ultimate secrets of longevity.',
      worldview: 'The weak exist to sustain the strong; mortal life is brief and meaningless without supreme power.',
      method: 'Shadow inquisitions, scrying arrays, secret poisonings, and clan manipulation.',
      whyUnignorable: 'His inquisitors threaten the peaceful towns, physician halls, and teahouses where Haneul and Baek Yul seek sanctuary.',
      mirrorRelationship: 'Obsessed with extending his single life through theft, whereas Haneul possesses six lives but freely gives them away.'
    },
    world: {
      name: 'Central Murim Realm',
      geography: 'Sprawling continent with sacred mountain peaks, bamboo valleys, bustling river cities, quiet frontier villages, and ancient ruins.',
      politicalStructure: 'Feudal territory shared between royal governments, martial sects, merchant guilds, and noble clans.',
      economy: 'Driven by medicine, tea trade, agriculture, craftsmanship, and martial escort services.',
      religionOrBeliefs: 'Daoist alchemy, ancestral honoring, shamanic traditions, and respect for martial righteousness.',
      powerSystem: 'Qi cultivation and martial manuals dictate physical combat; supernatural soul mutations exist as rare, mysterious anomalies.',
      socialRules: [
        'Martial artists must respect sect oaths and clan hierarchy',
        'Ordinary people pay taxes and seek protection from local sects',
        'Physician halls and teahouses remain neutral sanctuaries'
      ],
      taboos: [
        'Practicing forbidden vitality theft alchemy',
        'Betraying a sworn brother or companion',
        'Exposing sect secrets to outside factions'
      ],
      dailyLife: 'Villagers tend fields, brew herbal teas, trade goods at markets, and seek sanctuary from wandering martial conflicts.',
      hiddenTruths: 'Haneul\'s soul transmigration mutated his spirit into Six Spiritual Hearts capable of spontaneous regeneration through peaceful living.',
      storyLocations: [
        {
          name: 'Pine Mist Teahouse & Physician Hall',
          description: 'A quiet, wooden sanctuary at the foot of Charcoal Mountain where Haneul brews herbal teas and treats weary travelers.',
          significance: 'Primary safe haven and place of quiet slice-of-life healing.'
        },
        {
          name: 'Bamboo Shimmer Pass',
          description: 'A misty mountain road bordered by towering bamboo, ideal for peaceful walks and sudden martial encounters.',
          significance: 'Key route between mountain wilderness and sect territories.'
        }
      ],
      impactLayer: {
        characterSuffering: 'Martial power struggles routinely disrupt ordinary townspeople and peaceful travelers.',
        characterBenefit: 'Medical knowledge and quiet diplomacy earn Haneul genuine allies across all walks of life.',
        conflictTrigger: 'The discovery of an unexplained resurrection event draws curious inquisitors to Charcoal Mountain.'
      }
    },
    beats: [],
    structure: {
      frameworkName: 'Three Act Structure',
      pacingNote: 'Slow-burn character development with atmospheric slice-of-life and high-tension survival encounters.',
      tensionCurveDescription: 'Alternates between peaceful, mindful daily living and tense, high-stakes encounters where life consumption is required.',
      keyTurningPoints: [
        'Act I: Awakening in Murim, discovering the Six Hearts, and meeting Baek Yul.',
        'Act II: Traveling together across Murim, deepening BL bond, and losing a heart to save Baek Yul.',
        'Act III: Spontaneous regeneration of a heart during a quiet walk, confronting Grand Elder Mu, choosing a shared life.'
      ]
    },
    pov: {
      narratorType: 'Limited Third Person',
      distance: 'Close',
      knowledgeLimit: 'Each POV character only knows what they reasonably observe or feel.',
      internalAccess: 'Primary internal access to Seo Haneul\'s thoughts, physical vitality, and emotional responses.',
      voiceStyle: 'Literary yet accessible, emotionally grounded, sensory, and restrained.',
      sentenceRhythm: 'Shorter rhythmic sentences during tension and fluid, poetic sentences during intimacy and reflection.'
    },
    texture: {
      speechPatterns: [
        {
          characterName: 'Seo Haneul',
          pattern: 'Polite, gentle, and remarkably observant with calm diplomacy',
          vocabularyLevel: 'Literate, articulate, with subtle modern analytical depth'
        },
        {
          characterName: 'Baek Yul',
          pattern: 'Brief, quiet, and direct with underlying warmth and vigilance',
          vocabularyLevel: 'Disciplined martial phrasing with sparse, meaningful words'
        }
      ],
      sensoryRules: [
        'Emphasize scents of pine tea, damp earth, iron blades, and autumn wind.',
        'Focus on physical micro-movements: pulse rates, steadying breaths, hand contact.'
      ],
      metaphorStyle: 'Naturalistic, Daoist, and botanical imagery (flowing water, quiet timber, mountain rain).',
      sceneAtmosphereGuide: 'Warm neutral light, subtle shadows, sensory details, and tangible physical reality.'
    },
    theme: {
      centralTheme: 'A man who cannot become the strongest learns how to make every life worth living.',
      secondaryThemes: [
        'Mortality, vulnerability, and the true cost of sacrifice',
        'Slow-burn BL romance and chosen family in a chaotic world',
        'Finding beauty and meaning in ordinary human existence'
      ],
      recurringSymbols: [
        { symbol: 'Pine Tea Cups', meaning: 'Sanctuary, shared quiet warmth, and human connection' },
        { symbol: 'Six Spiritual Hearts Resonance', meaning: 'The fragile boundary between mortality and soul mutation' },
        { symbol: 'Bamboo Leaves', meaning: 'Flexibility and resilience without rigid martial force' },
        { symbol: 'Jade Plaques', meaning: 'Sect hierarchy and worldly power compared against true human value' }
      ],
      philosophicalQuestions: [
        'If every remaining life could be counted, how would you choose to spend them?',
        'Can true strength exist without martial power or qi?'
      ],
      moralTension: 'Is sacrificing one\'s own finite life for a loved one noble or self-destructive?'
    },
    scenes: [],
    beatTraces: {},
    proseDrafts: {},
    readerSimulations: {},
    revisions: {},
    narrativeDiscoveries: {},
    simulationOS: undefined,
    worldModel: undefined,
    fourLayerState: undefined,
    evolutionLog: [],
    completedPhases: [],
    activePhase: 'seed'
  };
}

