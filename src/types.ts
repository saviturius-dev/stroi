export type AgentPhaseId =
  | 'seed'
  | 'character'
  | 'conflict'
  | 'antagonist'
  | 'world'
  | 'plot'
  | 'structure'
  | 'pov'
  | 'texture'
  | 'theme'
  | 'scene_planning'
  | 'beat_trace'
  | 'prose_generation'
  | 'discovery'
  | 'opportunity'
  | 'reader_simulation'
  | 'revision';

// ============================================================================
// STEP 1-13 NARRATIVE WORLD MODEL & ARCHITECTURE TYPES
// ============================================================================

export interface EntityVisibility {
  visibleToWorld: boolean;
  visibleToCharacters: string[]; // Character IDs/names who know this fact
  visibleToReader: boolean; // Controls reader info flow (LLM never receives hidden info)
}

// ============================================================================
// SIMULATION ENGINE TYPES (15-STEP ARCHITECTURE)
// ============================================================================

export interface WeatherSimulationState {
  description: string;
  fogDensity: number; // 0-100
  fogDirection: 'North' | 'South' | 'East' | 'West' | 'Calm';
  visibilityMeters: number;
  humidityPercent: number; // 0-100
  temperatureCelsius: number;
  expectedChange: string;
}

export interface NpcSimulationState {
  npcId: string;
  name: string;
  objective: string;
  currentAction: string;
  progressPercent: number; // 0-100
  destination: string;
  expectedNextAction: string;
}

export interface WorldObjectSimulationState {
  objectId: string;
  name: string;
  conditionPercent: number; // 0-100
  evolutionState: string;
  lastEvolvedTick: number;
}

export interface WorldClockState {
  worldTick: number;
  povTick: number;
  narrationTick: number;
  timeOfDay: string;
  elapsedMinutes: number;
}

export interface CharacterBelief {
  id: string;
  characterId: string;
  subject: string;
  perceivedFact: string; // What character believes is true
  realityFact: string;   // Objective truth in world
  confidence: number;   // 0-100
  isAccurate: boolean;
  evidenceAccumulated: string[];
  lastUpdatedTick: number;
}

export interface ExperienceChain {
  stimulus: string;           // What entered the senses
  attention: string;          // What was actually noticed
  interpretation: string;     // What they think it means (via belief)
  prediction: string;         // What they expect next
  emotion: string;            // Generated from gap between prediction & interpretation
  memoryActivation?: string;  // Activated ONLY if strongly associated (>75% score)
}

export interface InternalMonologueState {
  shouldGenerate: boolean;
  triggerReason: 'prediction_failed' | 'beliefs_conflicted' | 'memory_activated' | 'constraint_blocked' | 'difficult_decision' | 'none';
  thoughtContent?: string;
}

export interface EvaluatedAction {
  actionName: string;
  description: string;
  expectedOutcome: string;
  perceivedRisk: number; // 1-10
  alignmentWithObjective: number; // 1-10
  score: number;
}

export interface DecisionEvaluation {
  objective: string;
  possibleActions: EvaluatedAction[];
  selectedAction: EvaluatedAction;
  rejectedActions: EvaluatedAction[];
  rationale: string;
}

export interface SimulationSceneBeat {
  beatNumber: number;
  observe: string;
  interpret: string;
  chooseFocus: string;
  act: string;
  worldResponds: string;
  beliefUpdates: string;
  experienceLayer?: {
    whatTheyNotice: string[];
    whatTheyIgnore: string[];
    whatTheyThink: string[];
    whatTheyMisunderstand: string[];
  };
  decisionLayer?: {
    naturalIncentive: string;
    internalDilemma: string;
    naturalDecision: string;
    refrainedAction: string;
    whyNaturalNotPlot: string;
  };
  predictionError?: 'expected' | 'mildly_unexpected' | 'strongly_unexpected';
  changesWorld: boolean;
  changesBelief: boolean;
  changesObjective: boolean;
  changesReaderKnowledge: boolean;
  isPruned?: boolean;
}

export interface ReaderQuestionItem {
  id: string;
  questionText: string;
  status: 'active' | 'strengthened' | 'answered' | 'replaced' | 'ignored';
  importance: number; // 1-10
  createdInTick: number;
  relatedEntityId?: string;
}

export interface NarrativeSelectorScoring {
  significance: number;      // 1-10
  predictionError: number;   // 1-10
  objectiveRelevance: number;// 1-10
  constraintPressure: number; // 1-10
  readerNovelty: number;     // 1-10
  questionImpact: number;    // 1-10
  totalScore: number;
}

export interface ThreeTestsResult {
  characterTestPassed: boolean; // Would this character genuinely notice this?
  readerTestPassed: boolean;    // Does reader have enough information to understand?
  worldTestPassed: boolean;     // Would this still happen if nobody narrated it?
  overallPassed: boolean;
  rejectionReason?: string;
}

