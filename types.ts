import type React from 'react';

export enum Screen {
  Home,
  Categories,
  Game,
  Leaderboard,
}

export type Message = {
  id: string;
  text: string;
  sender: 'user' | 'bot' | 'system';
};

export type ScoreEntry = {
  name: string;
  score: number;
  date: string;
  category: string;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
};

export type Question = {
  question: string;
  answer: string;
  explanation: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
};
