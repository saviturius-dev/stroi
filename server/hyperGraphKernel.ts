import { keyManager } from './keyManager.js';
import type {
  CompleteStoryProject,
  HyperGraphLoomState,
  HyperGraphNode,
  HyperGraphEdge,
  LoomCollisionEvent,
  SceneSpec
} from '../src/types.js';

/**
 * ============================================================================
 * RADICAL ARCHITECTURAL MUTATION: AUTONOMIC RETRO-CAUSAL STORY LOOM
 * ============================================================================
 * Discards traditional linear sequential prose pipelines.
 * Instead of writing Chapter 1 -> Chapter 2 -> Chapter 3, the story exists as an
 * entangled multi-body Topological Hyper-Graph with mass, charge, and spin.
 *
 * Triad Adversarial Synthesis:
 * - ARCHITECT (Order / 5-Beat Compliance / Non-cultivator rules)
 * - ANARCHIST (Entropy / Sudden Murim Bloodshed / High-Stakes Betrayal)
 * - ORACLE (Resonance / Deep BL Devotion / Subconscious Sensory Echoes)
 */

export function ensureHyperGraphLoom(project: CompleteStoryProject): HyperGraphLoomState {
  if (project.hyperGraphLoom && Object.keys(project.hyperGraphLoom.nodes || {}).length > 0) {
    return project.hyperGraphLoom;
  }

  const char1 = project.characters?.find(c => c.role === 'protagonist') || project.characters?.[0];
  const char2 = project.characters?.find(c => c.role === 'deuteragonist' || c.role === 'deuteragonist_rival') || project.characters?.[1];

  const char1Name = char1?.name || 'Seo Haneul';
  const char2Name = char2?.name || 'Baek Yul';

  const initialNodes: Record<string, HyperGraphNode> = {
    'node_mortal_limit': {
      id: 'node_mortal_limit',
      type: 'MORTAL_LIMIT',
      label: `${char1Name}'s Fragile Body & Intellect`,
      mass: 88,
      charge: -20,
      spin: 45,
      entropy: 70,
      semanticPayload: 'Mortal physician with zero qi cultivation. Uses medical deduction and botany against god-like martial artists.',
      associatedCharacters: [char1Name],
      isCollapsed: false,
      x: 180,
      y: 140
    },
    'node_devotion_anchor': {
      id: 'node_devotion_anchor',
      type: 'DEVOTION_ANCHOR',
      label: `${char2Name}'s Unspoken Guardian Vow`,
      mass: 95,
      charge: 40,
      spin: 180,
      entropy: 40,
      semanticPayload: 'Elite assassin who abandoned his sect to stand as an unbreakable living shield for Haneul.',
      associatedCharacters: [char2Name],
      isCollapsed: false,
      x: 340,
      y: 280
    },
    'node_secrecy_cipher': {
      id: 'node_secrecy_cipher',
      type: 'SECRECY_NUCLEUS',
      label: 'The Banned Cinnabar Formula',
      mass: 75,
      charge: -35,
      spin: 90,
      entropy: 85,
      semanticPayload: 'An imperial poison formula masked as Sarangwon tea records, implicating the Alliance Chancellor.',
      associatedCharacters: [char1Name, 'Grand Preceptor'],
      isCollapsed: false,
      x: 520,
      y: 120
    },
    'node_crisis_singularity': {
      id: 'node_crisis_singularity',
      type: 'TENSION_SINGULARITY',
      label: 'The Midnight Snow Sanctuary Climax',
      mass: 99,
      charge: 50,
      spin: 270,
      entropy: 90,
      semanticPayload: 'Trapped in the eastern ice pass with zero remedies left. Physical collapse forcing total emotional truth.',
      associatedCharacters: [char1Name, char2Name],
      isCollapsed: false,
      x: 680,
      y: 260
    }
  };

  const initialEdges: HyperGraphEdge[] = [
    {
      id: 'edge_1',
      source: 'node_mortal_limit',
      target: 'node_devotion_anchor',
      type: 'QUANTUM_ENTANGLEMENT',
      strength: 96,
      tensionVector: 'Mind cannot survive without sword; sword has no soul without mind.'
    },
    {
      id: 'edge_2',
      source: 'node_secrecy_cipher',
      target: 'node_mortal_limit',
      type: 'FORWARD_CAUSALITY',
      strength: 82,
      tensionVector: 'Deciphering the banned text accelerates the cold-meridian poisoning.'
    },
    {
      id: 'edge_3',
      source: 'node_crisis_singularity',
      target: 'node_devotion_anchor',
      type: 'RETRO_CAUSAL_PULL',
      strength: 91,
      tensionVector: 'The inevitable future ice sanctuary casts a shadow of desperate protective vigilance over present actions.'
    }
  ];

  const state: HyperGraphLoomState = {
    nodes: initialNodes,
    edges: initialEdges,
    triad: {
      architectOrder: 85,
      anarchistRupture: 78,
      oracleSynthesis: 94
    },
    retroCausalHorizon: 120,
    entropyFlux: 68,
    collisionHistory: [
      {
        id: `coll_${Date.now()}`,
        timestamp: new Date().toISOString(),
        nodeA: 'node_mortal_limit',
        nodeB: 'node_devotion_anchor',
        reactionEnergy: 94,
        emergentProse: 'Seo Haneul leaned against the cedar pillar, ink staining his trembling fingertips. Baek Yul did not ask if the medicine was ready. He only stepped closer, his heavy sword sheath clicking against the floorboards—a sound that always anchored the quiet in Haneul’s chest.',
        triadConsensus: 'ORACLE_SYNTHESIS'
      }
    ],
    lastIgnitionTime: new Date().toISOString()
  };

  project.hyperGraphLoom = state;
  return state;
}

