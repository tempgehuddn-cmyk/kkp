
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-emerald-700 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
            <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
          </svg>
          <h1 className="text-2xl font-bold tracking-tight">AgriGuard AI</h1>
        </div>
        <div className="hidden md:block">
          <span className="text-emerald-100 text-sm italic">Smart Farming, Better Harvest</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
