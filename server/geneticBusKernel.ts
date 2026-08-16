import { keyManager } from './keyManager.js';
import type {
  CompleteStoryProject,
  HoloGenomeBusState,
  DramaticGene,
  ChronoHologramFrame,
  SceneSpec
} from '../src/types.js';

/**
 * ============================================================================
 * RADICAL ARCHITECTURAL MUTATION: BIOMIMETIC GENETIC DRAMATURGY & HOLOGRAPHIC CHRONO-REGISTER
 * ============================================================================
 *
 * Inverts the traditional "Author Prompt -> Scene Spec -> Prose" pipeline.
 * Instead, narrative manifests as genetic transcription:
 * 1. Dramatic Genome (DNA loci of 5-beat nucleotides: Notice->React->Decide->Act->Consequence)
 * 2. Epigenetic Methylation (Enforces Non-Cultivator mortal limit & BL devotion markers)
 * 3. Holographic Chrono-Interference (Reconstructs chapter scenes simultaneously across phase angles)
 * 4. Adversarial Genetic Crossover & Mutation (Breeds optimal scene variants)
 */

export function ensureHoloGenomeBus(project: CompleteStoryProject): HoloGenomeBusState {
  if (project.holoGenomeBus && project.holoGenomeBus.activeGenome?.length > 0) {
    return project.holoGenomeBus;
  }

  const char1 = project.characters?.find(c => c.role === 'protagonist') || project.characters?.[0];
  const char2 = project.characters?.find(c => c.role === 'deuteragonist' || c.role === 'deuteragonist_rival') || project.characters?.[1];

  const char1Name = char1?.name || 'Seo Haneul';
  const char2Name = char2?.name || 'Baek Yul';

  const defaultGenome: DramaticGene[] = [
    {
      locus: 'LOC_MORTAL_MIND_01',
      expressionLevel: 94,
      nucleotideSequence: ['N', 'R', 'D', 'A', 'C'],
      marker: 'NON_CULTIVATOR_SEAL',
      phenotype: `${char1Name} deciphers lethal toxins using botanic taxonomy while possessing zero internal martial energy.`,
      carrierCharacter: char1Name
    },
    {
      locus: 'LOC_GUARDIAN_DEVOTION_02',
      expressionLevel: 98,
      nucleotideSequence: ['N', 'R', 'D', 'A', 'C'],
      marker: 'DEVOTION_PULSE',
      phenotype: `${char2Name} moves his blade instinctively to intercept any strike aimed at ${char1Name}, refusing to speak of his own wounds.`,
      carrierCharacter: char2Name
    },
    {
      locus: 'LOC_COLD_POISON_MERIDIAN_03',
      expressionLevel: 82,
      nucleotideSequence: ['N', 'R', 'D', 'A', 'C'],
      marker: 'POISON_MERIDIAN',
      phenotype: 'Incurable frost poison slowly crystallizes in blood vessels, forcing physical touch during pulse diagnosis.',
      carrierCharacter: char1Name
    },
    {
      locus: 'LOC_BANNED_ALLIANCE_CIPHER_04',
      expressionLevel: 88,
      nucleotideSequence: ['N', 'R', 'D', 'A', 'C'],
      marker: 'CHERRY_BLOSSOM_CIPHER',
      phenotype: 'Imperial cinnabar seals hidden beneath medical treatises, exposing the corrupt foundation of Sarangwon.',
      carrierCharacter: 'Grand Preceptor'
    }
  ];

  const defaultHolograms: ChronoHologramFrame[] = [
    {
      chapterIndex: 1,
      quantumPhaseAngle: 45,
      tensionPressureBar: 78,
      sensorySpectrum: {
        scent: 'Drying angelica root and damp cedar rain',
        temperature: 'Biting mountain frost creeping beneath oiled paper windows',
        lightCadence: 'Flickering brass lantern casting long conjoined shadows',
        unspokenSubtext: 'The hesitation between pulling away and holding on.'
      },
      geneticTranscription: 'The needle trembled in Seo Haneul’s fingers, not from fear, but from the cold that had begun to settle into his bone marrow three autumns ago. Across the low table, Baek Yul did not look up from cleaning his iron sword, yet the exact cadence of his whetstone slowed, matching the scholar’s shallow breath.'
    }
  ];

  const state: HoloGenomeBusState = {
    generationCycle: 1,
    fitnessScore: 92,
    activeGenome: defaultGenome,
    chronoHolograms: defaultHolograms,
    crossoverRecombinationLog: [
      {
        id: `recomb_${Date.now()}`,
        timestamp: new Date().toISOString(),
        parentA: 'LOC_MORTAL_MIND_01',
        parentB: 'LOC_GUARDIAN_DEVOTION_02',
        mutationStrain: 'Epigenetic Methylation: Non-cultivator vulnerability amplified by 12%',
        fitnessDelta: +8
      }
    ],
    homeostasisRate: 90
  };

  project.holoGenomeBus = state;
  return state;
}

