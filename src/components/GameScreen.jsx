import { useEffect } from 'react';
import { THEMES, DIFFICULTIES } from '../data/themes';
import { useGameLogic } from '../hooks/useGameLogic';
import { playWinSound } from '../utils/audio';
import GameBoard from './GameBoard';
import GameHeader from './GameHeader';
import GameOver from './GameOver';
import '../App.css';

export default function GameScreen({ themeId, difficultyId, onHome }) {
  const theme = THEMES[themeId];
  const difficulty = DIFFICULTIES[difficultyId];

  const {
    cards,
    matchedPairs,
    steps,
    isLocked,
    gameOver,
    elapsedTime,
    initGame,
    handleCardClick,
    calculateScore,
    stopTimer,
  } = useGameLogic(themeId, difficultyId);

  useEffect(() => {
    if (gameOver) {
      playWinSound();
    }
  }, [gameOver]);

  const handleRestart = () => {
    initGame();
  };

  return (
    <div
      className="app app--game"
      style={{ background: theme.background.replace('135deg', '160deg') }}
    >
      <GameHeader
        theme={theme}
        difficulty={difficulty}
        elapsedTime={elapsedTime}
        steps={steps}
        matchedPairs={matchedPairs}
        onRestart={onHome}
      />
      <GameBoard
        cards={cards}
        theme={theme}
        difficulty={difficulty}
        onCardClick={handleCardClick}
        isLocked={isLocked}
      />
      {gameOver && (
        <GameOver
          theme={theme}
          difficulty={difficulty}
          elapsedTime={elapsedTime}
          steps={steps}
          score={calculateScore()}
          onRestart={handleRestart}
          onHome={onHome}
        />
      )}
    </div>
  );
}