export interface CharacterActiveState {
  objective: string; // What is the character currently trying to accomplish?
  attention: string; // What is currently occupying immediate perception?
  expectation: string; // What does character believe is about to happen next?
  constraint: string; // Boundaries, hesitations, or structural limits constraining behavior
  unresolvedThought?: string | null; // One unfinished thought, question, or curiosity (or null)
  emotionalEcho?: string | null; // One currently activated memory/association (or null)
  echo?: string | null; // Backwards-compatible alias for emotionalEcho
}

export interface WorldCharacter {
  id: string;
  name: string;
  role: string;
  locationId: string;
  inventory: string[];
  goals: string[];
  secrets: string[];
  activeState: CharacterActiveState;
  visibility: EntityVisibility;
}

export interface WorldLocation {
  id: string;
  name: string;
  description: string;
  connectedLocationIds: string[];
  currentTensions: string[];
  visibility: EntityVisibility;
}

export interface WorldOrganization {
  id: string;
  name: string;
  ideology: string;
  leaderId: string;
  memberIds: string[];
  goals: string[];
  assets: string[];
  visibility: EntityVisibility;
}

export interface WorldObject {
  id: string;
  name: string;
  ownerId?: string;
  locationId?: string;
  significance: string;
  properties: Record<string, any>;
  visibility: EntityVisibility;
}

export interface WorldRelationship {
  id: string;
  characterAId: string;
  characterBId: string;
  trust: number; // 0 - 100
  tension: number; // 0 - 100
  dynamics: string;
  sharedMemories: string[];
  visibility: EntityVisibility;
}

export type EventLifecycleStatus =
  | 'created'
  | 'observed'
  | 'active'
  | 'escalated'
  | 'resolved'
  | 'archived';

export interface NarrativeEvent {
  id: string;
  title: string;
  participants: string[]; // Character IDs/names
  locationId: string;
  time: string;
  cause: string; // Causing event or root cause
  consequence: string;
  importanceScore: number; // 1-10
  currentStatus: EventLifecycleStatus;
  visibility: EntityVisibility;
  relatedEventIds: string[];
  chapterNumber?: number;
  sceneId?: string;
}

export interface WorldGoal {
  id: string;
  ownerCharacterId: string;
  description: string;
  priority: number; // 1-10
  status: 'active' | 'achieved' | 'abandoned' | 'blocked';
  visibility: EntityVisibility;
}

export interface WorldSecret {
  id: string;
  description: string;
  holdersCharacterIds: string[];
  targetCharacterIds: string[];
  riskLevel: number; // 1-10
  visibility: EntityVisibility;
}

export interface WorldInventory {
  id: string;
  ownerId: string;
  itemIds: string[];
}

export interface WorldGlobalState {
  weather: string;
  time: string;
  activeTensions: string[];
  globalRules: string[];
  activeFactions: string[];
  economyStatus: string;
  magicOrTechLevel: string;
}

export interface WorldTimelineEntry {
  id: string;
  timeStamp: string;
  eventId: string;
  summary: string;
  impactOnWorld: string;
}

export interface PromiseItem {
  id: string;
  category: 'mystery' | 'secret' | 'question' | 'threat' | 'romance' | 'foreshadowing' | 'goal';
  question: string;
  importance: number; // 1-10
  introducedAtEventId: string;
  introducedAtChapter: number;
  expectedPayoff: string;
  status: 'open' | 'escalated' | 'fulfilled' | 'broken' | 'archived';
  visibility: EntityVisibility;
}

export interface NarrativeBeatCandidate {
  id: string;
  title: string;
  eventId: string;
  povCharacterId: string;
  description: string;
  scores: {
    objectiveAlignment: number; // 0-10
    attentionRelevance: number; // 0-10
    importance: number; // 0-10
    visibilityCompliance: number; // 0-10
    promiseProgress: number; // 0-10
    readerNovelty: number; // 0-10
    expectationMatch: number; // 0-10
    totalScore: number;
  };
  reasoning: string;
}

export interface NarrativeSelectorResult {
  selectedBeat: NarrativeBeatCandidate;
  candidatesRanked: NarrativeBeatCandidate[];
}

export interface StructuredFactSet {
  currentEvent: NarrativeEvent;
  causingEvents: NarrativeEvent[];
  relevantCharacters: WorldCharacter[];
  relevantRelationships: WorldRelationship[];
  relevantPromises: PromiseItem[];
  relevantWorldState: Partial<WorldGlobalState>;
  relevantGoals: WorldGoal[];
  relevantLocations: WorldLocation[];
  povActiveState: CharacterActiveState;
  visibleDialogueContext: string[];
}

export interface OutputVerificationResult {
  isValid: boolean;
  checks: {
    characterConsistency: boolean;
    timelineCoherence: boolean;
    relationshipAlignment: boolean;
    locationRealism: boolean;
    visibilityCompliance: boolean;
    promiseTrackingAccuracy: boolean;
    goalsProgressValid: boolean;
    eventStatusAccurate: boolean;
  };
  repairNotes: string[];
  repairedFactSet?: StructuredFactSet;
}