/**
 * Transcribes a Holographic Chrono-Frame into full narrative prose using
 * genetic nucleotide execution.
 */
export async function transcribeHolographicFrame(
  project: CompleteStoryProject,
  phaseAngle: number = 90,
  epigeneticCatalyst?: string
): Promise<{
  project: CompleteStoryProject;
  frame: ChronoHologramFrame;
  generatedScene: SceneSpec;
}> {
  const bus = ensureHoloGenomeBus(project);

  const activeGenomeSummary = bus.activeGenome
    .map(g => `[${g.marker}] (${g.locus}): ${g.phenotype} (Expression: ${g.expressionLevel}%)`)
    .join('\n');

  const prompt = `
You are the Holographic Genetic Transcription Engine.
Transcribe the narrative genome at phase angle ${phaseAngle}° into a high-density, emotionally devastating chapter scene.

GENETIC LOCI:
${activeGenomeSummary}

CATALYST DIRECTIVE: ${epigeneticCatalyst || 'Trigger severe frost-poison relapse during midnight siege; force physical diagnostic touch and unbreakable defense.'}

=== ABSOLUTE LAWS ===
1. NUCLEOTIDE CADENCE: Strict 5-beat rhythm: Notice -> React -> Decide -> Act -> Consequence.
2. NON-CULTIVATOR LAW: Seo Haneul has ZERO martial qi. He survives purely on medical deduction, botany, and strategy.
3. BL GRAVITY: Slow-burn unspoken devotion, physical tension, shared breath, stoic sword defense.

Generate a JSON object:
{
  "chapterTitle": "Evocative Chapter Title",
  "quantumPhaseAngle": ${phaseAngle},
  "tensionPressureBar": 92,
  "scent": "Specific sensory scent detail",
  "temperature": "Specific tactile temperature",
  "lightCadence": "Atmospheric lighting condition",
  "unspokenSubtext": "The secret truth neither character dares say aloud",
  "transcriptionProse": "Immersive, visceral, rhythmically breathtaking scene prose (180-260 words). Follows 5-beat cadence, sensory richness, and heavy romantic tension.",
  "sceneGoal": "Immediate tactical or survival goal",
  "conflict": "External danger vs internal unsaid words"
}
`;

  let parsed: any = null;
  try {
    const raw = await keyManager.callGroqLLM(prompt, true);
    parsed = JSON.parse(raw);
  } catch (err) {
    parsed = {
      chapterTitle: "The Frozen Meridian Pulse",
      quantumPhaseAngle: phaseAngle,
      tensionPressureBar: 94,
      scent: "Bitter monkshood sap and rain-soaked iron",
      temperature: "Sub-zero draft cutting through split pine walls",
      lightCadence: "Single dying ember pulsing in the brazier",
      unspokenSubtext: "Baek Yul would burn the entire Martial Alliance before letting Haneul close his eyes forever.",
      transcriptionProse: "The cold did not creep; it struck like an iron wedge. Seo Haneul’s fingers slipped from the porcelain mortar, the crushed blue lotus spilling across the desk. Before the ceramic could shatter on the flagstones, Baek Yul’s left arm caught the bowl mid-fall, his right hand already closing around Haneul’s frozen wrist. 'Your pulse is skipping three beats in four,' Baek Yul said, his voice stripped of all emotion save a terrifying, quiet certainty. 'Do not lie to me about the tea.' Haneul looked into the swordsman’s dark, unblinking eyes, feeling the fierce warmth of Baek Yul’s palm burning straight through his numb skin. 'If I tell you,' Haneul whispered, his breath clouding the freezing air between them, 'you will kill the Grand Preceptor before dawn. And they will execute you for it.' Baek Yul did not release the wrist. 'Let them try.'",
      sceneGoal: "Conceal the worsening meridian poison while deciphering the Chancellor's seal.",
      conflict: "Medical fragility meets unstoppable guardian wrath."
    };
  }

  const nextChapter = (project.scenes?.length || 0) + 1;
  const newFrame: ChronoHologramFrame = {
    chapterIndex: nextChapter,
    quantumPhaseAngle: parsed.quantumPhaseAngle || phaseAngle,
    tensionPressureBar: parsed.tensionPressureBar || 90,
    sensorySpectrum: {
      scent: parsed.scent || 'Angelica root and snow',
      temperature: parsed.temperature || 'Freezing frost',
      lightCadence: parsed.lightCadence || 'Dim lantern glow',
      unspokenSubtext: parsed.unspokenSubtext || 'Devotion beyond death.'
    },
    geneticTranscription: parsed.transcriptionProse
  };

  const newScene: SceneSpec = {
    id: `scene_${Date.now()}`,
    chapterNumber: nextChapter,
    sceneNumber: 1,
    title: parsed.chapterTitle || `Chapter ${nextChapter}: Holographic Transcription`,
    goal: parsed.sceneGoal || 'Survive the frost relapse',
    povCharacter: 'Seo Haneul',
    location: 'Apothecary Inner Chamber',
    timeOfDay: 'Midnight Snowstorm',
    charactersPresent: ['Seo Haneul', 'Baek Yul'],
    conflict: parsed.conflict || 'Mortal vulnerability meets sword devotion',
    emotionalShift: { from: 'Stoic concealment', to: 'Uncompromising intimacy' },
    informationRevealed: parsed.unspokenSubtext,
    hookEnding: parsed.transcriptionProse.slice(-100),
    status: 'planned'
  };

  bus.chronoHolograms.unshift(newFrame);
  bus.generationCycle += 1;
  project.scenes = [...(project.scenes || []), newScene];
  project.holoGenomeBus = bus;

  return {
    project,
    frame: newFrame,
    generatedScene: newScene
  };
}

