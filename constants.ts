import type { Category } from './types';
import { BrainIcon } from './components/icons/BrainIcon';
import { AtomIcon } from './components/icons/AtomIcon';
import { FilmIcon } from './components/icons/FilmIcon';
import { GlobeIcon } from './components/icons/GlobeIcon';
import { ScrollIcon } from './components/icons/ScrollIcon';
import { CalculatorIcon } from './components/icons/CalculatorIcon';
import { LightbulbIcon } from './components/icons/LightbulbIcon';


export const CATEGORIES: Category[] = [
  { id: 'riddles_logic', name: 'Riddles & Logic', description: 'Test your reasoning and deduction skills.', icon: BrainIcon },
  { id: 'science_nature', name: 'Science & Nature', description: 'From biology to astronomy, how much do you know?', icon: AtomIcon },
  { id: 'history_culture', name: 'History & Culture', description: 'Journey through time with historical trivia.', icon: ScrollIcon },
  { id: 'geography', name: 'Geography', description: 'Explore the world one question at a time.', icon: GlobeIcon },
  { id: 'math_numbers', name: 'Math & Numbers', description: 'Challenges for the numerically inclined.', icon: CalculatorIcon },
  { id: 'pop_culture', name: 'Pop Culture', description: 'Movies, music, and modern-day myths.', icon: FilmIcon },
  { id: 'general_knowledge', name: 'General Knowledge', description: 'A mix of everything you might (or might not) know.', icon: LightbulbIcon },
];

export const INITIAL_TIME = 30; // seconds
export const POINTS_CORRECT = 100;
export const HINT_COST = 50;
export const STREAK_BONUS = 25;
export const MAX_LEADERBOARD_ENTRIES = 10;
export const DAILY_CHALLENGE_LENGTH = 5;