export interface ExpressionLayerInput {
  currentBeat: NarrativeBeatCandidate;
  characterActiveState: CharacterActiveState;
  relevantWorldFacts: string[];
  relevantActivePromises: string[];
  relevantVisibleInformation: string[];
  relevantDialogueContext: string[];
}

export interface RealityLayerState {
  objectiveTruths: string[];
  worldModel: NarrativeWorldModel;
}

export interface NarrativeLayerState {
  activeEvents: NarrativeEvent[];
  activePromises: PromiseItem[];
  selectorResult?: NarrativeSelectorResult;
}

export interface CharacterLayerState {
  povCharacterId: string;
  activeState: CharacterActiveState;
}

export interface FourLayerArchitectureState {
  reality: RealityLayerState;
  narrative: NarrativeLayerState;
  character: CharacterLayerState;
  expressionInput?: ExpressionLayerInput;
}

export interface NarrativeWorldModel {
  characters: Record<string, WorldCharacter>;
  locations: Record<string, WorldLocation>;
  organizations: Record<string, WorldOrganization>;
  objects: Record<string, WorldObject>;
  relationships: Record<string, WorldRelationship>;
  events: Record<string, NarrativeEvent>;
  goals: Record<string, WorldGoal>;
  secrets: Record<string, WorldSecret>;
  inventories: Record<string, WorldInventory>;
  promises: Record<string, PromiseItem>;
  worldState: WorldGlobalState;
  timeline: WorldTimelineEntry[];
  activeEventIds: string[];
  activePromiseIds: string[];
  // STEP 1-13 Simulation Engine State:
  clock?: WorldClockState;
  weatherSimulation?: WeatherSimulationState;
  npcSimulations?: Record<string, NpcSimulationState>;
  objectSimulations?: Record<string, WorldObjectSimulationState>;
  beliefs?: Record<string, CharacterBelief>;
  readerQuestions?: Record<string, ReaderQuestionItem>;
}

export interface AgentMetadata {
  id: AgentPhaseId;
  name: string;
  role: string;
  department: string;
  icon: string;
  description: string;
  phaseNumber: number;
}

export interface StorySeed {
  title: string;
  genre: string;
  sourceInspiration?: string;
  targetAudience: string;
  readerExpectations: string;
  storyPremise: string;
  centralQuestion: string;
  emotionalPromise: string;
  coreConflict: string;
  themeKeywords: string[];
}

export interface CharacterProfile {
  id: string;
  name: string;
  role: 'protagonist' | 'antagonist' | 'deuteragonist' | 'deuteragonist_rival' | 'supporting';
  surfacePersonality: string;
  hiddenPersonality: string;
  want: string;
  need: string;
  lie: string;
  truth: string;
  fear: string;
  strength: string;
  weakness: string;
  contradiction: string;
  secret: string;
  relationshipMap: { targetName: string; relationship: string; dynamic: string }[];
  avatarPrompt?: string;
  imageUrl?: string;
}

export interface ConflictMatrix {
  internalConflict: string;
  externalConflict: string;
  socialConflict: string;
  philosophicalConflict: string;
  antagonisticForces: string[];
  escalationBeats: string[];
}

export interface AntagonistProfile {
  name: string;
  goal: string;
  whyRight: string; // Why they believe they are right in their own eyes
  worldview: string;
  method: string;
  whyUnignorable: string; // Why protagonist cannot ignore them
  mirrorRelationship: string; // How they represent the protagonist's opposite
}

export interface WorldSystem {
  name: string;
  geography: string;
  politicalStructure: string;
  economy: string;
  religionOrBeliefs: string;
  powerSystem: string;
  socialRules: string[];
  taboos: string[];
  dailyLife: string;
  hiddenTruths: string;
  storyLocations: { name: string; description: string; significance: string }[];
  impactLayer: {
    characterSuffering: string;
    characterBenefit: string;
    conflictTrigger: string;
  };
}

export interface PlotBeat {
  id: string;
  phaseName: string;
  title: string;
  summary: string;
  causalityReason: string; // Why this event happens because of the previous choice
  emotionalTone: string;
}

export interface StoryStructure {
  frameworkName: 'Three Act Structure' | 'Hero\'s Journey' | 'Kishōtenketsu' | 'Character Arc' | 'Mystery Structure';
  pacingNote: string;
  tensionCurveDescription: string;
  keyTurningPoints: string[];
}

export interface PovConfig {
  narratorType: 'Limited Third Person' | 'Omniscient Third Person' | 'First Person' | 'Second Person';
  distance: 'Intimate' | 'Close' | 'Moderate' | 'Distant';
  knowledgeLimit: string;
  internalAccess: string;
  voiceStyle: string;
  sentenceRhythm: string;
}