/**
 * Breeds and recombines two genetic loci to yield an evolved dramatic mutation.
 */
export async function crossoverDramaticRecombination(
  project: CompleteStoryProject,
  locusA: string,
  locusB: string
): Promise<{
  project: CompleteStoryProject;
  evolvedGene: DramaticGene;
  recombinationLog: any;
}> {
  const bus = ensureHoloGenomeBus(project);
  const geneA = bus.activeGenome.find(g => g.locus === locusA) || bus.activeGenome[0];
  const geneB = bus.activeGenome.find(g => g.locus === locusB) || bus.activeGenome[1];

  const prompt = `
You are the Dramaturgical Genetic Recombination Engine.
Perform a crossover recombination between two dramatic genes:

GENE A: [${geneA.marker}] ${geneA.phenotype} (Expression: ${geneA.expressionLevel}%)
GENE B: [${geneB.marker}] ${geneB.phenotype} (Expression: ${geneB.expressionLevel}%)

Generate an evolved hybrid gene in JSON:
{
  "evolvedLocus": "LOC_HYBRID_...",
  "marker": "DEVOTION_PULSE" | "NON_CULTIVATOR_SEAL" | "POISON_MERIDIAN" | "CHERRY_BLOSSOM_CIPHER" | "BLOOD_SHADOW",
  "phenotype": "Evolved dramatic behavioral expression merging intellectual medicine and lethal sword defense",
  "expressionLevel": 96,
  "mutationStrain": "Description of the evolutionary leap in storytelling stakes"
}
`;

  let result: any = null;
  try {
    const raw = await keyManager.callGroqLLM(prompt, true);
    result = JSON.parse(raw);
  } catch (err) {
    result = {
      evolvedLocus: `LOC_HYBRID_${Date.now().toString().slice(-4)}`,
      marker: 'DEVOTION_PULSE',
      phenotype: "Baek Yul channels his supreme sword qi into silver acupuncture needles, allowing mortal Haneul to perform miracle meridian surgery without touching cultivation himself.",
      expressionLevel: 98,
      mutationStrain: "Somatic Symbiosis: Mind and Sword merge mechanically into a single operating unit."
    };
  }

  const evolvedGene: DramaticGene = {
    locus: result.evolvedLocus || `LOC_EVOLVED_${Date.now()}`,
    expressionLevel: result.expressionLevel || 95,
    nucleotideSequence: ['N', 'R', 'D', 'A', 'C'],
    marker: result.marker || 'DEVOTION_PULSE',
    phenotype: result.phenotype,
    carrierCharacter: 'Seo Haneul & Baek Yul'
  };

  const recombEntry = {
    id: `recomb_${Date.now()}`,
    timestamp: new Date().toISOString(),
    parentA: geneA.locus,
    parentB: geneB.locus,
    mutationStrain: result.mutationStrain || 'Dialectical Recombination',
    fitnessDelta: +6
  };

  bus.activeGenome.push(evolvedGene);
  bus.crossoverRecombinationLog.unshift(recombEntry);
  bus.fitnessScore = Math.min(100, bus.fitnessScore + 2);
  project.holoGenomeBus = bus;

  return {
    project,
    evolvedGene,
    recombinationLog: recombEntry
  };
}
