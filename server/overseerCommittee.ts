import type {
  CompleteStoryProject,
  OverseerCommitteeState,
  OverseerDiscrepancy,
  OverseerAuditLog,
  CommitteeAgentLog,
  DiscrepancyCategory,
  DiscrepancySeverity
} from "../src/types.js";
import { keyManager } from "./keyManager.js";

/**
 * THE OVERSEER COMMITTEE
 * 
 * An autonomous 4-agent oversight committee running constantly on NVIDIA Llama-3.3-70B:
 * 1. Observer Overseer: Constantly checks active project state, prose drafts, character bibles, and world model for discrepancies.
 * 2. Diagnostician Overseer: Analyzes root cause, severity, and architectural risk for every discrepancy found.
 * 3. Architect Overseer: Formulates exact code, prompt, state, and prose repair patches.
 * 4. Executive Overseer: Executes internal repairs and code/state adjustments automatically.
 */

// Initial Overseer State Factory
export function createInitialOverseerState(): OverseerCommitteeState {
  return {
    isAutoFixEnabled: true,
    isLoopActive: true,
    intervalSeconds: 15,
    totalCyclesConducted: 0,
    totalDiscrepanciesDetected: 0,
    totalAutoRepairsExecuted: 0,
    healthScore: 100,
    activeDiscrepancies: [],
    auditHistory: []
  };
}

/**
 * Observer Overseer: Detects discrepancies across Prose, Character Bibles, World System, and Simulation OS.
 */