export interface NarrativeTexture {
  speechPatterns: { characterName: string; pattern: string; vocabularyLevel: string }[];
  sensoryRules: string[]; // e.g. "Focus on damp smell, dim light, echoes"
  metaphorStyle: string;
  sceneAtmosphereGuide: string;
}

export interface ThemeConfig {
  centralTheme: string;
  secondaryThemes: string[];
  recurringSymbols: { symbol: string; meaning: string }[];
  philosophicalQuestions: string[];
  moralTension: string;
}

export interface SceneSpec {
  id: string;
  chapterNumber: number;
  sceneNumber: number;
  title: string;
  goal: string;
  povCharacter: string;
  location: string;
  timeOfDay: string;
  charactersPresent: string[];
  conflict: string;
  emotionalShift: { from: string; to: string };
  informationRevealed: string;
  hookEnding: string;
  status: 'planned' | 'drafted' | 'reviewed' | 'revised';
}

export interface WorldSimulationLayer {
  weather: string;
  time: string;
  npcActions: string[];
  currentTensions: string[];
  characterLocations: Record<string, string>;
}

export interface CharacterExperienceLayer {
  whatTheyNotice: string[];
  whatTheyIgnore: string[];
  whatTheyThink: string[];
  whatTheyMisunderstand: string[];
}

export interface CharacterDecisionLayer {
  naturalIncentive: string;
  internalDilemma: string;
  naturalDecision: string;
  refrainedAction: string;
  whyNaturalNotPlot: string;
}

export interface BeatTraceUnit {
  beatNumber: number;
  title: string;
  cameraDistance?: 'Close' | 'Medium' | 'Far';
  // Standard beats & Thinking Beats: Notice -> React -> Decide -> Act -> Consequence
  notice: string;
  react: string;
  decide: string;
  act: string;
  consequence: string;
  // Backward compatibility fields
  stimulus?: string;
  physicalAction?: string;
  emotionalState?: string;
  hiddenTension?: string;
  characterChoice?: string;
  microShift?: string;
}

export interface CharacterActiveMentalState {
  objective: string; // What is the character currently trying to accomplish?
  attention: string; // What is currently occupying immediate perception?
  expectation: string; // What does character believe is about to happen next?
  constraint: string; // What hesitations, omissions, boundaries, or structural limits constrain behavior?
  unresolvedThought: string; // At most one unfinished thought, question, concern or curiosity
  emotionalEcho: string; // At most one lingering emotional association or memory
}

export interface BeatTraceMemory {
  characterPhysicalState: string; // e.g. "Hands damp, fatigue 40%"
  characterEmotionalState: string; // e.g. "Curiosity 60%, Distrust 35%"
  characterActiveBelief: string; // e.g. "This master is hiding something"
  relationshipDynamic: string; // e.g. "Trust -20, Curiosity +30"
  sceneTensionPercent: number; // 0-100%
  readerVisibility?: string; // Information the reader is currently allowed to know vs hidden info
  relevantActiveMemories?: string[]; // Memories currently activated by pipeline
  activeMentalState?: CharacterActiveMentalState;
}

export interface SceneBeatTrace {
  sceneId: string;
  chapterNumber: number;
  worldSimulation: WorldSimulationLayer;
  characterExperience: CharacterExperienceLayer;
  characterDecision: CharacterDecisionLayer;
  beats: BeatTraceUnit[];
  memoryState: BeatTraceMemory;
  restraintRules: string[]; // No-attention seeking rules specifically generated for this scene
  attentionFilterChecks: {
    fakeImportanceRemoved: boolean;
    overdramaticAtmosphereRemoved: boolean;
    forcedMysteryRemoved: boolean;
    breathingRoomEnforced: boolean;
  };
}

export interface ProseDraft {
  sceneId: string;
  chapterTitle: string;
  wordCount: number;
  content: string; // Prose markdown
  generatedAt: string;
}

export interface ReaderFeedbackPersona {
  personaName: 'Casual Reader' | 'Literature Reader' | 'Genre Fan' | 'Developmental Editor';
  avatarIcon: string;
  rating: number; // 1-10
  verdict: string;
  confusionPoints: string[];
  boringSections: string[];
  favoriteMoments: string[];
  characterCritique: string;
  predictedReaction: string;
}

export interface ReaderSimulationResult {
  sceneId: string;
  overallScore: number;
  personas: ReaderFeedbackPersona[];
  keyRecommendations: string[];
}

export interface RevisionResult {
  sceneId: string;
  originalDraft: string;
  revisedDraft: string;
  wordCountDelta: number;
  appliedFixes: string[];
  summaryOfChanges: string;
}

export interface AuthorRealityState {
  objectiveTruths: string[];
  canonTimeline: string[];
  hiddenMotives: { characterName: string; trueIntention: string }[];
  worldRules: string[];
}

