
import type { Category } from './types';
import { BrainIcon } from './components/icons/BrainIcon';
import { AtomIcon } from './components/icons/AtomIcon';
import { FilmIcon } from './components/icons/FilmIcon';
import { GlobeIcon } from './components/icons/GlobeIcon';
import { PuzzleIcon } from './components/icons/PuzzleIcon';


export const CATEGORIES: Category[] = [
  { id: 'logic', name: 'Logic Puzzles', description: 'Test your reasoning and deduction skills.', icon: BrainIcon },
  { id: 'wordplay', name: 'Wordplay', description: 'Riddles and challenges for the linguistically inclined.', icon: PuzzleIcon },
  { id: 'science', name: 'Science', description: 'From biology to astronomy, how much do you know?', icon: AtomIcon },
  { id: 'history', name: 'History', description: 'Journey through time with historical trivia.', icon: GlobeIcon },
  { id: 'pop_culture', name: 'Pop Culture', description: 'Movies, music, and modern-day myths.', icon: FilmIcon },
];

export const INITIAL_TIME = 30; // seconds
export const POINTS_CORRECT = 100;
export const HINT_COST = 50;
export const STREAK_BONUS = 25;
export const MAX_LEADERBOARD_ENTRIES = 10;
