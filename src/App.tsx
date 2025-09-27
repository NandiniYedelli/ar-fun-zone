import React, { useEffect } from 'react';
import { useGame } from './hooks/useGame';
import { StartScreen } from './components/StartScreen';
import { GameHUD } from './components/GameHUD';
import { GameScene } from './components/GameScene';
import { ChallengePanel } from './components/ChallengePanel';
import { ProgressBar } from './components/ProgressBar';
import { Achievement } from './components/Achievement';
import { RippleEffect } from './components/RippleEffect';

function App() {
  const {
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
  } = useGame();

  // Handle game over state
  useEffect(() => {
    if (gameState.gameOver) {
      const message = getFinalMessage();
      setTimeout(() => {
        alert(message);
        resetGame();
      }, 1000);
    }
  }, [gameState.gameOver, getFinalMessage, resetGame]);

  // Update document title
  useEffect(() => {
    document.title = 'EcoQuest: Save the Planet Adventure';
  }, []);

  return (
    <RippleEffect>
      <div className="relative w-screen h-screen overflow-hidden">
        {/* Start Screen */}
        {!gameState.gameStarted && (
          <StartScreen onStartGame={startGame} />
        )}

        {/* Game Content */}
        {gameState.gameStarted && (
          <>
            {/* HUD */}
            <GameHUD
              planetHealth={gameState.planetHealth}
              ecoScore={gameState.ecoScore}
              maxEcoScore={maxEcoScore}
              level={gameState.level}
            />

            {/* Game Scene */}
            <GameScene
              scene={gameState.currentScene}
              onCollectObject={collectObject}
            />

            {/* Progress Bar */}
            <ProgressBar progress={getProgress()} />

            {/* Challenge Panel */}
            {gameState.showChallenge && getCurrentChallenge() && (
              <ChallengePanel
                challenge={getCurrentChallenge()}
                onMakeChoice={makeChoice}
              />
            )}
          </>
        )}

        {/* Achievements */}
        {achievements.map(achievement => (
          <Achievement key={achievement.id} achievement={achievement} />
        ))}
      </div>
    </RippleEffect>
  );
}

export default App;