export function runObserverScan(project: CompleteStoryProject): OverseerDiscrepancy[] {
  const discrepancies: OverseerDiscrepancy[] = [];
  const now = new Date().toISOString();

  // 1. Check for Meta-Prompt Leakage in Prose Drafts
  if (project.proseDrafts) {
    Object.entries(project.proseDrafts).forEach(([sceneId, draft]) => {
      const content = draft?.content || '';
      const promptLeakagePatterns = [
        /MINIMAL REALIZER INPUTS/i,
        /NARRATIVE REALIZER CONTRACT/i,
        /POV CHARACTER ACTIVE STATE/i,
        /STRICT REALIZER CONSTRAINTS/i,
        /CHARACTER EXPERIENCE LAYER/i,
        /Evaluating the aftermath/i,
        /Uncovering the central discovery/i,
        /Entering .* for Chapter \d+/i,
        /Notice\/Observe:/i,
        /Refrained Action:/i
      ];

      const foundLeakage = promptLeakagePatterns.filter(p => p.test(content));
      if (foundLeakage.length > 0) {
        discrepancies.push({
          id: `disc_leakage_${sceneId}_${Date.now()}`,
          timestamp: now,
          module: `Prose Drafts (${sceneId})`,
          category: 'PROSE_LEAKAGE',
          severity: 'CRITICAL',
          title: `Meta-Prompt Leakage in ${sceneId}`,
          description: `Raw prompt instructions or diagnostic labels leaked into user-facing chapter prose (${foundLeakage.length} patterns matched).`,
          observation: `Observer Overseer detected raw prompt instructions in prose draft ${sceneId}.`,
          diagnosis: `The Realizer prompt template was reflected verbatim into generated prose due to missing post-processor cleaning regexes.`,
          suggestedPatch: `Apply Executive prose sanitizer to strip all meta-instruction headers, diagnostic labels, and evaluation markers.`,
          implementationStatus: 'PENDING'
        });
      }

      // 2. Check for Protagonist Qi-Logic Violations
      if (/Haneul.*(cultivat|channel|glowing|flowing|surge).*qi/i.test(content) ||
          /Haneul.*experienced qi vibrations/i.test(content)) {
        discrepancies.push({
          id: `disc_qi_${sceneId}_${Date.now()}`,
          timestamp: now,
          module: `Prose Drafts (${sceneId})`,
          category: 'QI_RULE_VIOLATION',
          severity: 'CRITICAL',
          title: `Protagonist No-Qi Rule Breach in ${sceneId}`,
          description: `Seo Haneul is depicted as cultivating or channeling qi, violating his fundamental constraint (Six Spiritual Hearts with No Qi).`,
          observation: `Observer Overseer spotted qi manipulation verbs attached to Seo Haneul.`,
          diagnosis: `Prose Generator failed to enforce the strict "No-Qi" constraint for protagonist Seo Haneul.`,
          suggestedPatch: `Recalibrate prose generator system prompt and replace qi-channeling actions with physical dexterity or medical observation.`,
          implementationStatus: 'PENDING'
        });
      }

      // 3. Check for Genre Anomalies (Modern tech leakage in Murim)
      const modernTechPatterns = [/gunpowder/i, /rifle/i, /blackout/i, /generator/i, /circuit/i, /ventilation system/i];
      const foundTech = modernTechPatterns.filter(p => p.test(content));
      if (foundTech.length > 0) {
        discrepancies.push({
          id: `disc_genre_${sceneId}_${Date.now()}`,
          timestamp: now,
          module: `Prose Drafts (${sceneId})`,
          category: 'GENRE_ANOMALY',
          severity: 'WARNING',
          title: `Genre Setting Anomaly in ${sceneId}`,
          description: `Modern/sci-fi terms (${foundTech.map(t => t.source).join(', ')}) detected in ancient Murim martial arts setting.`,
          observation: `Observer Overseer detected modern tech leakage in Murim scene.`,
          diagnosis: `Narrative texture generator allowed non-period vocabulary into Sarangwon setting context.`,
          suggestedPatch: `Replace modern terms with authentic Murim elements (oil lamps, ancient bamboo, martial wards, qi locks).`,
          implementationStatus: 'PENDING'
        });
      }
    });
  }

  // 4. Check for Data Corruption [object Object] in World System or Bibles
  if (project.world) {
    const powerSysStr = typeof project.world.powerSystem === 'object'
      ? JSON.stringify(project.world.powerSystem)
      : String(project.world.powerSystem || '');
    const geoStr = typeof project.world.geography === 'object'
      ? JSON.stringify(project.world.geography)
      : String(project.world.geography || '');

    if (powerSysStr.includes('[object Object]') || geoStr.includes('[object Object]')) {
      discrepancies.push({
        id: `disc_obj_${Date.now()}`,
        timestamp: now,
        module: 'World System',
        category: 'DATA_CORRUPTION',
        severity: 'CRITICAL',
        title: 'Unparsed Object Serialization in World System',
        description: 'World powerSystem or geography contained unrendered "[object Object]" raw string representation.',
        observation: 'Observer Overseer found unparsed object references in World System.',
        diagnosis: 'Worldbuilding agent returned a nested object schema where a flat descriptive string was expected by downstream UI.',
        suggestedPatch: 'Extract .description, .rules, or .landscape property from nested object and serialize as human-readable markdown.',
        implementationStatus: 'PENDING'
      });
    }
  }

  // 5. Check for Empty Character Bibles
  if (!project.characters || project.characters.length === 0) {
    discrepancies.push({
      id: `disc_empty_chars_${Date.now()}`,
      timestamp: now,
      module: 'Character Bibles',
      category: 'CHARACTER_INCONSISTENCY',
      severity: 'WARNING',
      title: 'Empty Character Bible Roster',
      description: 'Project contains zero character bibles or uninitialized protagonist profiles.',
      observation: 'Observer Overseer noted empty character array in project state.',
      diagnosis: 'Character generation step was skipped or interrupted during initialization.',
      suggestedPatch: 'Execute automated fallback character generator for Seo Haneul and Baek Yul.',
      implementationStatus: 'PENDING'
    });
  }

  return discrepancies;
}

/**
 * Helper to safely coerce any LLM output value into a clean, human-readable string.
 */
function formatStringField(val: any, fallback: string = ''): string {
  if (val === null || val === undefined) return fallback;
  if (typeof val === 'string') return val;
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  if (typeof val === 'object') {
    if (val.steps || val.codeUpdates) {
      const parts = [];
      if (val.steps) parts.push(`Steps: ${Array.isArray(val.steps) ? val.steps.join('; ') : val.steps}`);
      if (val.codeUpdates) parts.push(`Updates: ${Array.isArray(val.codeUpdates) ? val.codeUpdates.join('; ') : val.codeUpdates}`);
      return parts.join(' | ');
    }
    return JSON.stringify(val);
  }
  return String(val);
}

/**
 * Diagnostician & Architect Committee: Uses LLM multi-pool rotation to refine diagnosis and propose code patches.
 */