export interface ReaderRealityState {
  currentAssumptions: string[];
  openMysteries: string[];
  falseBeliefs: string[];
  emotionalExpectations: string[];
}

export interface DualLayerCognitiveMemory {
  authorReality: AuthorRealityState;
  readerReality: ReaderRealityState;
}

export interface NarrativeMomentum {
  sceneId: string;
  questionsRaised: string[];
  questionsAnswered: string[];
  relationshipsChanged: { characters: string; change: string }[];
  worldUnderstandingChanged: string[];
}

export interface DiscoveredMotif {
  motifName: string;
  visualOrSensoryForm: string;
  potentialMeaning: string;
}

export interface NarrativeDiscoveryResult {
  sceneId: string;
  discoveredTruths: string[];
  unexpectedChemistry: { characters: string[]; description: string }[];
  emergingMotifs: DiscoveredMotif[];
  unscriptedSubtext: string[];
  contradictionsExploited: string[];
  droppedSubplotsRevived: string[];
}

export interface SuggestedStoryBibleUpdate {
  category: 'character' | 'world' | 'theme' | 'symbolism' | 'reader_reality';
  updateSummary: string;
  patchAction: string;
}

export interface OpportunityAnalysis {
  sceneId: string;
  keyObservations: string[];
  shouldMatterLater: string[];
  recommendedCallbacks: { targetSceneOrBeat: string; callbackIdea: string }[];
  thematicDeepening: string;
  suggestedStoryBibleUpdates: SuggestedStoryBibleUpdate[];
}

export interface StoryBibleEvolutionEntry {
  id: string;
  timestamp: string;
  triggerSceneTitle: string;
  category: string;
  summary: string;
}

export interface CharacterDynamicState {
  characterName: string;
  physical: {
    health: number; // 0-100
    fatigue: number; // 0-100
    energy: number; // 0-100
    injuries: string[];
  };
  mental: {
    fear: number; // 0-100
    curiosity: number; // 0-100
    stress: number; // 0-100
    confidence: number; // 0-100
  };
  currentGoal: string;
  activeSecrets: string[];
  recentMemories: string[];
}

export interface DetailedRelationshipComponent {
  pairKey: string; // e.g. "Haneul & Baek Yul"
  trust: number; // 0-100
  comfort: number; // 0-100
  respect: number; // 0-100
  affection: number; // 0-100
  dependency: number; // 0-100
  protectiveness: number; // 0-100
  attraction: number; // 0-100
  unresolvedTension: number; // 0-100
  privateLanguageScore: number; // 0-100
  physicalEaseScore: number; // 0-100
}

export interface DiscreteRelationshipMemory {
  id: string;
  type: 'Conversation' | 'Conflict' | 'Rescue' | 'Shared Experience' | 'Shared Meal' | 'Secret Shared' | 'Broken Promise';
  importance: number; // 1-10
  characters: string[];
  location: string;
  emotion: string;
  objects: string[];
  recurring: boolean;
  canCallback: boolean;
  summary: string;
}

export interface RelationshipEcology {
  pairKey: string;
  sharedMealsCount: number;
  sharedInjuriesCount: number;
  physicalContactEvents: number;
  insideJokes: string[];
  timesWaited: number;
  timesLied: number;
  timesTrusted: number;
  timesProtected: number;
  timesChoseEachOther: number;
}

export interface RoutineItem {
  id: string;
  name: string; // e.g., "Morning tea preparation", "Pulse check before training"
  participatingCharacters: string[];
  frequency: string;
  status: 'active' | 'changed' | 'broken' | 'interrupted';
  lastInterruptedScene?: string;
  emotionalSignificance: string;
}

export interface BehavioralThreshold {
  id: string;
  unlockedBehavior: string; // e.g., "Can tease each other gently", "Sleeping in same room"
  requiredTrust: number;
  requiredComfort: number;
  requiredDependency: number;
  isUnlocked: boolean;
}

export interface MotifItem {
  id: string;
  name: string; // e.g. "Tea", "Heartbeat", "Silver Bell"
  appearanceCount: number;
  symbolicMeaning: string;
  scenesFeatured: string[];
}

export interface SceneEmotionalCurve {
  sceneId: string;
  trajectory: string[]; // e.g. ['Hope', 'Curiosity', 'Comfort', 'Anxiety', 'Relief']
}

export interface StorySimulationOS {
  characterStates: Record<string, CharacterDynamicState>; // characterName -> state
  relationships: Record<string, DetailedRelationshipComponent>; // pairKey -> relationship
  sharedMemories: DiscreteRelationshipMemory[];
  relationshipEcology: Record<string, RelationshipEcology>;
  routines: RoutineItem[];
  thresholds: BehavioralThreshold[];
  motifs: MotifItem[];
  emotionalCurves: Record<string, SceneEmotionalCurve>; // sceneId -> curve
  lastReflectionTimestamp?: string;
}

