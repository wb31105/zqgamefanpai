import { formatTime } from '../utils/audio';
import './GameHeader.css';

export default function GameHeader({ theme, difficulty, elapsedTime, steps, matchedPairs, onRestart }) {
  const pairs = difficulty.pairs;
  const progress = Math.round((matchedPairs / pairs) * 100);

  return (
    <div className="game-header">
      <div className="game-header__top">
        <button className="game-header__back" onClick={onRestart} title="返回">
          ← 返回
        </button>
        <div className="game-header__theme-info">
          <span className="game-header__theme-icon">{theme.icon}</span>
          <span className="game-header__theme-name">{theme.name}</span>
          <span className="game-header__diff-badge">{difficulty.icon} {difficulty.name}</span>
        </div>
      </div>
      <div className="game-header__stats">
        <div className="game-header__stat">
          <span className="game-header__stat-icon">⏱️</span>
          <span className="game-header__stat-value">{formatTime(elapsedTime)}</span>
          <span className="game-header__stat-label">时间</span>
        </div>
        <div className="game-header__stat">
          <span className="game-header__stat-icon">👆</span>
          <span className="game-header__stat-value">{steps}</span>
          <span className="game-header__stat-label">步数</span>
        </div>
        <div className="game-header__stat">
          <span className="game-header__stat-icon">✅</span>
          <span className="game-header__stat-value">{matchedPairs}/{pairs}</span>
          <span className="game-header__stat-label">配对</span>
        </div>
      </div>
      <div className="game-header__progress-bar">
        <div
          className="game-header__progress-fill"
          style={{ width: `${progress}%`, background: theme.accentColor }}
        />
      </div>
    </div>
  );
}
