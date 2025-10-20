
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import HomeScreen from './components/HomeScreen';
import CategoriesScreen from './components/CategoriesScreen';
import GameScreen from './components/GameScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import { useTheme } from './hooks/useTheme';
import type { Category } from './types';
import { Screen } from './types';
import { CATEGORIES } from './constants';

const App: React.FC = () => {
  const [theme, toggleTheme] = useTheme();
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Home);
  const [selectedCategory, setSelectedCategory] = useState<Category>(CATEGORIES[0]);

  const handleSelectCategory = useCallback((category: Category) => {
    setSelectedCategory(category);
    setCurrentScreen(Screen.Game);
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.Categories:
        return <CategoriesScreen onSelectCategory={handleSelectCategory} onBack={() => setCurrentScreen(Screen.Home)} />;
      case Screen.Game:
        return <GameScreen category={selectedCategory} onEndGame={() => setCurrentScreen(Screen.Home)} />;
      case Screen.Leaderboard:
        return <LeaderboardScreen onBack={() => setCurrentScreen(Screen.Home)} />;
      case Screen.Home:
      default:
        return <HomeScreen setScreen={setCurrentScreen} />;
    }
  };

  return (
    <div className={`min-h-screen font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300 ${theme}`}>
      <div className="bg-gray-100 dark:bg-gray-900 min-h-screen">
        <Header theme={theme} toggleTheme={toggleTheme} />
        <main className="container mx-auto p-4 md:p-6">
          {renderScreen()}
        </main>
      </div>
    </div>
  );
};

export default App;