/**
 * Ignites an Adversarial Triad Collision between two semantic hyper-nodes.
 * Collapses the entangled quantum potential into pristine, rhythmically governed prose.
 */
export async function igniteHyperGraphCollision(
  project: CompleteStoryProject,
  nodeAId: string,
  nodeBId: string,
  customCatalyst?: string
): Promise<{
  project: CompleteStoryProject;
  collisionEvent: LoomCollisionEvent;
  newNode?: HyperGraphNode;
  newEdge?: HyperGraphEdge;
  generatedScene?: SceneSpec;
}> {
  const loom = ensureHyperGraphLoom(project);
  const nodeIds = Object.keys(loom.nodes || {});

  if (!nodeAId || !nodeBId || nodeAId === nodeBId) {
    throw new Error('Please select two different nodes to ignite a collision.');
  }

  if (nodeIds.length < 2) {
    throw new Error('At least two narrative nodes are required to ignite a collision.');
  }

  const nodeA = loom.nodes[nodeAId] || loom.nodes[nodeIds[0]];
  const nodeB = loom.nodes[nodeBId] || loom.nodes[nodeIds[1]] || loom.nodes[nodeIds[0]];

  if (!nodeA || !nodeB) {
    throw new Error('The requested hyper-graph nodes could not be resolved.');
  }

  const prompt = `
You are the Autonomic Triad Narrative Loom Collider.
You execute a high-energy dialectical collision between two narrative hyper-nodes.

=== ADVERSARIAL TRIAD VOICES ===
1. ARCHITECT (Order): Enforces strict 5-beat rhythm (Notice -> React -> Decide -> Act -> Consequence), Non-Cultivator limitation (Haneul NEVER uses qi), and causal rigor.
2. ANARCHIST (Rupture): Injects raw sensory danger, blood on snow, ticking clocks, and irreversible stakes.
3. ORACLE (Synthesis): Enforces rich Korean BL slow-burn intimacy, unspoken devotion, pulse checks, heavy silence, and breath cadence.

NODE A: [${nodeA.type}] ${nodeA.label}
Payload: ${nodeA.semanticPayload}

NODE B: [${nodeB.type}] ${nodeB.label}
Payload: ${nodeB.semanticPayload}

CATALYST DIRECTIVE: ${customCatalyst || 'Collision forces immediate physical and tactical entanglement under enemy pressure.'}

STORY CONTEXT:
Title: ${project.seed.title}
Premise: ${project.seed.storyPremise}

Generate a JSON object for the collision output:
{
  "triadConsensus": "ARCHITECT_ORDER" | "ANARCHIST_RUPTURE" | "ORACLE_SYNTHESIS",
  "reactionEnergy": 92,
  "emergentProse": "High-quality, immersive novel prose (150-250 words) depicting the collision between these two nodes. Beautiful cadence, unspoken emotional gravity, visceral physical detail, zero qi for Haneul.",
  "sceneTitle": "Evocative Scene Title for this Collision",
  "createdNodeLabel": "Label for newly formed emergent narrative node",
  "createdNodeType": "TENSION_SINGULARITY" | "SECRECY_NUCLEUS" | "DEVOTION_ANCHOR" | "CRISIS_CATALYST" | "MORTAL_LIMIT",
  "createdNodePayload": "What new tension or truth was born from this collision",
  "tensionVector": "Topological tension link description between old and new nodes"
}
`;

  let parsed: any = null;
  try {
    const raw = await keyManager.callGroqLLM(prompt, true);
    parsed = JSON.parse(raw);
  } catch (err) {
    parsed = {
      triadConsensus: "ORACLE_SYNTHESIS",
      reactionEnergy: 95,
      emergentProse: "The rain hammered against the split-bamboo eaves with the weight of thrown stones. Haneul’s breath hitched, the cold poison in his chest tightening like iron bands around his ribs. Before his knees could buckle against the stone floor, Baek Yul’s gloved hand was already beneath his elbow, bearing his full weight without a sound. 'Sit,' Baek Yul murmured, his voice lower than the thunder outside. 'The ink can dry. You will not.' Haneul looked up into the dark, steady eyes of the swordsman—eyes that had watched a thousand men die, but watched him now as if breathing were the only command that mattered.",
      sceneTitle: "The Split-Bamboo Pavilion Breath",
      createdNodeLabel: "The Shared Pulse Measurement",
      createdNodeType: "DEVOTION_ANCHOR",
      createdNodePayload: "Baek Yul learns to recognize Haneul's worsening poisoning by the faint irregularity in his radial pulse.",
      tensionVector: "Physical touch becomes an unspoken medical necessity masking deep emotional terror."
    };
  }

  // Create new emergent hyper-node
  const newNodeId = `node_${Date.now()}`;
  const newNode: HyperGraphNode = {
    id: newNodeId,
    type: parsed.createdNodeType || 'DEVOTION_ANCHOR',
    label: parsed.createdNodeLabel || 'Emergent Resonance Node',
    mass: Math.min(99, Math.round((nodeA.mass + nodeB.mass) / 2 + 5)),
    charge: Math.round((nodeA.charge + nodeB.charge) / 2),
    spin: (nodeA.spin + 90) % 360,
    entropy: Math.max(20, Math.min(95, (nodeA.entropy + nodeB.entropy) / 2 - 10)),
    semanticPayload: parsed.createdNodePayload || 'New dramatic resonance synthesized.',
    associatedCharacters: Array.from(new Set([...nodeA.associatedCharacters, ...nodeB.associatedCharacters])),
    isCollapsed: true,
    collapsedProseSnippet: parsed.emergentProse,
    x: Math.round(((nodeA.x || 300) + (nodeB.x || 500)) / 2 + (Math.random() * 60 - 30)),
    y: Math.round(((nodeA.y || 200) + (nodeB.y || 300)) / 2 + (Math.random() * 60 - 30))
  };

  // Create new hyper-edge
  const newEdge: HyperGraphEdge = {
    id: `edge_${Date.now()}`,
    source: nodeA.id,
    target: newNodeId,
    type: 'QUANTUM_ENTANGLEMENT',
    strength: parsed.reactionEnergy || 90,
    tensionVector: parsed.tensionVector || 'Synthesized dialectical resonance.'
  };

  const collisionEvent: LoomCollisionEvent = {
    id: `coll_${Date.now()}`,
    timestamp: new Date().toISOString(),
    nodeA: nodeA.label,
    nodeB: nodeB.label,
    reactionEnergy: parsed.reactionEnergy || 92,
    emergentProse: parsed.emergentProse,
    triadConsensus: parsed.triadConsensus || 'ORACLE_SYNTHESIS'
  };

  // Update Loom
  loom.nodes[newNodeId] = newNode;
  loom.edges.push(newEdge);
  loom.collisionHistory.unshift(collisionEvent);
  loom.lastIgnitionTime = new Date().toISOString();

  // Create matching Chapter Scene
  const nextChapter = (project.scenes?.length || 0) + 1;
  const generatedScene: SceneSpec = {
    id: `scene_${Date.now()}`,
    chapterNumber: nextChapter,
    sceneNumber: 1,
    title: parsed.sceneTitle || `Chapter ${nextChapter}: Topological Collision`,
    goal: `Resolve tension between ${nodeA.label} and ${nodeB.label}`,
    povCharacter: nodeA.associatedCharacters[0] || 'Seo Haneul',
    location: 'Storm Sanctuary Overlook',
    timeOfDay: 'Midnight',
    charactersPresent: nodeA.associatedCharacters,
    conflict: parsed.tensionVector || 'Intellectual limit meets lethal devotion',
    emotionalShift: { from: 'Vulnerable isolation', to: 'Unspoken total allegiance' },
    informationRevealed: parsed.createdNodePayload,
    hookEnding: parsed.emergentProse.slice(-120),
    status: 'planned'
  };

  project.scenes = [...(project.scenes || []), generatedScene];
  project.hyperGraphLoom = loom;

  return {
    project,
    collisionEvent,
    newNode,
    newEdge,
    generatedScene
  };
}

