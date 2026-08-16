# Remix Writer's Room

A multi-agent story engine for generating, iterating, and stress-testing narrative worlds with the discipline of a creative studio and the speed of an autonomous writing pipeline.

Remix Writer's Room turns a simple premise into a full story system: character bible, world model, scene planning, prose generation, reader simulation, and narrative diagnostics—executed by specialized agents that collaborate instead of writing in a flat, linear chain.

## What it does

This project is designed for writers, prototypers, and creative teams who want to explore story ideas with AI while maintaining narrative quality, coherence, and dramatic tension.

It combines:

- story bible generation across characters, conflict, worldbuilding, plot, theme, and structure
- scene planning and beat tracking for chapter-level storytelling
- prose generation with quality guardrails and revision loops
- reader-community simulations that audit pacing, emotional clarity, and immersion
- overseer audits for story consistency and structural issues
- a topological story loom for node-based narrative linking and collision synthesis
- a holographic genome bus for dramatic recombination and chapter-level transcription
- export-ready project state for continuing a story system over time

In short, it acts like a digital writing room: a living, agent-driven creative environment for building fiction.

## Core experience

The interface is organized around a studio workflow:

- Story Bible and world model management
- Agent pipeline tracking across generation phases
- Prose workspace for drafting and revision
- Cognitive discovery and narrative tension analysis
- Reader community feedback and quality simulation
- Story organism and topological graph views for emergent narrative structure
- Scripted or autonomous generation loops to keep the system evolving

## Architecture

The application is built as a Vite + React frontend with an Express-powered backend orchestration layer.

### Frontend
- React + TypeScript
- Tailwind-based UI
- interactive narrative dashboards and AI studio panels

### Backend
- Express server with API routes for agent execution and orchestration
- specialized story agents for seed generation, characters, worldbuilding, plot, scenes, and revision
- simulation layers for reader feedback, overseer audits, and narrative diagnostics

### Story systems
- hyper-graph narrative loom for node-to-node thematic/stylistic collisions
- retro-causal horizon injections and topological resonance logic
- holographic dramatic genome bus for chapter synthesis and recombination
- thermodynamic and reader-simulation layers that push the story toward structural and emotional realism

## Key capabilities

### Multi-agent narrative workflow
The system does not rely on one giant prompt. Instead, it orchestrates multiple specialist roles that each contribute a part of the writing process.

### Automatic story evolution
On load, the app can initiate an autonomous generation loop that progressively moves a project from premise to completed story material.

### Dramatic tension modeling
The story loom lets the project synthesize collisions between nodes such as devotion, secrecy, mortality, and crisis—creating emergent narrative lines, motifs, and new dramatic vectors.

### Reader-first validation
The built-in Reader Community and Overseer systems review narrative quality, emotional beats, pacing, and continuity before the story is considered stable.

### Creative experimentation
Writers can test alternate directions, push the story into uncertainty, and inspect how changes ripple across the story graph without abandoning the underlying project.

## Tech stack

- React 19
- TypeScript
- Vite
- Express
- Tailwind CSS
- D3
- Lucide React
- AI model orchestration via managed provider pools

## Getting started

### Prerequisites
- Node.js 18+
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

This starts the Vite/Express application locally.

### Production build

```bash
npm run build
```

Then serve the built app with:

```bash
npm start
```

## Environment

The app includes key-pool management and AI provider routing in the backend. For direct fallback configuration, add optional environment variables such as:

```env
GEMINI_API_KEY=your_key_here
```

Create a file named `.env.local` in the project root if you want to add local environment settings.

## Project structure

```text
.
├── src/
│   ├── components/
│   ├── data/
│   ├── utils/
│   ├── App.tsx
│   ├── main.tsx
│   └── types.ts
├── server/
│   ├── agents.ts
│   ├── beatEngine.ts
│   ├── hyperGraphKernel.ts
│   ├── narrativeEngine.ts
│   ├── quantumStoryKernel.ts
│   ├── readerCommunity.ts
│   └── ...
├── index.html
├── package.json
├── server.ts
├── tsconfig.json
├── vite.config.ts
├── README.md
└── metadata.json
```

## Typical workflow

1. Define a story seed or premise.
2. Generate the story bible and core narrative structure.
3. Review character/world/plot layers and refine them.
4. Let the system plan scenes and generate prose.
5. Run reader and overseer simulations to identify weak spots.
6. Use the loom to synthesize new narrative tensions or emergent story nodes.
7. Iterate until the story feels coherent and emotionally resonant.

## License

This project is distributed as a local creative tool and is intended for experimentation, narrative prototyping, and AI-assisted writing workflows.

## Why it matters

Remix Writer's Room aims to make AI storytelling less like prompt-to-paragraph output and more like a collaborative writing studio: structured, legible, testable, and alive with narrative feedback loops.

