import { useState, useEffect } from 'react';
import { THEMES, DIFFICULTIES } from './data/themes';
import { playWinSound } from './utils/audio';
import GameScreen from './components/GameScreen';
import SelectScreen from './components/SelectScreen';
import './App.css';

export default function App() {
  const [screen, setScreen] = useState('select');
  const [themeId, setThemeId] = useState('animals');
  const [difficultyId, setDifficultyId] = useState('easy');
  const [gameKey, setGameKey] = useState(0);

  const handleStart = (tId, dId) => {
    setThemeId(tId);
    setDifficultyId(dId);
    setGameKey((k) => k + 1);
    setScreen('game');
  };

  const handleHome = () => {
    setScreen('select');
  };

  if (screen === 'select') {
    return (
      <div className="app app--select">
        <SelectScreen onStart={handleStart} />
      </div>
    );
  }

  return (
    <GameScreen
      key={gameKey}
      themeId={themeId}
      difficultyId={difficultyId}
      onHome={handleHome}
    />
  );
}