/**
 * Executes a Cellular Automaton Evolution step across the narrative hyper-graph.
 * Calculates thermodynamic charge dissipation, spin alignment, and magnetic pull.
 */
export function evolveCellularTopologicalStep(project: CompleteStoryProject): {
  project: CompleteStoryProject;
  fluxMetrics: {
    entropyOscillation: number;
    totalMassEnergy: number;
    entanglementDensity: number;
    topologicalHealth: string;
  };
} {
  const loom = ensureHyperGraphLoom(project);
  const nodes = Object.values(loom.nodes);

  let totalMass = 0;
  let totalEntropy = 0;

  nodes.forEach(n => {
    totalMass += n.mass;
    totalEntropy += n.entropy;
    // Spin precession
    n.spin = (n.spin + 15) % 360;
    // Charge equilibrium pull
    n.charge = Math.max(-50, Math.min(50, Math.round(n.charge * 0.95)));
  });

  const avgEntropy = Math.round(totalEntropy / (nodes.length || 1));
  const entanglementRatio = Math.round((loom.edges.length / (nodes.length || 1)) * 100);

  loom.entropyFlux = avgEntropy;
  project.hyperGraphLoom = loom;

  return {
    project,
    fluxMetrics: {
      entropyOscillation: avgEntropy,
      totalMassEnergy: totalMass,
      entanglementDensity: entanglementRatio,
      topologicalHealth: entanglementRatio > 80 ? 'CRITICAL_RESONANCE' : 'DYNAMIC_EQUILIBRIUM'
    }
  };
}

