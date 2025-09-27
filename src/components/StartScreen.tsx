import React from 'react';

interface StartScreenProps {
  onStartGame: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStartGame }) => {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-600 to-purple-800 flex flex-col items-center justify-center z-50 text-white text-center">
      <div className="text-5xl md:text-6xl font-bold mb-5 drop-shadow-lg">
        🌍 EcoQuest
      </div>
      <div className="text-xl md:text-2xl mb-10 opacity-90">
        Save the Planet Adventure
      </div>
      <p className="max-w-lg mx-4 mb-8 leading-relaxed text-lg">
        Embark on an epic environmental adventure! Make crucial decisions that will determine the fate of our planet. Learn about ecology while having fun!
      </p>
      <button
        onClick={onStartGame}
        className="px-10 py-4 text-xl font-bold bg-gradient-to-r from-green-400 to-green-600 text-white border-none rounded-full cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
      >
        Start Adventure
      </button>
    </div>
  );
};