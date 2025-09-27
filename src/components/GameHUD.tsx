import React from 'react';

interface GameHUDProps {
  planetHealth: number;
  ecoScore: number;
  maxEcoScore: number;
  level: number;
}

export const GameHUD: React.FC<GameHUDProps> = ({ 
  planetHealth, 
  ecoScore, 
  maxEcoScore, 
  level 
}) => {
  return (
    <div className="absolute top-5 left-5 right-5 z-50 flex justify-between items-center">
      <div className="bg-white/90 p-4 rounded-2xl shadow-lg">
        <div className="mb-1 font-bold text-green-800">
          Planet Health: {planetHealth}%
        </div>
        <div className="w-36 h-2.5 bg-gray-300 rounded-full overflow-hidden mb-3">
          <div 
            className="h-full bg-gradient-to-r from-red-400 to-teal-400 transition-all duration-300"
            style={{ width: `${planetHealth}%` }}
          />
        </div>
        <div className="mb-1 font-bold text-green-800">
          Eco Score: {ecoScore}
        </div>
        <div className="w-36 h-2.5 bg-gray-300 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-green-300 to-green-600 transition-all duration-300"
            style={{ width: `${(ecoScore / maxEcoScore) * 100}%` }}
          />
        </div>
      </div>
      <div className="bg-white/90 p-4 rounded-full text-2xl font-bold text-green-800 shadow-lg">
        {level}
      </div>
    </div>
  );
};