import React, { useEffect } from 'react';
import { Achievement as AchievementType } from '../types/game';

interface AchievementProps {
  achievement: AchievementType;
}

export const Achievement: React.FC<AchievementProps> = ({ achievement }) => {
  return (
    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-yellow-400 to-yellow-500 text-green-800 px-8 py-5 rounded-3xl text-xl font-bold shadow-2xl z-[100] animate-in zoom-in-110 duration-300 animate-out zoom-out-0 fade-out-0 duration-300 fill-mode-forwards" style={{ animationDelay: '2.7s' }}>
      {achievement.message}
    </div>
  );
};