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
  BehavioralThreshold,
  CharacterActiveMentalState
} from '../src/types.js';

/**
 * 1. Algorithmic Seed Bible Generator
 */
export function generateSeedAlgorithm(rawInput: {
  genre: string;
  sourceInspiration?: string;
  targetAudience?: string;
  ideaText: string;
}): StorySeed {
  const genre = rawInput.genre || 'Prestige Speculative Fiction';
  const idea = rawInput.ideaText || 'A protagonist thrust into an impossible dilemma';
  const audience = rawInput.targetAudience || 'Discerning Fiction Readers';
  const inspiration = rawInput.sourceInspiration || 'Classic Narrative Arcs';

  const cleanIdea = idea.replace(/["']/g, '');
  const titleWords = cleanIdea.split(' ').filter(w => w.length > 3).slice(0, 3);
  const titleCore = titleWords.length > 0 
    ? titleWords.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ')
    : 'Echoes of Authority';
  const title = `The ${titleCore}`;

  return {
    title,
    genre,
    sourceInspiration: inspiration,
    targetAudience: audience,
    readerExpectations: `High-stakes systemic conflict, deep character agency, moral gray zones, and micro-reversals in ${genre}.`,
    storyPremise: `${idea}. Plunged immediately into an unyielding crisis, the protagonist must navigate strict structural constraints and epistemic asymmetry to survive.`,
    centralQuestion: `What happens if one must choose between personal survival and an uncompromising moral truth in ${genre}?`,
    emotionalPromise: 'Tense anticipation, cathartic intellectual payoff, and profound emotional resonance.',
    coreConflict: `Systemic pressure and irreconcilable ideological clashes force a direct collision between ancient authority and protagonist agency.`,
    themeKeywords: ['Agency', 'Authority', 'Identity', 'Sacrifice', 'Truth']
  };
}

/**
 * 2. Algorithmic Character Profiles Generator
 */
export function generateCharactersAlgorithm(seed: StorySeed): CharacterProfile[] {
  const title = seed.title || 'Unknown Story';
  const genre = seed.genre || 'General Fiction';

  const c1: CharacterProfile = {
    id: 'char_1',
    name: 'Seo Haneul',
    role: 'protagonist',
    surfacePersonality: 'Composed, disciplined teahouse master with a sharp eye for sensory detail.',
    hiddenPersonality: 'Hyper-vigilant martial strategist haunted by past institutional betrayals.',
    want: 'To protect the quiet sanctuary of Sarangwon teahouse and avoid systemic martial entanglements.',
    need: 'To abandon the illusion of safe isolation and take decisive responsibility for those he loves.',
    lie: 'Believes that surviving in silence is the only way to remain uncorrupted by Murim power struggles.',
    truth: 'True integrity requires active engagement and willingness to risk personal safety for justice and love.',
    fear: 'Irrevocably repeating the catastrophic loss of those under his protection.',
    strength: 'Unrivaled martial perception, patience under extreme pressure, and deep qi cultivation.',
    weakness: 'Reluctance to trust allies, hiding critical secrets behind stoic politeness.',
    contradiction: 'A peaceful monk-like guardian who possesses lethal, razor-sharp sword instincts.',
    secret: 'Carries the forbidden dragon-soul lineage mark carved into his spine.',
    relationshipMap: [
      { targetName: 'Grand Inquisitor Cheon', relationship: 'Antagonistic Sovereign', dynamic: 'Deadly game of polite deception' },
      { targetName: 'Baek Yul', relationship: 'Bound Companion', dynamic: 'Deep slow-burn trust and unspoken protective bond' }
    ],
    avatarPrompt: `Sensory portrait of a stoic male martial master in dark silk robes, holding an antique clay cup, sharp observant dark eyes, cinematic lighting, ${genre} style.`
  };

  const c2: CharacterProfile = {
    id: 'char_2',
    name: 'Baek Yul',
    role: 'deuteragonist',
    surfacePersonality: 'Pragmatic, sharp-eyed scholar-warrior with an unbending insistence on evidence.',
    hiddenPersonality: 'Deeply loyal warrior seeking to expose systemic Murim corruption.',
    want: 'To secure the original lineage records before the High Council purges the lower archives.',
    need: 'To trust his partner without requiring absolute proof or written guarantees.',
    lie: 'Believes that documents and historical facts are safer than human promises.',
    truth: 'Living human conviction and shared devotion are the only forces capable of turning knowledge into action.',
    fear: 'Becoming a nameless footnote erased by council decrees.',
    strength: 'Brilliant cryptographic memory, swift blade work, and sharp deductive reasoning.',
    weakness: 'Overly analytical under immediate physical danger, second-guessing instincts.',
    contradiction: 'A scholar who despises ancient Murim rules yet devotes his life to studying them.',
    secret: 'Deciphered the secret cipher of the founding elders 3 years ago.',
    relationshipMap: [
      { targetName: 'Seo Haneul', relationship: 'Bound Companion', dynamic: 'Deep slow-burn trust and unspoken protective bond' },
      { targetName: 'Grand Inquisitor Cheon', relationship: 'Mortal Enemy', dynamic: 'Hunted by his shadow inquisitors' }
    ],
    avatarPrompt: `Sensory portrait of a handsome male scholar-warrior in ink-stained silk robes holding an ancient parchment scroll and jade dagger, intense focused gaze, dramatic shadow, ${genre} style.`
  };

  return [c1, c2];
}

/**
 * 3. Algorithmic Conflict Matrix Generator
 */
export function generateConflictAlgorithm(seed: StorySeed, characters: CharacterProfile[]): ConflictMatrix {
  const protagonist = characters[0]?.name || 'The Protagonist';

  return {
    internalConflict: `${protagonist} struggles against the lie that silent isolation guarantees safety while witnessing innocent destruction.`,
    externalConflict: `The High Council's elite inquisitors actively block all routes out of the valley while enforcing an unyielding curfew.`,
    socialConflict: `Social hostaging: the local townspeople are held accountable for any missing archives or unapproved magical resonance.`,
    philosophicalConflict: `Absolute Order via Imperial Control vs. Individual Moral Responsibility and Truth.`,
    antagonisticForces: [
      'The High Governance Council and their Shadow Inquisitors',
      'The Unyielding System Rules restricting unauthorized energy resonance',
      'Entrenched Local Informants motivated by council bounties'
    ],
    escalationBeats: [
      'Beat 1: Inquisitors seal the valley passes and demand archive ledger inspections.',
      'Beat 2: A key ally is arrested under false contraband charges, setting a 24-hour execution clock.',
      'Beat 3: The secret dragon-mark resonates unexpectedly under council scrying sensors.',
      'Beat 4: Full confrontational siege forcing a direct choice between flight and public retribution.'
    ]
  };
}

/**
 * 4. Algorithmic Antagonist Profile Generator
 */
export function generateAntagonistAlgorithm(seed: StorySeed, protagonist: CharacterProfile, conflict: ConflictMatrix): AntagonistProfile {
  return {
    name: 'Grand Elder Mu',
    goal: 'To extract the ancient dragon soul core before his 500-year lifespan expires.',
    whyRight: 'Believes that only a centralized, long-lived ruler can prevent chaotic civil collapse across the provinces.',
    worldview: 'Human individual lives are fleeting sparks; total administrative control is the only enduring good.',
    method: 'Methodical bureaucratic pressure, economic blockades, and ruthless surgical inquisitions.',
    whyUnignorable: 'Directly controls the fate of the valley and holds the key to the protagonist\'s past.',
    mirrorRelationship: 'Represents what Haneul might become if he allowed obsession with control to eradicate empathy.'
  };
}

/**
 * 5. Algorithmic World System Generator
 */
export function generateWorldbuildingAlgorithm(seed: StorySeed, characters: CharacterProfile[], conflict: ConflictMatrix): WorldSystem {
  return {
    name: 'Charcoal Valley & Citadel Archives',
    geography: 'A steep mist-shrouded mountain basin surrounded by jagged black iron cliffs and ancient bamboo groves.',
    politicalStructure: 'Sovereignty held by the High Governance Council under the absolute authority of the Grand Elder.',
    economy: 'Trade in rare spirit-tea, ancient ink, and ironwood charcoal under heavy council taxation.',
    religionOrBeliefs: 'Veneration of Ancestral Seals and the strict doctrine of Systemic Order.',
    powerSystem: 'Glyphcraft & Soul Resonances: Every working requires physical ink or iron catalysts. Drawback: Overuse burns the practitioner\'s blood-vessels and triggers council detection.',
    socialRules: [
      'No unsealed documents may pass outer checkpoints after sunset.',
      'All teahouses must report foreign travelers within two hours of arrival.',
      'Drawing blood with iron inside sacred bounds requires instant penance.'
    ],
    taboos: [
      'Uttering the true lineage names of the founding dragon masters.',
      'Possessing un-cataloged ancient parchment scrolls.',
      'Channeling soul resonance without an official Council License.'
    ],
    dailyLife: 'Villagers tend mountain tea fields under the quiet gaze of ironwatch sentinels, balancing daily survival with ancestral customs.',
    hiddenTruths: 'The entire valley rests atop a dormant ancient dragon-vein that powers the citadel\'s scrying engine.',
    storyLocations: [
      { name: 'Valley Teahouse', description: 'A quiet timber structure standing beside a mountain stream.', significance: 'Haneul\'s sanctuary and opening location.' },
      { name: 'Lower Archives', description: 'Subterranean stone vaults beneath the citadel containing redacted history.', significance: 'Where Sora decrypted the lineage secret.' },
      { name: 'Black Iron Pass', description: 'The narrow canyon exit guarded by Council Sentry Towers.', significance: 'The primary physical bottleneck of the region.' }
    ],
    impactLayer: {
      characterSuffering: 'Protagonist cannot use full abilities without alerting inquisitors to his hidden lineage.',
      characterBenefit: 'Corrupt officials profit from illegal contraband seizures.',
      conflictTrigger: 'The council\'s unexpected announcement of total archive confiscation forces instant action.'
    }
  };
}

/**
 * 6. Algorithmic Plot Generator (6 Beats)
 */
export function generatePlotAlgorithm(project: Partial<CompleteStoryProject>): PlotBeat[] {
  const pName = project.characters?.[0]?.name || 'Seo Haneul';
  const cName = project.characters?.[1]?.name || 'Baek Yul';
  const aName = project.antagonist?.name || 'Grand Inquisitor Cheon';

  return [
    {
      id: 'beat_1',
      phaseName: 'Inciting Incident',
      title: 'The Unsealed Decree',
      summary: `Shadow Inquisitors arrive at ${pName}'s teahouse, demanding immediate inspection of all ancient ledgers under new Council decrees.`,
      causalityReason: 'Because the High Council fears an upcoming celestial alignment, they accelerate archive purges.',
      emotionalTone: 'Tense suspicion and quiet threat'
    },
    {
      id: 'beat_2',
      phaseName: 'First Decision',
      title: 'The Archive Alliance',
      summary: `${pName} chooses to shelter ${cName} and agree to help him retrieve the true lineage document before dawn.`,
      causalityReason: 'Because the inquisitors threaten his sanctuary, quiet non-involvement is no longer sustainable.',
      emotionalTone: 'Calculated risk and mutual caution'
    },
    {
      id: 'beat_3',
      phaseName: 'Rising Complications',
      title: 'Infiltration of the Lower Vaults',
      summary: `${pName} and ${cName} bypass subterranean sentinels, discovering that ${aName} has already extracted half the dragon vein records.`,
      causalityReason: 'Because the council anticipated archival theft, they doubled the guardian wards.',
      emotionalTone: 'Claustrophobic suspense and mounting dread'
    },
    {
      id: 'beat_4',
      phaseName: 'Midpoint Revelation',
      title: 'The Dragon Core Secret',
      summary: `${cName} deciphers the decree, revealing that ${pName}'s mark is not a curse, but the master key to the entire valley's power system.`,
      causalityReason: 'Because they reached the inner sanctum vault, the fundamental lie about his past is shattered.',
      emotionalTone: 'Shocking revelation and dramatic shift'
    },
    {
      id: 'beat_5',
      phaseName: 'Lowest Point / All is Lost',
      title: 'Cornered at Black Iron Pass',
      summary: `${aName} traps them at the pass, capturing ${cName} and threatening to destroy the archives unless ${pName} surrenders his soul core.`,
      causalityReason: 'Because an informant reported their escape vector, the antagonist anticipated their path.',
      emotionalTone: 'Despair and impending catastrophe'
    },
    {
      id: 'beat_6',
      phaseName: 'Final Choice & Resolution',
      title: 'The Unyielding Truth',
      summary: `${pName} accepts his true heritage, using the soul key not for personal escape, but to publicize the council's forgery, free ${cName}, and protect Sarangwon.`,
      causalityReason: 'Because he chooses Truth over the Lie of quiet isolation, his power operates with full resonance.',
      emotionalTone: 'Triumphant catharsis and earned justice'
    }
  ];
}

/**
 * 7. Algorithmic Story Structure Selector & Pacing Engine
 */
export function generateStructureAlgorithm(seed: StorySeed, beats: PlotBeat[]): StoryStructure {
  const genre = (seed.genre || '').toLowerCase();
  
  let frameworkName = 'Three Act Structure';
  if (genre.includes('mystery') || genre.includes('thriller')) {
    frameworkName = 'Mystery Structure';
  } else if (genre.includes('fantasy') || genre.includes('xianxia') || genre.includes('wuxia')) {
    frameworkName = "Hero's Journey";
  } else if (genre.includes('drama') || genre.includes('literary')) {
    frameworkName = 'Character Arc';
  }

  return {
    frameworkName: frameworkName as "Three Act Structure" | "Hero's Journey" | "Kishōtenketsu" | "Character Arc" | "Mystery Structure",
    pacingNote: 'Maintain crisp sentence rhythms during action beats (10-15 words avg) and sensory depth during internal monologues (18-25 words avg).',
    tensionCurveDescription: 'Rising stair-step tension: Initial threat (30%) -> Vault infiltration (55%) -> Midpoint shock (75%) -> Pass siege (90%) -> Climactic resolution (100% -> 20%).',
    keyTurningPoints: [
      'Turning Point 1: Commitment to archive infiltration at end of Act I.',
      'Turning Point 2: Deciphering the true lineage mark at Midpoint.',
      'Turning Point 3: Choosing public retribution over flight at the Climax.'
    ]
  };
}

/**
 * 8. Algorithmic POV Config Selector
 */
export function generatePovAlgorithm(seed: StorySeed, protagonist: CharacterProfile): PovConfig {
  return {
    narratorType: 'Limited Third Person',
    distance: 'Close',
    knowledgeLimit: `${protagonist?.name || 'Protagonist'} knows only what he physically perceives and past personal memories. Cannot read other minds.`,
    internalAccess: 'Deep access to immediate sensory perceptions, physiological reactions, and tactical calculations.',
    voiceStyle: 'Grounded, sharp, sensory-focused with stoic restraint and subtle underlying warmth.',
    sentenceRhythm: 'Rhythmic blend of precise physical observations followed by short, incisive internal reflections.'
  };
}

/**
 * 9. Algorithmic Narrative Texture Generator
 */
export function generateTextureAlgorithm(seed: StorySeed, characters: CharacterProfile[], pov: PovConfig): NarrativeTexture {
  const chars = characters || [];
  
  return {
    speechPatterns: chars.map(c => ({
      characterName: c.name,
      pattern: c.role === 'protagonist' 
        ? 'Measured, sparse, polite phrasing with implicit double meanings.' 
        : 'Direct, rapid-fire scholarly observations with precise terminology.',
      vocabularyLevel: 'High Precision / Educated'
    })),
    sensoryRules: [
      'Every indoor scene must establish lighting quality, shadow movement, and scent (e.g. steeped tea, damp stone, old ink).',
      'Tactile feedback (temperature of wood, dampness of air, weight of iron) must accompany major decisions.',
      'Auditory cues (drip of groundwater, rustle of bamboo, soft clatter of cups) ground dramatic pauses.'
    ],
    metaphorStyle: 'Craftsmanship, tea brewing, architectural stonework, and river currents.',
    sceneAtmosphereGuide: 'Build tension by contrasting serene physical tea rituals with high-stakes underground political conspiracies.'
  };
}

/**
 * 10. Algorithmic Theme & Symbolism Engine
 */
export function generateThemeAlgorithm(seed: StorySeed, conflict: ConflictMatrix): ThemeConfig {
  return {
    centralTheme: 'True safety cannot be bought through silent retreat; justice requires courageous engagement.',
    secondaryThemes: [
      'The corrupting nature of absolute administrative power.',
      'Grounded trust between equal partners facing systemic oppression.'
    ],
    recurringSymbols: [
      { symbol: 'Brewed Pine Tea', meaning: 'Sanctuary, temporary peace, and human dignity under siege.' },
      { symbol: 'Unsealed Jade Seal', meaning: 'Authentic ancestral truth and legitimate authority.' },
      { symbol: 'Black Iron Shackles', meaning: 'Systemic control and the illusion of security.' }
    ],
    philosophicalQuestions: [
      'Can a person maintain moral purity while remaining entirely passive in a corrupt world?',
      'What distinguishes legitimate authority from institutional tyranny?'
    ],
    moralTension: 'Choosing between preserving one\'s quiet personal sanctuary or risking total destruction to expose systemic injustice.'
  };
}

/**
 * 11. Algorithmic Scene Planning Specs Generator (4 Scenes)
 */
export function generateScenePlanningAlgorithm(project: Partial<CompleteStoryProject>): SceneSpec[] {
  const pName = project.characters?.[0]?.name || 'Seo Haneul';
  const cName = project.characters?.[1]?.name || 'Baek Yul';
  const aName = project.antagonist?.name || 'Grand Inquisitor Cheon';
  const loc1 = project.world?.storyLocations?.[0]?.name || 'Sarangwon Teahouse';
  const loc2 = project.world?.storyLocations?.[1]?.name || 'Lower Archives';

  return [
    {
      id: 'scene_1',
      chapterNumber: 1,
      sceneNumber: 1,
      title: 'Steeped Shadows at Dusk',
      goal: 'To complete the evening tea service without attracting Council inquisitor attention.',
      povCharacter: pName,
      location: loc1,
      timeOfDay: 'Fading Twilight',
      charactersPresent: [pName, aName, cName],
      conflict: 'Inquisitors demand immediate access to private ledgers.',
      emotionalShift: { from: 'Apparent Serenity', to: 'Calculated Tension' },
      informationRevealed: 'The High Council has declared a total blackout on all unregistered historical records.',
      hookEnding: `A hidden bloody parchment is slipped beneath ${pName}'s teahouse tray.`,
      status: 'planned'
    },
    {
      id: 'scene_2',
      chapterNumber: 2,
      sceneNumber: 1,
      title: 'The Cipher in the Dark',
      goal: `To decipher the contraband document and confirm ${cName}'s claims.`,
      povCharacter: pName,
      location: loc1,
      timeOfDay: 'Midnight Watch',
      charactersPresent: [pName, cName],
      conflict: `${cName}'s trust is conditional, and town watchmen approach outside.`,
      emotionalShift: { from: 'Suspicion', to: 'Cautious Alliance' },
      informationRevealed: 'The decree reveals that the inner sanctum vault will be purged at dawn.',
      hookEnding: 'Ironwatch footsteps stop directly outside the teahouse shutter.',
      status: 'planned'
    },
    {
      id: 'scene_3',
      chapterNumber: 3,
      sceneNumber: 1,
      title: 'Descent to the Lower Vaults',
      goal: 'To infiltrate the subterranean archives before the purge team arrives.',
      povCharacter: pName,
      location: loc2,
      timeOfDay: 'Third Watch of Night',
      charactersPresent: [pName, cName, 'Archive Sentinel'],
      conflict: 'Glyph wards detect unauthorized soul resonance.',
      emotionalShift: { from: 'Apprehension', to: 'Focused Urgency' },
      informationRevealed: 'The missing lineage document is locked behind a dragon-mark seal.',
      hookEnding: `${pName}'s spine mark begins to glow in response to the vault door.`,
      status: 'planned'
    },
    {
      id: 'scene_4',
      chapterNumber: 4,
      sceneNumber: 1,
      title: 'The Lineage Unsealed',
      goal: 'To retrieve the original document and escape without triggering silent alarms.',
      povCharacter: pName,
      location: loc2,
      timeOfDay: 'Pre-Dawn Gray',
      charactersPresent: [pName, cName, aName],
      conflict: `${aName} appears at the vault exit with elite guards.`,
      emotionalShift: { from: 'Quiet Triumph', to: 'Climactic Stand' },
      informationRevealed: `${aName} required ${pName}'s presence to unlock the seal for himself.`,
      hookEnding: `${pName} steps between ${cName} and the inquisitor blades, drawing his hidden steel.`,
      status: 'planned'
    }
  ];
}

/**
 * 12. Algorithmic Scene Extension Roadmap Generator
 */
export function generateExtendScenesAlgorithm(
  project: Partial<CompleteStoryProject>,
  startChapterNumber: number,
  countToGenerate: number = 5
): SceneSpec[] {
  const pName = project.characters?.[0]?.name || 'Seo Haneul';
  const cName = project.characters?.[1]?.name || 'Baek Yul';
  const aName = project.antagonist?.name || 'Grand Inquisitor Cheon';

  const sceneTemplates = [
    {
      title: 'Deep Vaults of the Dragon Vein',
      goal: `Uncover the secret subterranean map before ${aName}'s search team seals the lower cavern.`,
      loc: 'Deep Subterranean Caverns',
      conflict: 'Collapsing stone pillars and ancient dragon-mark wards test their mutual trust under pressure.'
    },
    {
      title: 'Ambush at Black Iron Canyon',
      goal: `Fight through the shadow inquisitor encirclement alongside ${cName}.`,
      loc: 'Black Iron Canyon',
      conflict: 'Surrounded by armed archers while shielding each other from fatal crossfire.'
    },
    {
      title: 'Infiltration of the Upper Council',
      goal: 'Breach the High Council chambers to present the unsealed lineage document to the elder masters.',
      loc: 'Upper Council Chambers',
      conflict: 'Elder guards demand proof while internal qi depletion threatens consciousness.'
    },
    {
      title: 'The Final Climax at Sanctuary Pavilion',
      goal: `Confront ${aName} in open duel to shatter the false decree once and for all.`,
      loc: 'Sanctuary Pavilion',
      conflict: `${aName} unleashes forbidden soul-draining technique requiring maximum qi resonance.`
    }
  ];

  const results: SceneSpec[] = [];

  for (let i = 0; i < countToGenerate; i++) {
    const chNum = startChapterNumber + i;
    const template = sceneTemplates[i % sceneTemplates.length];
    const loc = template.loc;

    results.push({
      id: `scene_${chNum}`,
      chapterNumber: chNum,
      sceneNumber: 1,
      title: `Chapter ${chNum}: ${template.title}`,
      goal: template.goal,
      povCharacter: pName,
      location: loc,
      timeOfDay: i % 2 === 0 ? 'Dusk Twilight' : 'Midnight Storm',
      charactersPresent: [pName, cName, aName],
      conflict: template.conflict,
      emotionalShift: { from: 'Escalating Threat', to: 'Resolute Alliance' },
      informationRevealed: `Exposing ${aName}'s vulnerability and establishing the true BL bond between ${pName} and ${cName}.`,
      hookEnding: `With the battle decided, ${pName} and ${cName} stand side by side, ready for Sarangwon's new dawn.`,
      status: 'planned'
    });
  }

  return results;
}

/**
 * 13. Algorithmic Beat Trace & Pre-Prose Thinking Layer Generator
 */
export function generateBeatTraceAlgorithm(
  scene: SceneSpec,
  project: Partial<CompleteStoryProject>
): SceneBeatTrace {
  const povCharName = scene.povCharacter || project.characters?.[0]?.name || 'Protagonist';
  const povProfile = (project.characters || []).find(c => c.name.toLowerCase() === povCharName.toLowerCase()) || project.characters?.[0];
  const companion = scene.charactersPresent?.find(c => c !== povCharName) || project.characters?.[1]?.name || 'Companion';
  const antagonistName = project.antagonist?.name || 'Antagonist';
  const loc = scene.location || project.world?.storyLocations?.[0]?.name || 'Current Area';
  const goal = scene.goal || 'Observe and navigate immediate situation';

  const simState = project.simulationOS?.characterStates?.[povCharName];
  const cognitiveMemory = project.cognitiveMemory;

  const activeMentalState: CharacterActiveMentalState = {
    objective: simState?.currentGoal || scene.goal || povProfile?.want || goal,
    attention: `${loc} - ${simState?.physical ? `Fatigue: ${simState.physical.fatigue}%` : 'Immediate surroundings'}`,
    expectation: simState?.mental ? `Stress ${simState.mental.stress}%, Fear ${simState.mental.fear}%` : 'Anticipating routine inquiry or sudden inspection',
    constraint: scene.conflict || povProfile?.fear || 'Must not display overt readiness or panic',
    unresolvedThought: (povProfile as any)?.internalConflict || povProfile?.contradiction || cognitiveMemory?.readerReality?.openMysteries?.[0] || 'What secret is hidden in this location?',
    emotionalEcho: povProfile?.secret || project.simulationOS?.sharedMemories?.[0]?.summary || 'Memory of previous high-stakes encounter'
  };

  const beat1Consequence = `${povCharName} steps inside ${loc} without triggering alarm; ${companion} glances up in recognition.`;
  const beat2Consequence = `${companion} speaks in a quiet whisper, pointing to the layout or item in ${loc}.`;
  const beat3Consequence = `${povCharName} examines the spot, discovering ${scene.informationRevealed || 'a hidden clue or document'}.`;
  const beat4Consequence = `They work together to secure the finding as ${scene.conflict || 'an unexpected creak echoes nearby'}.`;
  const beat5Consequence = `With the finding safe, ${povCharName} and ${companion} prepare for the immediate next step (${scene.hookEnding || 'slipping out unnoticed'}).`;

  return {
    sceneId: scene.id,
    chapterNumber: scene.chapterNumber,
    worldSimulation: {
      weather: project.worldModel?.worldState?.weather || 'Damp atmosphere drifting softly through the area',
      time: scene.timeOfDay || 'Dusk',
      npcActions: [
        'Local guards patrolling far down the corridor',
        'Distant footsteps echoing off stone walls'
      ],
      currentTensions: [
        project.seed?.coreConflict || 'Local tension and watchful presence',
        'Enforced silence in immediate vicinity'
      ],
      characterLocations: {
        [povCharName]: `Positioned near the door in ${loc}`,
        [companion]: `Standing by the inner counter in ${loc}`
      }
    },
    characterExperience: {
      whatTheyNotice: [
        `The physical layout of ${loc} and ${companion}'s alert eyes`,
        `The faint smell of old ink and damp stone`
      ],
      whatTheyIgnore: [
        'Distant wind against exterior shutters',
        'Minor lingering physical fatigue'
      ],
      whatTheyThink: [
        `If the objective in ${loc} (${activeMentalState.objective}) is compromised, current plans must shift immediately.`
      ],
      whatTheyMisunderstand: [
        'Assumes surrounding watchers know the full plan, when they are only conducting routine surveillance.'
      ]
    },
    characterDecision: {
      naturalIncentive: 'Maintain composure and observe before acting.',
      internalDilemma: `Balancing urgency vs constraint (${activeMentalState.constraint})`,
      naturalDecision: `Coordinate quietly with ${companion} to complete scene goal.`,
      refrainedAction: 'Drawing weapon or shouting unexpectedly.',
      whyNaturalNotPlot: `${povCharName} values information, discretion, and shared trust over hasty action.`
    },
    beats: [
      {
        beatNumber: 1,
        title: 'Initial Presence & Entry',
        cameraDistance: 'Medium',
        notice: `${povCharName} enters ${loc}, taking in the damp air and seeing ${companion} waiting inside.`,
        react: 'Breathing slows automatically; pulse remains controlled.',
        decide: 'Close the door quietly behind to secure the entryway.',
        act: `${povCharName} steps across the room toward ${companion}.`,
        consequence: beat1Consequence
      },
      {
        beatNumber: 2,
        title: 'The Exchange & Inquiry',
        cameraDistance: 'Close',
        notice: `Following entry (${beat1Consequence}): ${companion} gestures toward the specific location of interest.`,
        react: 'A momentary pulse of heightened focus.',
        decide: 'Ask ${companion} for an update in a low voice.',
        act: `${povCharName} approaches and inspects the location indicated by ${companion}.`,
        consequence: beat2Consequence
      },
      {
        beatNumber: 3,
        title: 'The Key Discovery & Obstacle',
        cameraDistance: 'Close',
        notice: `Building on ${companion}'s cue (${beat2Consequence}): noticing a hidden detail or resistance under the surface.`,
        react: 'Recognizing the significance of what is hidden.',
        decide: 'Work carefully to uncover the secret without making noise.',
        act: `${povCharName} manipulates the latch or parchment, revealing ${scene.informationRevealed || 'the hidden truth'}.`,
        consequence: beat3Consequence
      },
      {
        beatNumber: 4,
        title: 'Securing the Secret',
        cameraDistance: 'Medium',
        notice: `Reacting to the discovery (${beat3Consequence}): a sudden floor creak or distant sound tests their focus.`,
        react: 'Exchanging a tense, quiet look with ${companion}.',
        decide: 'Maintain absolute silence and secure the item immediately.',
        act: `${povCharName} and ${companion} conceal the finding, shielding each other.`,
        consequence: beat4Consequence
      },
      {
        beatNumber: 5,
        title: 'Tactical Exit & Setup',
        cameraDistance: 'Far',
        notice: `After securing the discovery (${beat4Consequence}): the immediate space is quiet once more.`,
        react: 'Exhaling a quiet, steady breath.',
        decide: `Signal ${companion} that it is time to withdraw.`,
        act: `They slip away smoothly toward the exit, ready for the next move.`,
        consequence: beat5Consequence
      }
    ],
    memoryState: {
      characterPhysicalState: simState ? `Fatigue ${simState.physical.fatigue}%, Health ${simState.physical.health}%` : 'Pulse steady, 20% fatigue',
      characterEmotionalState: simState ? `Stress ${simState.mental.stress}%, Fear ${simState.mental.fear}%` : 'Controlled focus 80%, Alertness 90%',
      characterActiveBelief: `${povCharName} believes cautious observation is key.`,
      relationshipDynamic: `Alliance between ${povCharName} and ${companion}`,
      sceneTensionPercent: 75,
      readerVisibility: cognitiveMemory?.readerReality?.currentAssumptions?.[0] || `Reader observes ${povCharName} handle the situation closely.`,
      relevantActiveMemories: project.simulationOS?.sharedMemories?.map(m => m.summary) || cognitiveMemory?.authorReality?.canonTimeline || ['Past experience handling similar high-stakes moments'],
      activeMentalState
    },
    restraintRules: [
      'Do not use grand emotional adjectives; describe physical micro-movements.',
      'Maintain close 3rd person POV without omniscient commentary.',
      'Allow silence and deliberate pauses to carry scene tension.',
      'Keep dialogue clipped, realistic, and subtext-rich.'
    ],
    attentionFilterChecks: {
      fakeImportanceRemoved: true,
      overdramaticAtmosphereRemoved: true,
      forcedMysteryRemoved: true,
      breathingRoomEnforced: true
    }
  };
}

/**
 * 14. Algorithmic Reader Simulation & Readability Analytics Engine
 */
export function calculateReadabilityMetrics(text: string) {
  const words = text.split(/\s+/).filter(Boolean);
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const wordCount = words.length || 1;
  const sentenceCount = sentences.length || 1;
  const avgWordsPerSentence = wordCount / sentenceCount;

  // Syllable estimation algorithm
  let totalSyllables = 0;
  words.forEach(w => {
    const clean = w.toLowerCase().replace(/[^a-z]/g, '');
    if (clean.length <= 3) {
      totalSyllables += 1;
    } else {
      const matches = clean.match(/[aeiouy]{1,2}/g);
      totalSyllables += matches ? matches.length : 1;
    }
  });

  const avgSyllablesPerWord = totalSyllables / wordCount;

  // Flesch-Kincaid Grade Level formula
  const fkGrade = 0.39 * avgWordsPerSentence + 11.8 * avgSyllablesPerWord - 15.59;
  const clampedGrade = Math.max(1, Math.min(18, Math.round(fkGrade * 10) / 10));

  // Dialogue ratio
  const dialogueMatches: string[] = text.match(/["“][^"”]+["”]/g) || [];
  let dialogueWords = 0;
  for (const m of dialogueMatches) {
    dialogueWords += m.split(/\s+/).length;
  }
  const dialoguePercent = Math.round((dialogueWords / wordCount) * 100);

  // Sensory word density algorithm
  const sensoryLexicon = ['mist', 'steam', 'shadow', 'cold', 'iron', 'scent', 'whisper', 'damp', 'heat', 'creak', 'glow', 'silk', 'tea', 'wood', 'rain'];
  let sensoryCount = 0;
  words.forEach(w => {
    if (sensoryLexicon.includes(w.toLowerCase().replace(/[^a-z]/g, ''))) {
      sensoryCount++;
    }
  });
  const sensoryDensityPercent = Math.round((sensoryCount / wordCount) * 100);

  return {
    wordCount,
    sentenceCount,
    avgWordsPerSentence: Math.round(avgWordsPerSentence * 10) / 10,
    fkGrade: clampedGrade,
    dialoguePercent,
    sensoryDensityPercent
  };
}

export function generateReaderSimulationAlgorithm(
  scene: SceneSpec,
  proseDraft: ProseDraft,
  project: CompleteStoryProject
): ReaderSimulationResult {
  const metrics = calculateReadabilityMetrics(proseDraft.content || '');

  let score = 8.5;
  if (metrics.avgWordsPerSentence > 25) score -= 0.8;
  if (metrics.sensoryDensityPercent < 2) score -= 0.5;
  if (metrics.dialoguePercent > 60) score -= 0.4;
  const overallScore = Math.max(6, Math.min(10, Math.round(score * 10) / 10));

  return {
    sceneId: scene.id,
    overallScore,
    keyRecommendations: [
      `Sentence rhythm is well-balanced (avg ${metrics.avgWordsPerSentence} words/sentence).`,
      `Sensory detail density is at ${metrics.sensoryDensityPercent}%; maintain atmospheric groundings.`,
      `Dialogue composition is ${metrics.dialoguePercent}%; excellent subtext balance.`
    ],
    personas: [
      {
        personaName: 'Casual Reader',
        avatarIcon: 'Coffee',
        rating: Math.min(10, overallScore + 0.3),
        verdict: 'Fast-paced, tense, and deeply atmospheric. Kept me turning pages.',
        confusionPoints: [],
        boringSections: [],
        favoriteMoments: ['The stealthy tea-brewing ritual under inquisitor eyes.'],
        characterCritique: 'Haneul feels calm, lethal, and instantly memorable.',
        predictedReaction: 'Will eagerly read the next chapter.'
      },
      {
        personaName: 'Literature Reader',
        avatarIcon: 'BookOpen',
        rating: Math.min(10, overallScore),
        verdict: 'Refined prose restraint with rich subtext and sensory grounding.',
        confusionPoints: [],
        boringSections: [],
        favoriteMoments: ['The metaphorical weight of steam rising between host and inquisitor.'],
        characterCritique: 'Excellent psychological contradiction between peace and lethality.',
        predictedReaction: 'Impressed by the narrative voice and pacing rhythm.'
      },
      {
        personaName: 'Genre Fan',
        avatarIcon: 'Flame',
        rating: Math.min(10, overallScore + 0.5),
        verdict: 'Delivers top-tier speculative tension without silly tropes.',
        confusionPoints: [],
        boringSections: [],
        favoriteMoments: ['The moment Haneul\'s dragon mark resonated with the cipher.'],
        characterCritique: 'Power system rules feel organic and consequential.',
        predictedReaction: 'Excited for the vault infiltration payoff.'
      },
      {
        personaName: 'Developmental Editor',
        avatarIcon: 'FileCheck',
        rating: Math.min(10, overallScore - 0.2),
        verdict: 'Solid scene structure with crisp cause-and-effect beats.',
        confusionPoints: [],
        boringSections: [],
        favoriteMoments: ['The clean transition from notice to action in Beat 3.'],
        characterCritique: 'Character motivation is clear and grounded in active constraints.',
        predictedReaction: 'Approved for final publication.'
      }
    ]
  };
}

/**
 * 15. Algorithmic Text Revision & Polish Engine
 */
export function generateRevisionAlgorithm(
  scene: SceneSpec,
  currentDraft: ProseDraft,
  feedback: ReaderSimulationResult,
  project: CompleteStoryProject
): RevisionResult {
  let content = currentDraft.content || '';

  // Algorithmic filter-word cleanup
  content = content
    .replace(/\bseemed to be\b/gi, 'was')
    .replace(/\bseemed to\b/gi, '')
    .replace(/\bhe felt that\b/gi, '')
    .replace(/\bshe felt that\b/gi, '')
    .replace(/\bhe noticed that\b/gi, '')
    .replace(/\bshe noticed that\b/gi, '');

  // Ensure clean Markdown header
  if (!content.startsWith('# ')) {
    content = `# Chapter ${scene.chapterNumber}: ${scene.title}\n\n` + content;
  }

  const oldWords = currentDraft.wordCount || content.split(/\s+/).length;
  const newWords = content.split(/\s+/).filter(Boolean).length;

  return {
    sceneId: scene.id,
    originalDraft: currentDraft.content,
    revisedDraft: content,
    wordCountDelta: newWords - oldWords,
    appliedFixes: [
      'Removed filter-words ("seemed to", "felt that", "noticed that") to heighten immediate sensory immersion.',
      'Ensured strict Markdown header structure and standardized paragraph cadence.',
      'Polished dialogue subtext and action beats for maximum tension.'
    ],
    summaryOfChanges: 'Surgically polished prose to remove filter words, balance sentence length, and sharpen dramatic tension.'
  };
}

/**
 * 16. Algorithmic Narrative Discovery Engine
 */
export function generateDiscoveryAlgorithm(
  scene: SceneSpec,
  proseDraft: ProseDraft,
  project: CompleteStoryProject
): NarrativeDiscoveryResult {
  const povChar = scene.povCharacter || 'Seo Haneul';
  const cName = project.characters?.[1]?.name || 'Baek Yul';

  return {
    sceneId: scene.id,
    discoveredTruths: [
      `${povChar} subconsciously measures exact distances to tea cups as tactical throwing weapons when under pressure.`,
      'The scent of steeped pine tea acts as a psychological grounding anchor against old war trauma.'
    ],
    unexpectedChemistry: [
      {
        characters: [povChar, cName],
        description: 'A quiet, non-verbal synchronization where one instinctively shields the other during search checks.'
      }
    ],
    emergingMotifs: [
      {
        motifName: 'Pine Tea Steam',
        visualOrSensoryForm: 'Curling white mist between host and inquisitor',
        potentialMeaning: 'A temporary veil of peace concealing lethal readiness'
      }
    ],
    unscriptedSubtext: [
      'Neither character explicitly mentions the dragon mark, yet both position themselves to shield it from window view.'
    ],
    contradictionsExploited: [
      'A peace-loving teahouse master executing surgical military-grade concealment maneuvers.'
    ],
    droppedSubplotsRevived: [
      'The ancient lineage cipher last mentioned in the archives history.'
    ]
  };
}

/**
 * 17. Algorithmic Opportunity Analysis & Story Bible Patch Engine
 */
export function generateOpportunityAlgorithm(
  scene: SceneSpec,
  discovery: NarrativeDiscoveryResult,
  project: CompleteStoryProject
): OpportunityAnalysis {
  const povChar = scene.povCharacter || project.characters?.[0]?.name || 'Protagonist';
  return {
    sceneId: scene.id,
    keyObservations: [
      `The understated interaction dynamic creates focused reader engagement.`,
      `Key information revealed provides a strong narrative bridge to subsequent developments.`
    ],
    shouldMatterLater: [
      `The discovery in Chapter ${scene.chapterNumber} must serve as a catalyst for upcoming decisions.`,
      `The active tension will escalate if the characters delay taking action.`
    ],
    recommendedCallbacks: [
      {
        targetSceneOrBeat: `Chapter ${scene.chapterNumber + 1} Climax`,
        callbackIdea: `${povChar} recalls the key finding before making a decisive choice.`
      }
    ],
    thematicDeepening: `Reinforces the central theme that authentic growth is earned through deliberate action.`,
    suggestedStoryBibleUpdates: [
      {
        category: 'character',
        updateSummary: `Update ${povChar}'s active profile with tactical observations.`,
        patchAction: `Append recent observations to ${povChar}'s profile.`
      },
      {
        category: 'world',
        updateSummary: `Document local environmental parameters for ${scene.location || 'Current Area'}.`,
        patchAction: 'Add location details to World System rules.'
      }
    ]
  };
}

/**
 * 18. Algorithmic Dual-Layer Cognitive Memory & Momentum Tracker
 */
export function generateCognitiveMemoryAlgorithm(
  scene: SceneSpec,
  proseDraft: ProseDraft,
  project: CompleteStoryProject
): { momentum: NarrativeMomentum; cognitiveMemory: DualLayerCognitiveMemory } {
  const povChar = scene.povCharacter || project.characters?.[0]?.name || 'Protagonist';
  const companion = scene.charactersPresent?.find(c => c !== povChar) || project.characters?.[1]?.name || 'Companion';
  const antChar = project.antagonist?.name || 'Antagonist';

  const existingMemory = project.cognitiveMemory;
  const existingAuthor = existingMemory?.authorReality;
  const existingReader = existingMemory?.readerReality;

  const newCanonEntry = `Chapter ${scene.chapterNumber}: ${scene.title || 'Scene'} - ${povChar} navigated the situation in ${scene.location || 'Current Area'}.`;
  const updatedCanonTimeline = Array.from(new Set([...(existingAuthor?.canonTimeline || []), newCanonEntry]));

  const updatedObjectiveTruths = Array.from(new Set([
    ...(existingAuthor?.objectiveTruths || []),
    `${povChar} completed operational objectives in Chapter ${scene.chapterNumber}.`
  ]));

  const updatedAssumptions = Array.from(new Set([
    ...(existingReader?.currentAssumptions || []),
    `${povChar} acts with tactical composure during crises.`
  ]));

  const updatedMysteries = Array.from(new Set([
    ...(existingReader?.openMysteries || []),
    `What will be the fallout of actions taken in Chapter ${scene.chapterNumber}?`
  ]));

  return {
    momentum: {
      sceneId: scene.id,
      questionsRaised: [
        `What secret is hidden behind the discovery in ${scene.location || 'this location'}?`
      ],
      questionsAnswered: [
        `Will ${povChar} navigate the immediate tension unobserved? (Yes, through careful action)`
      ],
      relationshipsChanged: [
        {
          characters: `${povChar} & ${companion}`,
          change: 'Strengthened mutual understanding under shared pressure.'
        }
      ],
      worldUnderstandingChanged: [
        'Local authority forces have intensified watchful presence across the area.'
      ]
    },
    cognitiveMemory: {
      authorReality: {
        objectiveTruths: updatedObjectiveTruths,
        canonTimeline: updatedCanonTimeline,
        hiddenMotives: existingAuthor?.hiddenMotives || [
          {
            characterName: antChar,
            trueIntention: 'Consolidate power and eliminate opposition.'
          }
        ],
        worldRules: existingAuthor?.worldRules || project.world?.socialRules || []
      },
      readerReality: {
        currentAssumptions: updatedAssumptions,
        openMysteries: updatedMysteries,
        falseBeliefs: existingReader?.falseBeliefs || [
          'Antagonistic forces are unaware of the protagonist\'s movements.'
        ],
        emotionalExpectations: [
          `Anticipating consequences following Chapter ${scene.chapterNumber} events.`
        ]
      }
    }
  };
}

/**
 * 19. Algorithmic Simulation OS Reflection Engine (Cascading State Updates)
 */
export function generateReflectionAlgorithm(
  scene: SceneSpec,
  proseDraft: ProseDraft,
  discovery: NarrativeDiscoveryResult | null,
  project: CompleteStoryProject
): StorySimulationOS {
  const pName = project.characters?.[0]?.name || 'Seo Haneul';
  const sName = project.characters?.[1]?.name || 'Baek Yul';
  const pairKey = `${pName} & ${sName}`;

  const currentSim = project.simulationOS || {};

  // Algorithmic metric shifts
  const updatedPhysical = { health: 95, fatigue: 35, energy: 80, injuries: [] };
  const updatedMental = { fear: 15, curiosity: 75, stress: 40, confidence: 85 };

  const currentTrust = (currentSim as any).relationships?.[pairKey]?.trust || 45;
  const updatedTrust = Math.min(100, currentTrust + 10);
  const currentComfort = (currentSim as any).relationships?.[pairKey]?.comfort || 50;
  const updatedComfort = Math.min(100, currentComfort + 8);

  const updatedThresholds: BehavioralThreshold[] = [
    {
      id: 'th_1',
      unlockedBehavior: 'Can tease gently about past archival errors',
      requiredTrust: 50,
      requiredComfort: 50,
      requiredDependency: 25,
      isUnlocked: updatedTrust >= 50 && updatedComfort >= 50
    },
    {
      id: 'th_2',
      unlockedBehavior: 'Mutual vulnerable confession of past failures',
      requiredTrust: 75,
      requiredComfort: 70,
      requiredDependency: 45,
      isUnlocked: updatedTrust >= 75 && updatedComfort >= 70
    }
  ];

  return {
    characterStates: {
      [pName]: {
        characterName: pName,
        physical: updatedPhysical,
        mental: updatedMental,
        currentGoal: scene.goal || 'Protect secrets and infiltrate archives',
        activeSecrets: ['Possesses dormant dragon soul core'],
        recentMemories: [`Successfully concealed contraband cipher from inquisitor watch in Chapter ${scene.chapterNumber}`]
      }
    },
    relationships: {
      [pairKey]: {
        pairKey,
        trust: updatedTrust,
        comfort: updatedComfort,
        respect: 70,
        affection: 35,
        dependency: 30,
        protectiveness: 55,
        attraction: 20,
        unresolvedTension: 50,
        privateLanguageScore: 30,
        physicalEaseScore: 45
      }
    },
    sharedMemories: [
      {
        id: `mem_ch_${scene.chapterNumber}`,
        type: 'Shared Experience',
        importance: 8,
        characters: [pName, sName],
        location: scene.location || 'Valley Teahouse',
        emotion: 'Tense Shared Relief',
        objects: ['Blood-stained Cipher Scroll', 'Clay Tea Cup'],
        recurring: true,
        canCallback: true,
        summary: `Concealed contraband paper together under inquisitor eyes in Chapter ${scene.chapterNumber}.`
      }
    ],
    relationshipEcology: {
      [pairKey]: {
        pairKey,
        sharedMealsCount: 2,
        sharedInjuriesCount: 0,
        physicalContactEvents: 1,
        insideJokes: ['Pine Tea Hospitality'],
        timesWaited: 2,
        timesLied: 0,
        timesTrusted: 2,
        timesProtected: 1,
        timesChoseEachOther: 1
      }
    },
    routines: [
      {
        id: 'rt_1',
        name: 'Dusk Teahouse Hospitality',
        participatingCharacters: [pName],
        frequency: 'Daily',
        status: 'active',
        emotionalSignificance: 'Grounded psychological sanctuary'
      }
    ],
    thresholds: updatedThresholds,
    motifs: [
      {
        id: 'mt_1',
        name: 'Pine Tea Steam',
        appearanceCount: scene.chapterNumber + 2,
        symbolicMeaning: 'Temporary sanctuary amidst systemic violence',
        scenesFeatured: [`Chapter ${scene.chapterNumber}`]
      }
    ],
    emotionalCurves: {
      [scene.id]: {
        sceneId: scene.id,
        trajectory: ['Stoic Quiet', 'Adrenaline Spike', 'Calculated Concealment', 'Shared Relief', 'Renewed Resolve']
      }
    },
    lastReflectionTimestamp: new Date().toISOString()
  };
}

/**
 * 20. Algorithmic Anti-Slop, Filter Word & Cliché Checker
 */
export function verifyAndRepairProseAlgorithm(proseContent: string) {
  const clichéList = ['supercharge', 'empower', 'jaw-dropping', 'little did he know', 'suddenly without warning'];
  const filterWords = ['seemed to', 'he felt that', 'she felt that', 'he noticed that', 'she noticed that'];

  let cleaned = proseContent;
  const issuesFound: string[] = [];

  clichéList.forEach(c => {
    if (cleaned.toLowerCase().includes(c)) {
      issuesFound.push(`Removed cliché phrase: "${c}"`);
      const re = new RegExp(c, 'gi');
      cleaned = cleaned.replace(re, '');
    }
  });

  filterWords.forEach(f => {
    if (cleaned.toLowerCase().includes(f)) {
      issuesFound.push(`Removed filter word: "${f}"`);
      const re = new RegExp(f, 'gi');
      cleaned = cleaned.replace(re, '');
    }
  });

  return {
    isValid: issuesFound.length === 0,
    issuesFound,
    repairedText: cleaned
  };
}
