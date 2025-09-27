import React, { useEffect, useState } from 'react';
import { SceneType } from '../types/game';
import { sceneObjects } from '../data/sceneObjects';
import { FloatingObject } from './FloatingObject';

interface GameSceneProps {
  scene: SceneType;
  onCollectObject: () => void;
}

const sceneBackgrounds = {
  forest: 'bg-gradient-to-b from-sky-300 via-green-300 to-green-600',
  ocean: 'bg-gradient-to-b from-sky-300 via-blue-500 to-blue-900',
  city: 'bg-gradient-to-b from-pink-300 via-orange-400 to-gray-500',
  arctic: 'bg-gradient-to-b from-blue-100 via-sky-300 to-white'
};

export const GameScene: React.FC<GameSceneProps> = ({ scene, onCollectObject }) => {
  const [objects, setObjects] = useState<Array<{ id: string; emoji: string }>>([]);

  useEffect(() => {
    // Generate new floating objects when scene changes
    const newObjects = [];
    for (let i = 0; i < 5; i++) {
      const sceneEmojis = sceneObjects[scene];
      newObjects.push({
        id: `${scene}-${i}-${Date.now()}`,
        emoji: sceneEmojis[Math.floor(Math.random() * sceneEmojis.length)]
      });
    }
    setObjects(newObjects);
  }, [scene]);

  const handleObjectCollect = (objectId: string) => {
    setObjects(prev => prev.filter(obj => obj.id !== objectId));
    onCollectObject();
  };

  return (
    <div className={`absolute inset-0 ${sceneBackgrounds[scene]} transition-all duration-800 flex items-center justify-center`}>
      <div className="absolute inset-0 pointer-events-none">
        {objects.map(obj => (
          <FloatingObject
            key={obj.id}
            emoji={obj.emoji}
            onCollect={() => handleObjectCollect(obj.id)}
          />
        ))}
      </div>
    </div>
  );
};