// ============================================================================
// THE OVERSEER COMMITTEE TYPES (AUTONOMOUS DIAGNOSTIC & REPAIR ENGINE)
// ============================================================================

export type OverseerAgentRole = 'Observer' | 'Diagnostician' | 'Architect' | 'Executive';

export type DiscrepancyCategory =
  | 'PROSE_LEAKAGE'          // Meta-prompt or prompt-injection text inside prose
  | 'QI_RULE_VIOLATION'       // Seo Haneul exercising/cultivating qi when he has no qi
  | 'GENRE_ANOMALY'          // Modern tech (gunpowder, rifles, blackouts) in Murim
  | 'DATA_CORRUPTION'        // [object Object] or broken JSON in Story Bible or exports
  | 'LOOP_DETECTED'          // Repetitive prose/scene loops
  | 'CHARACTER_INCONSISTENCY' // Empty bibles or mismatched names
  | 'WORLD_CONTRADICTION'    // Conflicting power system or locations
  | 'SIMULATION_DESYNC';     // Simulation OS out of sync with world model

export type DiscrepancySeverity = 'CRITICAL' | 'WARNING' | 'OPTIMIZATION';

export interface CommitteeAgentLog {
  agentRole: OverseerAgentRole;
  agentName: string;
  status: 'scanning' | 'analyzing' | 'formulating' | 'executing' | 'idle';
  outputMessage: string;
  timestamp: string;
}

export interface OverseerDiscrepancy {
  id: string;
  timestamp: string;
  module: string; // e.g. "Prose Drafts", "Character Bibles", "World System", "Export Engine"
  category: DiscrepancyCategory;
  severity: DiscrepancySeverity;
  title: string;
  description: string;
  observation: string;        // Observer Committee report
  diagnosis: string;          // Diagnostician Committee root cause analysis
  suggestedPatch: string;     // Architect Committee patch code / state proposal
  implementationStatus: 'PENDING' | 'AUTO_REPAIRED' | 'MANUALLY_PATCHED' | 'DISMISSED';
  patchDetails?: string;
  autoRepairedAt?: string;
}

export interface OverseerAuditLog {
  id: string;
  timestamp: string;
  cycleNumber: number;
  committeeLogs: CommitteeAgentLog[];
  discrepanciesFound: number;
  autoRepairsExecuted: number;
  healthScore: number; // 0 - 100%
}

export interface OverseerCommitteeState {
  isAutoFixEnabled: boolean;
  isLoopActive: boolean;
  intervalSeconds: number;
  totalCyclesConducted: number;
  totalDiscrepanciesDetected: number;
  totalAutoRepairsExecuted: number;
  healthScore: number; // 0 - 100%
  lastScanTimestamp?: string;
  activeDiscrepancies: OverseerDiscrepancy[];
  auditHistory: OverseerAuditLog[];
}

export interface CompleteStoryProject {
  id: string;
  createdAt: string;
  updatedAt: string;
  seed: StorySeed;
  characters: CharacterProfile[];
  conflict: ConflictMatrix | null;
  antagonist: AntagonistProfile | null;
  world: WorldSystem | null;
  beats: PlotBeat[];
  structure: StoryStructure | null;
  pov: PovConfig | null;
  texture: NarrativeTexture | null;
  theme: ThemeConfig | null;
  scenes: SceneSpec[];
  beatTraces: Record<string, SceneBeatTrace>; // sceneId -> SceneBeatTrace
  proseDrafts: Record<string, ProseDraft>; // sceneId -> ProseDraft
  narrativeDiscoveries?: Record<string, NarrativeDiscoveryResult>; // sceneId -> discovery
  opportunityAnalyses?: Record<string, OpportunityAnalysis>; // sceneId -> opportunity
  narrativeMomentumLog?: Record<string, NarrativeMomentum>; // sceneId -> momentum
  readerSimulations: Record<string, ReaderSimulationResult>; // sceneId -> ReaderSimulationResult
  revisions: Record<string, RevisionResult>; // sceneId -> RevisionResult
  cognitiveMemory?: DualLayerCognitiveMemory;
  simulationOS?: StorySimulationOS;
  worldModel?: NarrativeWorldModel; // STEP 1: World Model source of truth
  fourLayerState?: FourLayerArchitectureState; // STEP 13: 4-Layer Architecture State
  evolutionLog?: StoryBibleEvolutionEntry[];
  overseerState?: OverseerCommitteeState; // THE OVERSEER COMMITTEE STATE
  readerCommunityState?: ReaderCommunityState; // THE READER COMMUNITY COMMITTEE STATE
  storyOrganism?: StoryOrganismState; // RADICAL MUTATION: LIVING STORY ORGANISM & WAVEFUNCTION STATE
  hyperGraphLoom?: HyperGraphLoomState; // RADICAL MUTATION: AUTONOMIC CELLULAR STORY LOOM & HYPER-GRAPH
  holoGenomeBus?: HoloGenomeBusState; // RADICAL MUTATION: BIOMIMETIC GENETIC DRAMATURGICAL BUS & HOLOGRAPHIC CHRONO-REGISTER
  completedPhases: AgentPhaseId[];
  activePhase: AgentPhaseId;
}