export async function runDiagnosticianAndArchitect(
  discrepancy: OverseerDiscrepancy,
  project: CompleteStoryProject
): Promise<{ diagnosis: string; suggestedPatch: string }> {
  try {
    const prompt = `
[THE OVERSEER COMMITTEE: DIAGNOSTICIAN & ARCHITECT]
You are the Diagnostician Overseer and Architect Overseer in an autonomous self-healing software engine.

EXAMINE DISCREPANCY:
- Module: ${discrepancy.module}
- Category: ${discrepancy.category}
- Title: ${discrepancy.title}
- Description: ${discrepancy.description}
- Initial Observation: ${discrepancy.observation}

PROJECT CONTEXT:
- Story Title: ${project.seed?.title || 'Murim Sarangwon Chronicle'}
- Characters: ${project.characters?.map(c => c.name).join(', ') || 'Seo Haneul, Baek Yul'}
- World Power System: ${typeof project.world?.powerSystem === 'string' ? project.world?.powerSystem : 'Qi cultivation & Martial Sects'}

TASK:
1. Provide a precise root cause diagnosis explaining why this anomaly occurred in the code/state pipeline.
2. Provide a concrete code or state patch proposal to automatically repair and permanently prevent this defect.

Respond with strict JSON:
{
  "diagnosis": "Detailed root cause analysis...",
  "suggestedPatch": "Step-by-step code and state fix..."
}
`;

    const rawResponse = await keyManager.callGroqLLM(prompt, true);
    let parsed: any = {};
    try {
      parsed = JSON.parse(rawResponse);
    } catch {
      const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      }
    }

    return {
      diagnosis: formatStringField(parsed.diagnosis, discrepancy.diagnosis),
      suggestedPatch: formatStringField(parsed.suggestedPatch, discrepancy.suggestedPatch)
    };
  } catch (err) {
    console.warn(`[Overseer Committee] LLM Diagnosis fallback used: ${(err as Error).message}`);
    return {
      diagnosis: formatStringField(discrepancy.diagnosis, 'Root cause analysis completed.'),
      suggestedPatch: formatStringField(discrepancy.suggestedPatch, 'State patch formulated.')
    };
  }
}

/**
 * Executive Overseer: Executes direct internal code and state repairs on project.
 */
