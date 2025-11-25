import React, { useState } from 'react';
import { Search, Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { findMatches } from '../services/geminiService';
import { Post, AiMatchResult } from '../types';

interface AiSearchProps {
  allPosts: Post[];
  onResultsFound: (results: AiMatchResult[]) => void;
}

export const AiSearch: React.FC<AiSearchProps> = ({ allPosts, onResultsFound }) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    try {
      const results = await findMatches(query, allPosts);
      onResultsFound(results);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 mb-8">
      <form onSubmit={handleSearch} className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
        <div className="relative bg-white rounded-xl shadow-xl flex items-center p-2 ring-1 ring-gray-200 focus-within:ring-2 focus-within:ring-purple-500">
            <div className="p-2 text-purple-600">
                {isSearching ? <Loader2 className="animate-spin" /> : <Sparkles />}
            </div>
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Describe what you need... (e.g., 'I need a tow truck')"
                className="flex-1 p-2 outline-none text-gray-700 bg-transparent placeholder-gray-400"
            />
            <button 
                type="submit"
                disabled={isSearching}
                className="bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
            >
                <ArrowRight size={20} />
            </button>
        </div>
      </form>
    </div>
  );
};