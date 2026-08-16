import { StorySeed } from '../types';

export interface StoryPreset {
  id: string;
  name: string;
  tagline: string;
  genre: string;
  seed: StorySeed;
}

export const STORY_PRESETS: StoryPreset[] = [
  {
    id: 'six-spiritual-hearts',
    name: 'Six Spiritual Hearts (Original Murim / Slow-Burn BL)',
    tagline: 'Transmigrated into Murim without qi or martial arts, Seo Haneul survives through six mutated soul hearts and a slow-burn BL partnership with Baek Yul.',
    genre: 'Original Murim • Martial Arts Fantasy • Mystery • Slice of Life • Slow-Burn BL Romance',
    seed: {
      title: 'Six Spiritual Hearts',
      genre: 'Original Murim • Martial Arts Fantasy • Slow-Burn BL',
      sourceInspiration: 'Original Murim Lore, Transmigration, Soul Mutation, Daoist Vitality Alchemy, Slow-Burn BL',
      targetAudience: 'YA / New Adult readers who love character-driven Murim fantasy, slow-burn BL romance (strictly male/male romance, straight romance strictly prohibited), non-overpowered weak-to-clever protagonists, and high-stakes finite life mechanics',
      readerExpectations: 'Third-person limited multiple POVs (primarily Seo Haneul), past tense, natural dialogue, zero qi/martial arts cheat, measurable sacrifices, deep BL dynamics with Baek Yul, and rich slice-of-life',
      storyPremise: 'Unable to cultivate qi or learn martial arts, transmigrator Seo Haneul (formerly Aarav Sharma, age 19) must build a life in an original Murim world while uncovering the mystery of his Six Spiritual Hearts—knowing that if he ever exhausts every remaining life before another heart spontaneously regenerates during peaceful non-combat activity (10% chance per instance), his next death will be permanent.',
      centralQuestion: 'If every remaining life could be counted, how would you choose to spend them? Can a man who cannot become the strongest learn how to make every life worth living?',
      emotionalPromise: 'Deep emotional resonance, tender slow-burn BL romance with Baek Yul (strictly BL romance, straight romance strictly prohibited), high suspense during life consumption or heart loss, and poignant slice-of-life moments.',
      coreConflict: 'Haneul must hide his six spiritual hearts from greedy sects and political factions, while balancing the terrifying price of life consumption when defending his companion Baek Yul.',
      themeKeywords: ['Finite Life', 'Mortality & Immortality', 'Strength Beyond Martial Power', 'Slow-Burn BL Romance', 'Identity & Belonging', 'Chosen Family', 'Ordinary Life in Murim']
    }
  }
];


