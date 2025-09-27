import React from 'react';
import { Challenge, Option } from '../types/game';

interface ChallengePanelProps {
  challenge: Challenge;
  onMakeChoice: (choice: Option) => void;
}

const getChoiceStyle = (type: string) => {
  switch (type) {
    case 'good':
      return 'bg-gradient-to-br from-green-300 to-green-600 text-white';
    case 'bad':
      return 'bg-gradient-to-br from-red-300 to-red-600 text-white';
    case 'neutral':
      return 'bg-gradient-to-br from-yellow-300 to-orange-500 text-white';
    default:
      return 'bg-gray-300 text-gray-800';
  }
};

export const ChallengePanel: React.FC<ChallengePanelProps> = ({ challenge, onMakeChoice }) => {
  return (
    <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 bg-white/95 p-6 rounded-3xl shadow-2xl max-w-2xl w-[90%] text-center animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-green-800 text-2xl mb-4 font-bold">
        {challenge.title}
      </div>
      <div className="text-gray-600 mb-5 leading-relaxed">
        {challenge.text}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
        {challenge.options.map((option, index) => (
          <button
            key={index}
            className={`p-4 border-none rounded-xl text-base font-bold cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${getChoiceStyle(option.type)}`}
            onClick={() => onMakeChoice(option)}
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
};