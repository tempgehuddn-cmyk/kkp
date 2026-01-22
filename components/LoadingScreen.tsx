
import React, { useState, useEffect } from 'react';

const MESSAGES = [
  "Examining crop details...",
  "Analyzing patterns and symptoms...",
  "Searching expert pathology databases...",
  "Formulating organic solutions...",
  "Consulting agronomist knowledge base...",
  "Translating results for you..."
];

const LoadingScreen: React.FC = () => {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx((prev) => (prev + 1) % MESSAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-6">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-8 h-8 text-emerald-600" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z" />
          </svg>
        </div>
      </div>
      <div className="text-center">
        <h3 className="text-xl font-bold text-emerald-900 mb-2">Analyzing Crop...</h3>
        <p className="text-emerald-600 animate-pulse transition-opacity duration-500">
          {MESSAGES[msgIdx]}
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
