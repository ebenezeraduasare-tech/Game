
import React from 'react';
// Fix: Use a value import for 'Screen' as it is used as a value (enum).
import { Screen } from '../types';
import { BrainIcon } from './icons/BrainIcon';

interface HomeScreenProps {
  setScreen: (screen: Screen) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ setScreen }) => {
    // Fix: Removed erroneous and unused variable declaration.
  return (
    <div className="flex flex-col items-center justify-center text-center py-10">
      <BrainIcon className="h-24 w-24 text-primary-500 animate-pulse" />
      <h1 className="text-4xl md:text-5xl font-extrabold mt-4 text-gray-900 dark:text-white">Welcome to MindSprint</h1>
      <p className="mt-2 text-lg text-gray-600 dark:text-gray-400 max-w-xl">
        The ultimate text-based challenge for your brain. Tackle puzzles, riddles, and trivia powered by AI.
      </p>
      <div className="mt-8 space-y-4 w-full max-w-xs">
        <button
          onClick={() => setScreen(Screen.Categories)}
          className="w-full bg-primary-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-primary-700 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-primary-300"
        >
          Play Game
        </button>
        <button
          onClick={() => setScreen(Screen.Leaderboard)}
          className="w-full bg-gray-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-gray-800 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gray-400"
        >
          Leaderboard
        </button>
        <button
          onClick={() => alert("Daily Challenge is coming soon!")}
          className="w-full bg-gray-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-gray-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gray-300 opacity-70 cursor-not-allowed"
        >
          Daily Challenge
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;