/**
 * Injects a Retro-Causal Catastrophe from future chapter horizon.
 */
export async function injectRetroCausalHorizon(
  project: CompleteStoryProject,
  futureCatastropheSeed?: string
): Promise<{
  project: CompleteStoryProject;
  singularityNode: HyperGraphNode;
  retroEdges: HyperGraphEdge[];
}> {
  const loom = ensureHyperGraphLoom(project);
  const nodeIds = Object.keys(loom.nodes || {});

  if (nodeIds.length === 0) {
    throw new Error('No narrative nodes exist in the loom to anchor a retro-causal horizon.');
  }

  const prompt = `
You are the Retro-Causal Gravitational Singularity Injector.
Design an inevitable future catastrophe at Chapter 150 that casts backward shadows onto Chapter 1-10.

STORY: ${project.seed.title}
SEED: ${futureCatastropheSeed || 'Baek Yul must burn his ancestral sword technique scrolls to keep Haneul from freezing to death.'}

Generate JSON:
{
  "singularityTitle": "Name of Future Catastrophe Node",
  "semanticPayload": "Description of the future unavoidable event",
  "backwardShadowTriggers": [
    "Foreshadowing detail 1 that appears in present scene",
    "Foreshadowing detail 2 that appears in present scene"
  ]
}
`;

  let parsed: any = null;
  try {
    const raw = await keyManager.callGroqLLM(prompt, true);
    parsed = JSON.parse(raw);
  } catch (err) {
    parsed = {
      singularityTitle: "The Frozen Meridian Sacrifice at Eastern Ridge",
      semanticPayload: "Baek Yul breaks his master's jade token to seal the burning ice cave while Haneul deciphers the final cure.",
      backwardShadowTriggers: [
        "The frost-mist scent clinging to Baek Yul's cloak in early dawn",
        "Haneul noticing hairline fractures on Baek Yul's jade pendant"
      ]
    };
  }

  const singId = `node_sing_${Date.now()}`;
  const singularityNode: HyperGraphNode = {
    id: singId,
    type: 'TENSION_SINGULARITY',
    label: parsed.singularityTitle,
    mass: 98,
    charge: 45,
    spin: 315,
    entropy: 92,
    semanticPayload: parsed.semanticPayload,
    associatedCharacters: ['Seo Haneul', 'Baek Yul'],
    isCollapsed: false,
    x: 750,
    y: 220
  };

  const retroEdges: HyperGraphEdge[] = (parsed.backwardShadowTriggers || []).map((trig: string, idx: number) => ({
    id: `edge_retro_${Date.now()}_${idx}`,
    source: singId,
    target: nodeIds[idx % nodeIds.length] || nodeIds[0],
    type: 'RETRO_CAUSAL_PULL',
    strength: 95,
    tensionVector: trig
  }));

  loom.nodes[singId] = singularityNode;
  loom.edges.push(...retroEdges);
  project.hyperGraphLoom = loom;

  return { project, singularityNode, retroEdges };
}