// ============================================================================
// RADICAL MUTATION: BIOMIMETIC GENETIC DRAMATURGICAL BUS & HOLOGRAPHIC CHRONO-REGISTER
// ============================================================================

export type NucleotideCode = 'N' | 'R' | 'D' | 'A' | 'C'; // Notice, React, Decide, Act, Consequence (Strict 5-Beat)
export type EpigeneticMarker = 'NON_CULTIVATOR_SEAL' | 'DEVOTION_PULSE' | 'POISON_MERIDIAN' | 'CHERRY_BLOSSOM_CIPHER' | 'BLOOD_SHADOW';

export interface DramaticGene {
  locus: string;
  expressionLevel: number; // 0-100%
  nucleotideSequence: NucleotideCode[];
  marker: EpigeneticMarker;
  phenotype: string; // Real-world manifest dramatic behavior
  carrierCharacter: string;
}

export interface ChronoHologramFrame {
  chapterIndex: number;
  quantumPhaseAngle: number; // 0-360
  tensionPressureBar: number; // 0-100
  sensorySpectrum: {
    scent: string;
    temperature: string;
    lightCadence: string;
    unspokenSubtext: string;
  };
  geneticTranscription: string; // The generated prose output
}

export interface HoloGenomeBusState {
  generationCycle: number;
  fitnessScore: number;
  activeGenome: DramaticGene[];
  chronoHolograms: ChronoHologramFrame[];
  crossoverRecombinationLog: Array<{
    id: string;
    timestamp: string;
    parentA: string;
    parentB: string;
    mutationStrain: string;
    fitnessDelta: number;
  }>;
  homeostasisRate: number;
}


// ============================================================================
// RADICAL MUTATION: AUTONOMIC CELLULAR STORY LOOM & RETRO-CAUSAL HYPER-GRAPH
// ============================================================================

export type HyperNodeType = 'TENSION_SINGULARITY' | 'SECRECY_NUCLEUS' | 'DEVOTION_ANCHOR' | 'CRISIS_CATALYST' | 'MORTAL_LIMIT' | 'PROSE_COLLAPSE';
export type HyperEdgeType = 'FORWARD_CAUSALITY' | 'RETRO_CAUSAL_PULL' | 'QUANTUM_ENTANGLEMENT' | 'DIALECTICAL_REPULSION' | 'SENSORY_ECHO';

export interface HyperGraphNode {
  id: string;
  type: HyperNodeType;
  label: string;
  mass: number; // 1-100 (Gravitational attraction in narrative field)
  charge: number; // -50 to +50 (Emotional polarity)
  spin: number; // 0-360 (Oscillating perspective vector)
  entropy: number; // 0-100 (Chaos / unrevealed potential)
  semanticPayload: string;
  associatedCharacters: string[];
  isCollapsed: boolean;
  collapsedProseSnippet?: string;
  x?: number; // Coordinates for topological field visualizer
  y?: number;
}

export interface HyperGraphEdge {
  id: string;
  source: string;
  target: string;
  type: HyperEdgeType;
  strength: number; // 0-100
  tensionVector: string;
}

export interface LoomCollisionEvent {
  id: string;
  timestamp: string;
  nodeA: string;
  nodeB: string;
  reactionEnergy: number;
  emergentProse: string;
  triadConsensus: 'ARCHITECT_ORDER' | 'ANARCHIST_RUPTURE' | 'ORACLE_SYNTHESIS';
}

export interface HyperGraphLoomState {
  nodes: Record<string, HyperGraphNode>;
  edges: HyperGraphEdge[];
  triad: {
    architectOrder: number;   // 0-100 (Structural discipline & causal rigor)
    anarchistRupture: number; // 0-100 (Unpredictable twists & primal stakes)
    oracleSynthesis: number;  // 0-100 (Poetic subtext & deep romance gravity)
  };
  retroCausalHorizon: number; // Current chapter target pull
  entropyFlux: number;        // Global thermodynamic oscillation
  collisionHistory: LoomCollisionEvent[];
  lastIgnitionTime?: string;
}

// ============================================================================
// RADICAL MUTATION: LIVING STORY ORGANISM & THERMODYNAMIC WAVEFUNCTION TYPES
// ============================================================================

export interface TeleologicalSingularity {
  id: string;
  climaxTitle: string;
  targetChapterHorizon: number; // e.g. Chapter 200
  inevitableConvergenceEvents: string[];
  reverseCausalityTriggers: string[];
  collapseStatus: 'LATENT' | 'ACTIVE_PULL' | 'CONVERGED';
  gravitationalPullScore: number; // 0-100%
}

