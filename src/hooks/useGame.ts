import { useState, useCallback } from 'react';
import { GameState, Achievement, Option, SceneType } from '../types/game';
import { challenges } from '../data/challenges';

const initialGameState: GameState = {
  level: 1,
  planetHealth: 100,
  ecoScore: 0,
  currentScene: 'forest',
  challengeIndex: 0,
  gameStarted: false,
  gameOver: false,
  showChallenge: false,
};

export const useGame = () => {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  const maxEcoScore = 1000;

  const startGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      gameStarted: true,
      showChallenge: true
    }));
  }, []);

  const makeChoice = useCallback((choice: Option) => {
    setGameState(prev => {
      const newHealth = Math.max(0, Math.min(100, prev.planetHealth + choice.health));
      const newScore = Math.max(0, prev.ecoScore + choice.score);
      
      return {
        ...prev,
        planetHealth: newHealth,
        ecoScore: newScore,
        showChallenge: false
      };
    });

    // Show achievement
    let message = '';
    if (choice.type === 'good') {
      message = `Great choice! +${choice.score} eco points!`;
    } else if (choice.type === 'bad') {
      message = 'Poor choice. Planet health decreased.';
    } else {
      message = 'Okay choice. Could be better!';
    }
    
    showAchievement(message);

    // Check game over conditions or continue
    setTimeout(() => {
      setGameState(prev => {
        if (prev.planetHealth <= 0) {
          return { ...prev, gameOver: true };
        }
        
        const nextChallengeIndex = prev.challengeIndex + 1;
        if (nextChallengeIndex >= challenges.length) {
          return { ...prev, gameOver: true };
        }

        const nextChallenge = challenges[nextChallengeIndex];
        const needsSceneChange = nextChallenge.scene !== prev.currentScene;
        
        return {
          ...prev,
          challengeIndex: nextChallengeIndex,
          currentScene: nextChallenge.scene,
          level: needsSceneChange ? prev.level + 1 : prev.level,
          showChallenge: true
        };
      });
    }, 2000);
  }, []);

  const collectObject = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      ecoScore: prev.ecoScore + 5
    }));
    showAchievement('Found eco-object! +5 points');
  }, []);

  const showAchievement = useCallback((message: string) => {
    const achievement: Achievement = {
      id: Date.now().toString(),
      message,
      timestamp: Date.now()
    };
    
    setAchievements(prev => [...prev, achievement]);
    
    // Remove achievement after 3 seconds
    setTimeout(() => {
      setAchievements(prev => prev.filter(a => a.id !== achievement.id));
    }, 3000);
  }, []);

  const resetGame = useCallback(() => {
    setGameState(initialGameState);
    setAchievements([]);
  }, []);

  const getCurrentChallenge = () => {
    return challenges[gameState.challengeIndex];
  };

  const getProgress = () => {
    return (gameState.challengeIndex / challenges.length) * 100;
  };

  const getFinalMessage = () => {
    if (gameState.planetHealth <= 0) {
      return '🚨 GAME OVER! Planet Earth has died. Try again to save our world!';
    }
    
    if (gameState.ecoScore >= 800 && gameState.planetHealth >= 80) {
      return '🎉 AMAZING! You saved the planet! Eco-Hero status achieved!';
    } else if (gameState.ecoScore >= 500 && gameState.planetHealth >= 60) {
      return '👍 Good job! You made a positive impact on the environment!';
    } else if (gameState.ecoScore >= 200) {
      return '🤔 Not bad, but Earth needs more help. Try again for a better score!';
    } else {
      return '😔 Earth is struggling. Learn more and try again to save our planet!';
    }
  };

  return {
    gameState,
    achievements,
    maxEcoScore,
    startGame,
    makeChoice,
    collectObject,
    resetGame,
    getCurrentChallenge,
    getProgress,
    getFinalMessage
  };
};