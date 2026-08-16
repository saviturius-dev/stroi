import {
  NarrativeWorldModel,
  WorldClockState,
  WeatherSimulationState,
  NpcSimulationState,
  WorldObjectSimulationState,
  WorldCharacter,
  WorldObject,
  WorldGlobalState
} from '../src/types.js';

// ============================================================================
// STEP 1, STEP 2, STEP 13: SIMULATION ENGINE & THREE INDEPENDENT CLOCKS
// ============================================================================

export function initWorldClock(): WorldClockState {
  return {
    worldTick: 1,
    povTick: 1,
    narrationTick: 1,
    timeOfDay: 'Midnight',
    elapsedMinutes: 0
  };
}

export function initWeatherSimulation(rawWeatherDescription: string): WeatherSimulationState {
  const isFoggy = rawWeatherDescription.toLowerCase().includes('fog');
  const isRainy = rawWeatherDescription.toLowerCase().includes('rain');

  return {
    description: rawWeatherDescription || 'Damp fog over stone battlements',
    fogDensity: isFoggy ? 75 : 20,
    fogDirection: 'East',
    visibilityMeters: isFoggy ? 15 : (isRainy ? 50 : 200),
    humidityPercent: isFoggy || isRainy ? 88 : 45,
    temperatureCelsius: 12,
    expectedChange: isFoggy ? 'Fog thinning towards dawn as wind shifts West' : 'Temperature dropping 2 degrees'
  };
}

export function initNpcSimulations(
  characters: Record<string, WorldCharacter>
): Record<string, NpcSimulationState> {
  const npcs: Record<string, NpcSimulationState> = {};

  Object.values(characters).forEach(char => {
    if (char.role !== 'protagonist') {
      npcs[char.id] = {
        npcId: char.id,
        name: char.name,
        objective: char.goals[0] || 'Maintain watch and patrol territory',
        currentAction: 'Patrolling outer perimeter',
        progressPercent: 20,
        destination: char.locationId || 'citadel_gate',
        expectedNextAction: 'Inspect archive entrance doors'
      };
    }
  });

  return npcs;
}

export function initObjectSimulations(
  objects: Record<string, WorldObject>
): Record<string, WorldObjectSimulationState> {
  const objSims: Record<string, WorldObjectSimulationState> = {};

  Object.values(objects).forEach(obj => {
    objSims[obj.id] = {
      objectId: obj.id,
      name: obj.name,
      conditionPercent: 90,
      evolutionState: 'Intact but exhibiting slight wear',
      lastEvolvedTick: 1
    };
  });

  return objSims;
}

/**
 * STEP 1: World Tick - Advance world state independently of narration or protagonist actions.
 */
