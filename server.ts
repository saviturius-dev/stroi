import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import type { CompleteStoryProject } from "./src/types.js";
import { keyManager } from "./server/keyManager.js";
import { runOverseerCycle } from "./server/overseerCommittee.js";
import { runReaderCommunityCycle, runSingleReaderAgent } from "./server/readerCommunity.js";
import { crystallizeUnifiedStoryMatrix, evolveStoryChapter } from "./server/quantumStoryKernel.js";
import {
  ensureStoryOrganism,
  collapseStoryWavefunction,
  triggerTeleologicalSingularityPull,
  injectChaosPerturbation,
  synthesizeDialecticalTension
} from "./server/thermodynamicKernel.js";
import {
  ensureHyperGraphLoom,
  igniteHyperGraphCollision,
  evolveCellularTopologicalStep,
  injectRetroCausalHorizon
} from "./server/hyperGraphKernel.js";
import {
  ensureHoloGenomeBus,
  transcribeHolographicFrame,
  crossoverDramaticRecombination
} from "./server/geneticBusKernel.js";
import {
  runSeedAgent,
  runCharacterAgent,
  runConflictAgent,
  runAntagonistAgent,
  runWorldbuildingAgent,
  runPlotAgent,
  runStructureAgent,
  runPovAgent,
  runTextureAgent,
  runThemeAgent,
  runScenePlanningAgent,
  runExtendScenesAgent,
  runBeatTraceAgent,
  runProseGenerator,
  runReaderSimulationAgent,
  runRevisionAgent,
  runDiscoveryAgent,
  runOpportunityAgent,
  runCognitiveMemoryAgent,
  runReflectionAgent
} from "./server/agents.js";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // API Keys Pool Status Route
  app.get("/api/agent/keys-status", (req, res) => {
    const stats = keyManager.getStats();
    res.json(stats);
  });

  // Reset API Key Pools Route
  app.post("/api/agent/reset-keys", (req, res) => {
    keyManager.resetAll();
    const stats = keyManager.getStats();
    res.json({ status: "ok", message: "All API key pools have been reset and re-enabled.", stats });
  });

  // Overseer Committee Audit & Self-Healing Scan Route
  app.post("/api/overseer/scan", async (req, res) => {
    try {
      const { project, forceAutoFix } = req.body;
      if (!project) {
        return res.status(400).json({ error: "Missing project payload" });
      }

      console.log(`[Overseer Committee] Executing 4-agent committee audit cycle...`);
      const cycleResult = await runOverseerCycle(project, forceAutoFix);
      return res.json(cycleResult);
    } catch (err: any) {
      console.error(`[Overseer Committee] Scan failed: ${err.message}`);
      return res.status(500).json({ error: err.message || "Overseer Committee scan encountered an internal error." });
    }
  });

  // Reader Community Committee Review Route (4 Leaf + Supervisor + Reasoning + Correction)
  app.post("/api/reader-community/scan", async (req, res) => {
    try {
      const { project, forceAutoFix } = req.body;
      if (!project) {
        return res.status(400).json({ error: "Missing project payload" });
      }

      console.log(`[Reader Community] Executing 4 Leaf + Supervisor + Reasoning + Correction audit cycle...`);
      const cycleResult = await runReaderCommunityCycle(project, forceAutoFix);
      return res.json(cycleResult);
    } catch (err: any) {
      console.error(`[Reader Community] Scan failed: ${err.message}`);
      return res.status(500).json({ error: err.message || "Reader Community review scan encountered an internal error." });
    }
  });

  // Single Reader Community Leaf Agent Targeted Audit Route
  app.post("/api/reader-community/single-agent", async (req, res) => {
    try {
      const { agentRole, project } = req.body;
      if (!agentRole || !project) {
        return res.status(400).json({ error: "Missing agentRole or project payload" });
      }

      console.log(`[Reader Community] Executing single agent audit for: ${agentRole}...`);
      const report = await runSingleReaderAgent(agentRole, project);
      return res.json({ report });
    } catch (err: any) {
      console.error(`[Reader Community] Single agent audit failed: ${err.message}`);
      return res.status(500).json({ error: err.message || "Failed to execute single reader agent audit" });
    }
  });

  // Single Agent Execution Route
  app.post("/api/agent/run", async (req, res) => {
    try {
      const { phaseId, project, rawInput } = req.body;
      if (!phaseId) {
        return res.status(400).json({ error: "Missing phaseId" });
      }

      console.log(`[Writers Room] Executing agent phase: ${phaseId}`);

      switch (phaseId) {
        case 'seed': {
          const result = await runSeedAgent(rawInput || {});
          return res.json({ result });
        }
        case 'character': {
          const result = await runCharacterAgent(project.seed);
          return res.json({ result });
        }
        case 'conflict': {
          const result = await runConflictAgent(project.seed, project.characters);
          return res.json({ result });
        }
        case 'antagonist': {
          const result = await runAntagonistAgent(project.seed, project.characters[0], project.conflict);
          return res.json({ result });
        }
        case 'world': {
          const result = await runWorldbuildingAgent(project.seed, project.characters, project.conflict);
          return res.json({ result });
        }
        case 'plot': {
          const result = await runPlotAgent(project);
          return res.json({ result });
        }
        case 'structure': {
          const result = await runStructureAgent(project.seed, project.beats);
          return res.json({ result });
        }
        case 'pov': {
          const result = await runPovAgent(project.seed, project.characters[0]);
          return res.json({ result });
        }
        case 'texture': {
          const result = await runTextureAgent(project.seed, project.characters, project.pov);
          return res.json({ result });
        }
        case 'theme': {
          const result = await runThemeAgent(project.seed, project.conflict);
          return res.json({ result });
        }
        case 'scene_planning': {
          const result = await runScenePlanningAgent(project);
          return res.json({ result });
        }
        case 'beat_trace': {
          // Generate beat trace for all planned scenes
          const traces: Record<string, any> = {};
          for (const scene of (project.scenes || [])) {
            traces[scene.id] = await runBeatTraceAgent(scene, project);
          }
          return res.json({ result: traces });
        }
        case 'discovery': {
          const scene = project.scenes?.[0];
          const draft = project.proseDrafts?.[scene?.id || ''];
          if (!scene || !draft) {
            return res.status(400).json({ error: "Need a planned scene and generated prose draft to run Discovery Agent" });
          }
          const discovery = await runDiscoveryAgent(scene, draft, project);
          return res.json({ result: discovery });
        }
        case 'opportunity': {
          const scene = project.scenes?.[0];
          const discovery = project.narrativeDiscoveries?.[scene?.id || ''];
          if (!scene || !discovery) {
            return res.status(400).json({ error: "Need discovery results to run Opportunity Agent" });
          }
          const opportunity = await runOpportunityAgent(scene, discovery, project);
          return res.json({ result: opportunity });
        }
        default:
          return res.status(400).json({ error: `Unknown phaseId: ${phaseId}` });
      }
    } catch (err: any) {
      console.error("[Writers Room] Agent error:", err);
      return res.status(500).json({ error: err.message || "Failed to execute agent" });
    }
  });

  // Dedicated Discovery Agent Route
  const handleDiscoveryRoute = async (req: express.Request, res: express.Response) => {
    try {
      const { scene, draft, project } = req.body;
      if (!scene || !draft || !project) {
        return res.status(400).json({ error: "Missing scene, draft, or project context" });
      }
      const discovery = await runDiscoveryAgent(scene, draft, project);
      return res.json({ discovery });
    } catch (err: any) {
      console.error("[Writers Room] Discovery agent error:", err);
      return res.status(500).json({ error: err.message || "Failed to run discovery agent" });
    }
  };
  app.post("/api/agent/discover", handleDiscoveryRoute);
  app.post("/api/agent/discovery", handleDiscoveryRoute);

  // Dedicated Opportunity Agent Route
  app.post("/api/agent/opportunity", async (req, res) => {
    try {
      const { scene, discovery, project } = req.body;
      if (!scene || !discovery || !project) {
        return res.status(400).json({ error: "Missing parameters for opportunity agent" });
      }
      const opportunity = await runOpportunityAgent(scene, discovery, project);
      return res.json({ opportunity });
    } catch (err: any) {
      console.error("[Writers Room] Opportunity agent error:", err);
      return res.status(500).json({ error: err.message || "Failed to run opportunity agent" });
    }
  });

  // Dedicated Cognitive Memory & Momentum Route
  app.post("/api/agent/cognitive-memory", async (req, res) => {
    try {
      const { scene, draft, project } = req.body;
      if (!scene || !draft || !project) {
        return res.status(400).json({ error: "Missing parameters for cognitive memory update" });
      }
      const memoryResult = await runCognitiveMemoryAgent(scene, draft, project);
      return res.json(memoryResult);
    } catch (err: any) {
      console.error("[Writers Room] Cognitive memory agent error:", err);
      return res.status(500).json({ error: err.message || "Failed to update cognitive memory" });
    }
  });

  // Dedicated Story Operating System Reflection Engine Route
  app.post("/api/agent/reflection", async (req, res) => {
    try {
      const { scene, draft, discovery, project } = req.body;
      if (!scene || !draft || !project) {
        return res.status(400).json({ error: "Missing scene, draft, or project parameters for reflection agent" });
      }
      const simulationOS = await runReflectionAgent(scene, draft, discovery || null, project);
      return res.json({ simulationOS });
    } catch (err: any) {
      console.error("[Writers Room] Reflection agent error:", err);
      return res.status(500).json({ error: err.message || "Failed to run reflection agent" });
    }
  });

  // Scene Roadmap Extension Route
  app.post("/api/agent/extend-scenes", async (req, res) => {
    try {
      const { project, startChapterNumber, countToGenerate } = req.body;
      if (!project || !startChapterNumber) {
        return res.status(400).json({ error: "Missing project or startChapterNumber" });
      }
      const newScenes = await runExtendScenesAgent(project, startChapterNumber, countToGenerate || 5);
      return res.json({ scenes: newScenes });
    } catch (err: any) {
      console.error("[Writers Room] Extend scenes error:", err);
      return res.status(500).json({ error: err.message || "Failed to extend scene roadmap" });
    }
  });

  // Dedicated Beat Trace Generation Route for single scene
  app.post("/api/agent/generate-beat-trace", async (req, res) => {
    try {
      const { scene, project } = req.body;
      if (!scene || !project) {
        return res.status(400).json({ error: "Missing scene or project context" });
      }
      const beatTrace = await runBeatTraceAgent(scene, project);
      return res.json({ beatTrace });
    } catch (err: any) {
      console.error("[Writers Room] Beat trace generator error:", err);
      return res.status(500).json({ error: err.message || "Failed to generate beat trace" });
    }
  });

  // Prose Generation Route
  app.post("/api/agent/generate-prose", async (req, res) => {
    try {
      const { scene, project } = req.body;
      if (!scene || !project) {
        return res.status(400).json({ error: "Missing scene or project context" });
      }
      const draft = await runProseGenerator(scene, project);
      return res.json({
        draft,
        worldModel: project.worldModel,
        fourLayerState: project.fourLayerState
      });
    } catch (err: any) {
      console.error("[Writers Room] Prose generator error:", err);
      return res.status(500).json({ error: err.message || "Failed to generate prose" });
    }
  });

  // Reader Simulation Route
  app.post("/api/agent/simulate-readers", async (req, res) => {
    try {
      const { scene, draft, project } = req.body;
      if (!scene || !draft || !project) {
        return res.status(400).json({ error: "Missing parameters" });
      }
      const simulation = await runReaderSimulationAgent(scene, draft, project);
      return res.json({ simulation });
    } catch (err: any) {
      console.error("[Writers Room] Reader simulation error:", err);
      return res.status(500).json({ error: err.message || "Failed to run reader simulation" });
    }
  });

  // Revision Route
  app.post("/api/agent/revise", async (req, res) => {
    try {
      const { scene, draft, feedback, project } = req.body;
      if (!scene || !draft || !feedback || !project) {
        return res.status(400).json({ error: "Missing revision parameters" });
      }
      const revision = await runRevisionAgent(scene, draft, feedback, project);
      return res.json({ revision });
    } catch (err: any) {
      console.error("[Writers Room] Revision error:", err);
      return res.status(500).json({ error: err.message || "Failed to revise prose" });
    }
  });

  // Atomic Chapter Evolution Route (Server-Authoritative Fast Stream)
  app.post("/api/agent/evolve-chapter", async (req, res) => {
    try {
      const { project, targetSceneId } = req.body;
      if (!project) {
        return res.status(400).json({ error: "Missing project payload" });
      }

      console.log(`[Quantum Kernel] Evolving chapter atomically...`);
      const result = await evolveStoryChapter(project, targetSceneId);
      return res.json(result);
    } catch (err: any) {
      console.error("[Quantum Kernel] Evolve chapter error:", err);
      return res.status(500).json({ error: err.message || "Failed to evolve chapter" });
    }
  });

  // Full Automatic Pipeline Execution Route (Quantum Crystallization Engine)
  app.post("/api/agent/full-pipeline", async (req, res) => {
    try {
      const { rawInput } = req.body;
      console.log("[Quantum Kernel] Starting holistic world matrix crystallization...");
      const fullResult = await crystallizeUnifiedStoryMatrix(rawInput || {});
      return res.json({ project: fullResult });
    } catch (err: any) {
      console.error("[Quantum Kernel] Full pipeline crystallization error:", err);
      return res.status(500).json({ error: err.message || "Pipeline failure" });
    }
  });

  // RADICAL MUTATION: Story Organism API Routes
  app.post("/api/agent/organism/state", (req, res) => {
    try {
      const { project } = req.body;
      if (!project) return res.status(400).json({ error: "Missing project payload" });
      const organism = ensureStoryOrganism(project);
      return res.json({ project, organism });
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/agent/organism/collapse", async (req, res) => {
    try {
      const { project, customDirective } = req.body;
      if (!project) return res.status(400).json({ error: "Missing project payload" });
      const result = await collapseStoryWavefunction(project, customDirective);
      return res.json(result);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/agent/organism/singularity-pull", async (req, res) => {
    try {
      const { project, singularityId } = req.body;
      if (!project) return res.status(400).json({ error: "Missing project payload" });
      const result = await triggerTeleologicalSingularityPull(project, singularityId);
      return res.json(result);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/agent/organism/chaos-inject", async (req, res) => {
    try {
      const { project, intensity } = req.body;
      if (!project) return res.status(400).json({ error: "Missing project payload" });
      const result = await injectChaosPerturbation(project, intensity);
      return res.json(result);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/agent/organism/synthesize-tension", (req, res) => {
    try {
      const { project } = req.body;
      if (!project) return res.status(400).json({ error: "Missing project payload" });
      const result = synthesizeDialecticalTension(project);
      return res.json(result);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  // RADICAL MUTATION: Autonomic Hyper-Graph Story Loom API Routes
  app.post("/api/agent/loom/state", (req, res) => {
    try {
      const { project } = req.body;
      if (!project) return res.status(400).json({ error: "Missing project payload" });
      const loom = ensureHyperGraphLoom(project);
      return res.json({ project, loom });
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/agent/loom/ignite", async (req, res) => {
    try {
      const { project, nodeAId, nodeBId, customCatalyst } = req.body;
      if (!project) return res.status(400).json({ error: "Missing project payload" });
      const result = await igniteHyperGraphCollision(project, nodeAId, nodeBId, customCatalyst);
      return res.json(result);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/agent/loom/step", (req, res) => {
    try {
      const { project } = req.body;
      if (!project) return res.status(400).json({ error: "Missing project payload" });
      const result = evolveCellularTopologicalStep(project);
      return res.json(result);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/agent/loom/retro-inject", async (req, res) => {
    try {
      const { project, futureSeed } = req.body;
      if (!project) return res.status(400).json({ error: "Missing project payload" });
      const result = await injectRetroCausalHorizon(project, futureSeed);
      return res.json(result);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  // RADICAL MUTATION: Biomimetic Genetic Dramaturgy Bus API Routes
  app.post("/api/agent/genome/state", (req, res) => {
    try {
      const { project } = req.body;
      if (!project) return res.status(400).json({ error: "Missing project payload" });
      const bus = ensureHoloGenomeBus(project);
      return res.json({ project, bus });
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/agent/genome/transcribe", async (req, res) => {
    try {
      const { project, phaseAngle, epigeneticCatalyst } = req.body;
      if (!project) return res.status(400).json({ error: "Missing project payload" });
      const result = await transcribeHolographicFrame(project, phaseAngle, epigeneticCatalyst);
      return res.json(result);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/agent/genome/crossover", async (req, res) => {
    try {
      const { project, locusA, locusB } = req.body;
      if (!project) return res.status(400).json({ error: "Missing project payload" });
      const result = await crossoverDramaticRecombination(project, locusA, locusB);
      return res.json(result);
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });


  // API Route for Key Stats & Rate Limiting Status
  app.get("/api/keys/stats", (req, res) => {
    return res.json(keyManager.getStats());
  });

  // Catch-all 404 for unhandled API endpoints to prevent falling through to HTML index
  app.all("/api/*", (req, res) => {
    return res.status(404).json({ error: `API route not found: ${req.method} ${req.originalUrl}` });
  });

  // Global API Error Middleware
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error("[Server Uncaught Error]", err);
    if (req.originalUrl.startsWith("/api/")) {
      return res.status(500).json({ error: err?.message || "Internal server error" });
    }
    next(err);
  });

  // Vite middleware in dev, static serve in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Writers Room] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
