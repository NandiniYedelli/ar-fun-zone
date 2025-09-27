import React, { useEffect, useState } from 'react';

interface FloatingObjectProps {
  emoji: string;
  onCollect: () => void;
}

export const FloatingObject: React.FC<FloatingObjectProps> = ({ emoji, onCollect }) => {
  const [position] = useState({
    left: Math.random() * 80 + 10,
    top: Math.random() * 60 + 20,
    size: 30 + Math.random() * 30,
    delay: Math.random() * 3
  });
  
  const [collected, setCollected] = useState(false);

  const handleClick = () => {
    if (!collected) {
      setCollected(true);
      onCollect();
    }
  };

  return (
    <div
      className={`absolute cursor-pointer pointer-events-auto transition-all duration-300 hover:scale-125 ${
        collected ? 'scale-0 opacity-0' : 'animate-bounce'
      }`}
      style={{
        left: `${position.left}%`,
        top: `${position.top}%`,
        fontSize: `${position.size}px`,
        animationDelay: `${position.delay}s`,
        animationDuration: '3s'
      }}
      onClick={handleClick}
    >
      {emoji}
    </div>
  );
};