export function advanceWorldTick(worldModel: NarrativeWorldModel): {
  worldModel: NarrativeWorldModel;
  worldEventsOccurred: string[];
} {
  const updated: NarrativeWorldModel = JSON.parse(JSON.stringify(worldModel));
  const worldEventsOccurred: string[] = [];

  // Ensure clock exists
  if (!updated.clock) {
    updated.clock = initWorldClock();
  }
  updated.clock.worldTick += 1;
  updated.clock.elapsedMinutes += 5;

  // 1. Weather Evolution
  if (!updated.weatherSimulation) {
    updated.weatherSimulation = initWeatherSimulation(updated.worldState.weather);
  }
  const weather = updated.weatherSimulation;
  
  // Weather shifts over time
  if (updated.clock.worldTick % 3 === 0) {
    weather.fogDensity = Math.max(10, weather.fogDensity - 8);
    weather.visibilityMeters = Math.min(500, weather.visibilityMeters + 25);
    weather.humidityPercent = Math.max(30, weather.humidityPercent - 3);
    weather.description = weather.fogDensity > 40
      ? `Dense fog (${weather.fogDensity}% density), visibility ${weather.visibilityMeters}m`
      : `Light haze, visibility ${weather.visibilityMeters}m under damp night air`;
    worldEventsOccurred.push(`Environment shift: ${weather.description}`);
  }

  // 2. NPC Schedules & Objective Progress (NPCs act independently)
  if (!updated.npcSimulations) {
    updated.npcSimulations = initNpcSimulations(updated.characters);
  }
  Object.values(updated.npcSimulations).forEach(npc => {
    npc.progressPercent += 25;
    if (npc.progressPercent >= 100) {
      const prevAction = npc.currentAction;
      npc.currentAction = npc.expectedNextAction;
      npc.progressPercent = 10;
      npc.expectedNextAction = `Proceed to secondary patrol point from ${npc.destination}`;
      worldEventsOccurred.push(`NPC Event (${npc.name}): Completed "${prevAction}" and started "${npc.currentAction}"`);
    }
  });

  // 3. World Object Degradation & Evolution
  if (!updated.objectSimulations) {
    updated.objectSimulations = initObjectSimulations(updated.objects);
  }
  Object.values(updated.objectSimulations).forEach(obj => {
    if (updated.clock!.worldTick - obj.lastEvolvedTick >= 2) {
      obj.conditionPercent = Math.max(10, obj.conditionPercent - 2);
      obj.lastEvolvedTick = updated.clock!.worldTick;
    }
  });

  // Update Global World State string
  updated.worldState.weather = weather.description;

  return { worldModel: updated, worldEventsOccurred };
}

/**
 * STEP 1: POV Tick - Filter world changes through protagonist perception.
 * Not all world changes become perception—only important, observable ones!
 */
export function advancePovTick(
  worldModel: NarrativeWorldModel,
  povCharacterId: string,
  worldEventsOccurred: string[]
): {
  worldModel: NarrativeWorldModel;
  perceivedEvents: string[];
} {
  const updated: NarrativeWorldModel = JSON.parse(JSON.stringify(worldModel));
  if (!updated.clock) {
    updated.clock = initWorldClock();
  }
  updated.clock.povTick += 1;

  const povChar = updated.characters[povCharacterId] || Object.values(updated.characters)[0];
  const povLocation = povChar?.locationId || 'citadel';
  const weather = updated.weatherSimulation || initWeatherSimulation(updated.worldState.weather);

  const perceivedEvents: string[] = [];

  // Filter world events by proximity and visibility range
  worldEventsOccurred.forEach(evt => {
    // Weather is perceived if visibility allows
    if (evt.startsWith('Environment shift:') && weather.visibilityMeters > 5) {
      perceivedEvents.push(evt);
    }
    // NPC events perceived if in same location or audible
    if (evt.startsWith('NPC Event')) {
      const npcId = Object.keys(updated.npcSimulations || {}).find(id =>
        evt.includes(updated.npcSimulations![id]?.name || '')
      );
      if (npcId) {
        const npc = updated.npcSimulations![npcId];
        if (npc.destination.toLowerCase() === povLocation.toLowerCase() || weather.visibilityMeters > 30) {
          perceivedEvents.push(`Sensed movement: ${npc.name} is ${npc.currentAction.toLowerCase()}`);
        }
      }
    }
  });

  // Default sensory observation if nothing dramatic happened
  if (perceivedEvents.length === 0) {
    perceivedEvents.push(`Cold damp air clinging to stone; distant boots scraping pavement in ${povLocation}`);
  }

  return { worldModel: updated, perceivedEvents };
}

/**
 * STEP 1: Narration Tick - Increments narration tick counter.
 * Simulation always runs before narration.
 */
export function advanceNarrationTick(worldModel: NarrativeWorldModel): NarrativeWorldModel {
  const updated: NarrativeWorldModel = JSON.parse(JSON.stringify(worldModel));
  if (!updated.clock) {
    updated.clock = initWorldClock();
  }
  updated.clock.narrationTick += 1;
  return updated;
}
