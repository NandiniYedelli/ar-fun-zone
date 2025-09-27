import React from 'react';

interface ProgressBarProps {
  progress: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  return (
    <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 w-72 h-4 bg-white/30 rounded-full overflow-hidden">
      <div 
        className="h-full bg-gradient-to-r from-green-300 to-green-600 transition-all duration-500 rounded-full"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};