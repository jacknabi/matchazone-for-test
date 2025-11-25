import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white pb-4 pt-8 px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
        Personal <span className="text-purple-600">Google</span>
      </h1>
      
      <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg mx-auto max-w-4xl p-6 text-white transform transition-transform hover:scale-[1.01]">
        <div className="relative z-10">
            <p className="text-lg md:text-xl font-medium italic leading-relaxed opacity-95">
            “we connect people, needs, and opportunities — instantly and intelligently.”
            </p>
        </div>
        {/* Decorative background circles */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-white opacity-10 rounded-full"></div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white opacity-10 rounded-full"></div>
      </div>
    </header>
  );
};