export interface CharacterWavefunction {
  characterId: string;
  characterName: string;
  waveState: 'SUPERPOSITION' | 'POLARIZED' | 'COLLAPSED' | 'ENTANGLED';
  internalEntropy: number; // 0-100
  devotionVector: number; // 0-100
  dialecticalFriction: number; // 0-100
  latentPotentials: string[];
  collapsedPhysicalActs: string[];
}

export interface StoryOrganismMutationEntry {
  id: string;
  timestamp: string;
  mutationType: 'TELEOLOGICAL_PULL' | 'WAVEFUNCTION_COLLAPSE' | 'CHAOS_INJECTION' | 'DIALECTICAL_SYNTHESIS' | 'REVERSE_ENTROPY';
  description: string;
  impactScore: number;
  resultingShift: string;
}

export interface StoryOrganismState {
  metabolicRate: number; // 0-100
  entropyLevel: number; // 0-100 (story chaos / tension energy)
  wavefunctionState: 'COHERENT' | 'COLLAPSING' | 'SUPERPOSITION' | 'ENTANGLED';
  singularities: TeleologicalSingularity[];
  characterWavefunctions: Record<string, CharacterWavefunction>;
  activeGravitationalPull: number; // 0-100%
  mutationHistory: StoryOrganismMutationEntry[];
}

// ============================================================================
// THE READER COMMUNITY COMMITTEE TYPES (LEAF AGENTS + SUPERVISOR + REASONING + CORRECTION)
// ============================================================================

export type ReaderAgentRole =
  | 'PromptCompliance'      // 1st Leaf: Checks if story strictly complies with input prompt & seed
  | 'StructuralRhythm'      // 2nd Leaf: Enforces 5-beat rhythm, opening hooks, ending cliffhangers & cadence
  | 'BLRomanceArc'          // 3rd Leaf: Enforces emotional resonance, subtext, devotion & romantic dynamic
  | 'NarrativeDirection'    // 4th Leaf: Enforces forward momentum, causal chaining & stakes escalation
  | 'Supervisor'            // Supervisor: Aggregates leaf reports, forces rest if discrepancy found
  | 'ReasoningDiagnosis'    // Reasoning & Diagnosis: Digs root cause & proposes solutions
  | 'Correction';           // Correction Agent: Implements proposed solution in real time

export type ReaderDiscrepancyCategory =
  | 'PROMPT_DEVIATION'          // Story strayed from user prompt / seed constraints
  | 'STRUCTURAL_DISARRAY'       // Poor pacing, broken 5-beat rhythm, weak opening or ending
  | 'ROMANCE_ARC_MISALIGNMENT'  // Missing or diluted emotional/romantic dynamic & subtext
  | 'DIRECTIONLESS_PLOT'        // Aimless filler without goal vector or causal stakes
  | 'PACING_STALL'              // Narrative tempo stalled or repetitive exposition
  | 'VOICE_FLATTENING'          // Lack of sentence cadence variation or flat dialogue
  | 'REASONING_ANOMALY';

export interface ReaderAgentReport {
  agentRole: ReaderAgentRole;
  agentName: string;
  mandate?: string;
  passed: boolean;
  score: number; // 0 - 100
  observation: string;
  issues: string[];
  metrics?: Record<string, number | string>;
  roleDirectives?: string[];
  timestamp: string;
}

export interface ReaderDiscrepancy {
  id: string;
  timestamp: string;
  category: ReaderDiscrepancyCategory;
  severity: 'CRITICAL' | 'WARNING' | 'OPTIMIZATION';
  title: string;
  description: string;
  leafAgentSource: ReaderAgentRole;
  leafObservation: string;
  supervisorAction: string;     // e.g. "FORCED REST ACTIVATED - HALTING AUTO-GENERATION"
  rootCauseAnalysis: string;    // Reasoning & Diagnosis output
  proposedSolution: string;     // Reasoning & Diagnosis proposed fix
  correctionStatus: 'PENDING' | 'CORRECTED_REALTIME' | 'MANUAL' | 'RESOLVED';
  correctionLogs?: string;
  autoCorrectedAt?: string;
}

export interface ReaderAuditLog {
  id: string;
  timestamp: string;
  cycleNumber: number;
  leafReports: ReaderAgentReport[];
  isRestForced: boolean;
  discrepanciesCount: number;
  correctionsExecuted: number;
  readerSatisfactionScore: number; // 0 - 100%
}

export interface ReaderCommunityState {
  isAutoCorrectEnabled: boolean;
  isRestForced: boolean;         // Supervisor forces rest when discrepancies detected
  restReason?: string;
  totalCyclesConducted: number;
  totalDiscrepanciesDetected: number;
  totalCorrectionsExecuted: number;
  readerSatisfactionScore: number; // 0 - 100%
  lastScanTimestamp?: string;
  activeDiscrepancies: ReaderDiscrepancy[];
  auditHistory: ReaderAuditLog[];
}
