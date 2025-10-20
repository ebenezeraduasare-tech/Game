
import React, { useState, useEffect } from 'react';
import type { ScoreEntry } from '../types';

interface LeaderboardScreenProps {
  onBack: () => void;
}

const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ onBack }) => {
  const [scores, setScores] = useState<ScoreEntry[]>([]);

  useEffect(() => {
    const loadedScores = JSON.parse(localStorage.getItem('mindSprintLeaderboard') || '[]') as ScoreEntry[];
    setScores(loadedScores);
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-white">Leaderboard</h2>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {scores.length > 0 ? (
            scores.map((score, index) => (
              <li key={index} className="p-4 flex justify-between items-center">
                <div className="flex items-center">
                  <span className={`font-bold w-8 text-center text-lg ${index < 3 ? 'text-primary-500' : 'text-gray-500 dark:text-gray-400'}`}>{index + 1}</span>
                  <div className="ml-4">
                    <p className="font-semibold text-gray-800 dark:text-white">{score.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{score.category} - {new Date(score.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className="font-bold text-xl text-primary-600 dark:text-primary-400">{score.score}</span>
              </li>
            ))
          ) : (
            <p className="p-6 text-center text-gray-500 dark:text-gray-400">No scores yet. Be the first!</p>
          )}
        </ul>
      </div>
      <div className="text-center mt-6">
        <button onClick={onBack} className="bg-primary-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-700 transition">
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default LeaderboardScreen;
