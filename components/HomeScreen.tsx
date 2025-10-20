import React from 'react';
import { Screen } from '../types';
import { BrainIcon } from './icons/BrainIcon';

interface HomeScreenProps {
  onSetScreen: (screen: Screen) => void;
  onStartDailyChallenge: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onSetScreen, onStartDailyChallenge }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-10">
      <BrainIcon className="h-24 w-24 text-primary-500 animate-pulse" />
      <h1 className="text-4xl md:text-5xl font-extrabold mt-4 text-gray-900 dark:text-white">Welcome to MindSprint</h1>
      <p className="mt-2 text-lg text-gray-600 dark:text-gray-400 max-w-xl">
        The ultimate text-based challenge- tackle puzzles, riddles, and trivia. Test your wits, laugh at your guesses, and keep your brain buzzing — the text game that makes you go ‘aha!’ (and sometimes ‘oh no!’)
      </p>
      <div className="mt-8 space-y-4 w-full max-w-xs">
        <button
          onClick={() => onSetScreen(Screen.Categories)}
          className="w-full bg-primary-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-primary-700 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-primary-300"
        >
          Play Game
        </button>
        <button
          onClick={onStartDailyChallenge}
          className="w-full bg-yellow-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-yellow-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-yellow-300"
        >
          Daily Challenge
        </button>
        <button
          onClick={() => onSetScreen(Screen.Leaderboard)}
          className="w-full bg-gray-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-gray-800 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gray-400"
        >
          Leaderboard
        </button>
      </div>
      <div className="mt-16 text-sm text-gray-500 dark:text-gray-400">
        <p>Created by Ebenezer Asare</p>
      </div>
    </div>
  );
};

export default HomeScreen;