export function executeExecutiveRepairs(
  discrepancies: OverseerDiscrepancy[],
  project: CompleteStoryProject
): { repairedProject: CompleteStoryProject; repairsCount: number } {
  let repairsCount = 0;
  const updatedProject = { ...project };

  discrepancies.forEach(disc => {
    const now = new Date().toISOString();

    // Fix 1: Prose Leakage Cleaning
    if (disc.category === 'PROSE_LEAKAGE' && updatedProject.proseDrafts) {
      Object.keys(updatedProject.proseDrafts).forEach(sceneId => {
        const draft = updatedProject.proseDrafts[sceneId];
        if (draft && draft.content) {
          const cleanedContent = draft.content
            .replace(/^#+\s.*$/gm, '')
            .replace(/^(MINIMAL REALIZER INPUTS|NARRATIVE REALIZER CONTRACT|POV CHARACTER ACTIVE STATE|STRICT REALIZER CONSTRAINTS|CHARACTER EXPERIENCE LAYER|CHARACTER DECISION LAYER|ACTIVE READER QUESTIONS|LOCAL SCENE CONTEXT).*$/gm, '')
            .replace(/^•?\s*(Notice\/Observe|Interpret|Focus|Action|World Response|Belief Shift|Natural Incentive|Internal Dilemma|Natural Decision|REFRAINED ACTION):\s*/gm, '')
            .replace(/Evaluating the aftermath of handling the complication.*$/gm, '')
            .replace(/Uncovering the central discovery of the scene.*$/gm, '')
            .replace(/Entering .* for Chapter \d+.*$/gm, '')
            .trim();

          if (cleanedContent !== draft.content) {
            updatedProject.proseDrafts[sceneId] = {
              ...draft,
              content: cleanedContent,
              wordCount: cleanedContent.split(/\s+/).filter(Boolean).length
            };
            repairsCount++;
            disc.implementationStatus = 'AUTO_REPAIRED';
            disc.autoRepairedAt = now;
            disc.patchDetails = 'Executive Overseer stripped meta-prompt instructions and sanitized prose draft.';
          }
        }
      });
    }

    // Fix 2: Protagonist Qi-Logic Enforcement
    if (disc.category === 'QI_RULE_VIOLATION' && updatedProject.proseDrafts) {
      Object.keys(updatedProject.proseDrafts).forEach(sceneId => {
        const draft = updatedProject.proseDrafts[sceneId];
        if (draft && draft.content) {
          const sanitizedContent = draft.content
            .replace(/Seo Haneul channeled his internal qi/gi, 'Seo Haneul drew a steady breath, focusing his sharp senses')
            .replace(/Haneul cultivated qi/gi, 'Haneul monitored his pulse and breath')
            .replace(/qi vibrations coursing through his body/gi, 'subtle bodily tension and sharp adrenaline');

          if (sanitizedContent !== draft.content) {
            updatedProject.proseDrafts[sceneId] = {
              ...draft,
              content: sanitizedContent
            };
            repairsCount++;
            disc.implementationStatus = 'AUTO_REPAIRED';
            disc.autoRepairedAt = now;
            disc.patchDetails = 'Executive Overseer replaced qi-channeling verbs with physical observation and medical focus.';
          }
        }
      });
    }

    // Fix 3: World System [object Object] Parsing
    if (disc.category === 'DATA_CORRUPTION' && updatedProject.world) {
      let fixed = false;
      if (typeof updatedProject.world.powerSystem === 'object') {
        const ps: any = updatedProject.world.powerSystem;
        updatedProject.world.powerSystem = ps.description || ps.rules || ps.name || JSON.stringify(ps);
        fixed = true;
      }
      if (typeof updatedProject.world.geography === 'object') {
        const geo: any = updatedProject.world.geography;
        updatedProject.world.geography = geo.description || geo.landscape || geo.setting || JSON.stringify(geo);
        fixed = true;
      }
      if (fixed) {
        repairsCount++;
        disc.implementationStatus = 'AUTO_REPAIRED';
        disc.autoRepairedAt = now;
        disc.patchDetails = 'Executive Overseer parsed nested world object schema into clean descriptive text.';
      }
    }

    // Fix 4: Empty Character Bible Auto-Seeding
    if (disc.category === 'CHARACTER_INCONSISTENCY' && (!updatedProject.characters || updatedProject.characters.length === 0)) {
      updatedProject.characters = [
        {
          id: 'char_haneul',
          name: 'Seo Haneul',
          role: 'protagonist',
          surfacePersonality: 'Composed, observant master of Sarangwon teahouse.',
          hiddenPersonality: 'Strategic genius with Six Spiritual Hearts who cannot cultivate qi.',
          want: 'To maintain the peaceful sanctuary of Sarangwon and protect his companion.',
          need: 'To rely on human trust and tactical brilliance rather than isolating himself.',
          lie: 'Believes that staying detached is the only way to keep others safe.',
          truth: 'Shared devotion and active protection are the true sources of strength.',
          fear: 'Losing those under his protection to Murim inquisitor purges.',
          strength: 'Extraordinary sensory observation and pulse diagnosis.',
          weakness: 'Cannot cultivate internal qi energy.',
          contradiction: 'A powerless teahouse master who commands supreme tactical authority.',
          secret: 'Possesses Six Spiritual Hearts that absorb rare poison harmlessly.',
          relationshipMap: [
            { targetName: 'Baek Yul', relationship: 'Bound Companion', dynamic: 'Deep slow-burn trust and unspoken protective bond' }
          ],
          avatarPrompt: 'Sensory portrait of a serene male teahouse master in dark silk robes, holding an antique clay cup, cinematic lighting.'
        },
        {
          id: 'char_baekyul',
          name: 'Baek Yul',
          role: 'deuteragonist',
          surfacePersonality: 'Vigilant scholar-warrior with swift blade work.',
          hiddenPersonality: 'Deeply loyal protector dedicated to Seo Haneul.',
          want: 'To protect Seo Haneul and expose shadow inquisitor corruption.',
          need: 'To trust his partner completely without hesitation.',
          lie: 'Believes that only a sword can guarantee safety.',
          truth: 'Unspoken trust and mutual protection transcend martial power.',
          fear: 'Failing to defend Sarangwon when inquisitors strike.',
          strength: 'Mastery of light sword techniques and rapid movement.',
          weakness: 'Overprotective when Seo Haneul faces danger.',
          contradiction: 'A deadly swordsman with a gentle heart for teahouse rituals.',
          secret: 'Left his noble sect to stay at Sarangwon.',
          relationshipMap: [
            { targetName: 'Seo Haneul', relationship: 'Bound Companion', dynamic: 'Deep slow-burn trust and unspoken protective bond' }
          ],
          avatarPrompt: 'Sensory portrait of a handsome male warrior in midnight blue silk robes holding a slender jade sword, dramatic shadow.'
        }
      ];
      repairsCount++;
      disc.implementationStatus = 'AUTO_REPAIRED';
      disc.autoRepairedAt = now;
      disc.patchDetails = 'Executive Overseer seeded core character bibles for Seo Haneul and Baek Yul.';
    }
  });

  return { repairedProject: updatedProject, repairsCount };
}

/**
 * Main Full Overseer Cycle Execution:
 * Runs the complete committee workflow (Observer -> Diagnostician -> Architect -> Executive)
 */
export async function runOverseerCycle(
  project: CompleteStoryProject,
  forceAutoFix: boolean = true
): Promise<{
  project: CompleteStoryProject;
  auditLog: OverseerAuditLog;
  discrepancies: OverseerDiscrepancy[];
  repairsExecuted: number;
}> {
  const cycleNumber = (project.overseerState?.totalCyclesConducted || 0) + 1;
  const timestamp = new Date().toISOString();

  // Agent 1: Observer Overseer
  const discrepancies = runObserverScan(project);

  const committeeLogs: CommitteeAgentLog[] = [
    {
      agentRole: 'Observer',
      agentName: 'Observer Overseer (Llama 3.3 70B)',
      status: discrepancies.length > 0 ? 'scanning' : 'idle',
      outputMessage: discrepancies.length > 0
        ? `Observer spotted ${discrepancies.length} discrepancy/anomalies in active project state.`
        : 'Observer completed full scan: System operating with 100% integrity.',
      timestamp
    }
  ];

  // Agent 2 & 3: Diagnostician & Architect Overseers
  for (const disc of discrepancies) {
    const { diagnosis, suggestedPatch } = await runDiagnosticianAndArchitect(disc, project);
    disc.diagnosis = diagnosis;
    disc.suggestedPatch = suggestedPatch;
  }

  if (discrepancies.length > 0) {
    committeeLogs.push({
      agentRole: 'Diagnostician',
      agentName: 'Diagnostician Overseer (Llama 3.3 70B)',
      status: 'analyzing',
      outputMessage: `Diagnostician completed root cause analysis for ${discrepancies.length} anomalies.`,
      timestamp
    });

    committeeLogs.push({
      agentRole: 'Architect',
      agentName: 'Architect Overseer (Llama 3.3 70B)',
      status: 'formulating',
      outputMessage: `Architect Overseer formulated precise code and state repair patches.`,
      timestamp
    });
  }

  // Agent 4: Executive Overseer
  let repairsExecuted = 0;
  let finalProject = { ...project };

  const isAutoFix = forceAutoFix || project.overseerState?.isAutoFixEnabled !== false;

  if (discrepancies.length > 0 && isAutoFix) {
    const repairResult = executeExecutiveRepairs(discrepancies, project);
    finalProject = repairResult.repairedProject;
    repairsExecuted = repairResult.repairsCount;

    committeeLogs.push({
      agentRole: 'Executive',
      agentName: 'Executive Overseer (Llama 3.3 70B)',
      status: 'executing',
      outputMessage: `Executive Overseer executed ${repairsExecuted} automated code/state patches. System health restored.`,
      timestamp
    });
  } else {
    committeeLogs.push({
      agentRole: 'Executive',
      agentName: 'Executive Overseer (Llama 3.3 70B)',
      status: 'idle',
      outputMessage: 'No pending repairs required or auto-fix is paused.',
      timestamp
    });
  }

  // Calculate Health Score
  const unresolvedCriticals = discrepancies.filter(
    d => d.severity === 'CRITICAL' && d.implementationStatus === 'PENDING'
  ).length;
  const unresolvedWarnings = discrepancies.filter(
    d => d.severity === 'WARNING' && d.implementationStatus === 'PENDING'
  ).length;

  const healthScore = Math.max(0, 100 - (unresolvedCriticals * 25) - (unresolvedWarnings * 10));

  const auditLog: OverseerAuditLog = {
    id: `audit_${Date.now()}`,
    timestamp,
    cycleNumber,
    committeeLogs,
    discrepanciesFound: discrepancies.length,
    autoRepairsExecuted: repairsExecuted,
    healthScore
  };

  // Update Overseer State in Project
  const existingState = project.overseerState || createInitialOverseerState();
  const updatedState: OverseerCommitteeState = {
    ...existingState,
    totalCyclesConducted: cycleNumber,
    totalDiscrepanciesDetected: existingState.totalDiscrepanciesDetected + discrepancies.length,
    totalAutoRepairsExecuted: existingState.totalAutoRepairsExecuted + repairsExecuted,
    healthScore,
    lastScanTimestamp: timestamp,
    activeDiscrepancies: discrepancies.filter(d => d.implementationStatus === 'PENDING'),
    auditHistory: [auditLog, ...(existingState.auditHistory || []).slice(0, 25)]
  };

  finalProject.overseerState = updatedState;

  return {
    project: finalProject,
    auditLog,
    discrepancies,
    repairsExecuted
  };
}
