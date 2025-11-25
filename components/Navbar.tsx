import React from 'react';
import { User, Search, Home, Users } from 'lucide-react';

interface NavbarProps {
  setView: (view: 'home' | 'profile' | 'search' | 'connections') => void;
  activeView: string;
}

export const Navbar: React.FC<NavbarProps> = ({ setView, activeView }) => {
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 py-3 px-4 z-50 flex justify-around items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:sticky md:top-0 md:border-b md:border-t-0 md:h-16 md:shadow-sm">
      <button 
        onClick={() => setView('home')}
        className={`flex flex-col items-center space-y-1 w-16 ${activeView === 'home' ? 'text-purple-600' : 'text-gray-500 hover:text-purple-400'}`}
      >
        <Home size={24} />
        <span className="text-[10px] font-medium">Home</span>
      </button>

      <button 
        onClick={() => setView('search')}
        className={`flex flex-col items-center space-y-1 w-16 ${activeView === 'search' ? 'text-purple-600' : 'text-gray-500 hover:text-purple-400'}`}
      >
         <Search size={24} />
        <span className="text-[10px] font-medium">Find</span>
      </button>

      <button 
        onClick={() => setView('connections')}
        className={`flex flex-col items-center space-y-1 w-16 ${activeView === 'connections' ? 'text-purple-600' : 'text-gray-500 hover:text-purple-400'}`}
      >
        <Users size={24} />
        <span className="text-[10px] font-medium">Network</span>
      </button>

      <button 
        onClick={() => setView('profile')}
        className={`flex flex-col items-center space-y-1 w-16 ${activeView === 'profile' ? 'text-purple-600' : 'text-gray-500 hover:text-purple-400'}`}
      >
        <User size={24} />
        <span className="text-[10px] font-medium">Me</span>
      </button>
    </nav>
  );
};