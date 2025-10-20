
import React from 'react';
import { CATEGORIES } from '../constants';
import type { Category } from '../types';

interface CategoriesScreenProps {
  onSelectCategory: (category: Category) => void;
  onBack: () => void;
}

const CategoriesScreen: React.FC<CategoriesScreenProps> = ({ onSelectCategory, onBack }) => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-1 text-gray-900 dark:text-white">Choose Your Challenge</h2>
      <p className="mb-8 text-gray-600 dark:text-gray-400">Select a category to begin.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category)}
            className="group bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left focus:outline-none focus:ring-4 focus:ring-primary-400 dark:focus:ring-primary-600"
          >
            <div className="flex items-center gap-4">
              <category.icon className="h-10 w-10 text-primary-500 group-hover:text-primary-600 transition-colors" />
              <div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white">{category.name}</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-1">{category.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
       <button 
        onClick={onBack}
        className="mt-8 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
      >
        Back to Home
      </button>
    </div>
  );
};

export default CategoriesScreen;
