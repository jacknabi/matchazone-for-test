import React from 'react';
import { CATEGORIES } from '../constants';

interface CategoryFilterProps {
  selectedCategory: string | null;
  onSelect: (id: string | null) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onSelect }) => {
  return (
    <div className="w-full overflow-x-auto py-4 px-2 no-scrollbar bg-white/50 backdrop-blur-sm sticky top-0 z-40 md:relative md:top-auto">
      <div className="flex flex-wrap justify-center gap-2 max-w-6xl mx-auto">
        <button
            onClick={() => onSelect(null)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 shadow-sm
              ${!selectedCategory 
                ? 'bg-gray-800 text-white ring-2 ring-gray-800 ring-offset-2' 
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(selectedCategory === cat.id ? null : cat.id)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 shadow-sm whitespace-nowrap
              ${selectedCategory === cat.id 
                ? 'bg-orange-500 text-white ring-2 ring-orange-500 ring-offset-2 transform scale-105' 
                : 'bg-orange-100 text-orange-800 border border-orange-200 hover:bg-orange-200 hover:shadow-md'}`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
};