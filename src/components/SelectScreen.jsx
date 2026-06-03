import { useState } from 'react';
import { THEMES, DIFFICULTIES } from '../data/themes';
import './SelectScreen.css';

export default function SelectScreen({ onStart }) {
  const themeKeys = Object.keys(THEMES);
  const [selectedTheme, setSelectedTheme] = useState(themeKeys[0]);
  const [selectedDifficulty, setSelectedDifficulty] = useState('medium');

  const handleStart = () => {
    if (selectedTheme && selectedDifficulty) {
      onStart(selectedTheme, selectedDifficulty);
    }
  };

  const handleThemeSelect = (themeId) => {
    setSelectedTheme(themeId);
  };

  return (
    <div className="select-screen">
      <div className="select-screen__bg-decor">
        <span className="decor decor--1">🃏</span>
        <span className="decor decor--2">✨</span>
        <span className="decor decor--3">🎈</span>
        <span className="decor decor--4">⭐</span>
        <span className="decor decor--5">🎯</span>
        <span className="decor decor--6">🎪</span>
        <span className="decor decor--7">🌈</span>
      </div>

      <div className="select-screen__hero">
        <h1 className="select-screen__title">
          <span className="title-emoji">🃏</span>
          记忆翻牌
        </h1>
        <p className="select-screen__subtitle">✨ 翻开卡牌，找到所有配对！✨</p>
      </div>

      <div className="select-screen__step">
        <div className="select-screen__step-title">
          <span className="step-num">1</span>
          选择主题
        </div>
        <div className="select-screen__themes">
          {Object.values(THEMES).map((theme) => (
            <button
              key={theme.id}
              className={`theme-card ${selectedTheme === theme.id ? 'theme-card--active' : ''}`}
              onClick={() => handleThemeSelect(theme.id)}
            >
              <div
                className="theme-card__bg"
                style={{ background: theme.background }}
              />
              <div className="theme-card__content">
                <span className="theme-card__icon">{theme.icon}</span>
                <span className="theme-card__name">{theme.name}</span>
              </div>
              {selectedTheme === theme.id && (
                <div className="theme-card__check">✓</div>
              )}
            </button>
          ))}
        </div>
      </div>

      {selectedTheme && (
        <div className="select-screen__step select-screen__step--show">
          <div className="select-screen__step-title">
            <span className="step-num">2</span>
            选择难度
          </div>
          <div className="select-screen__difficulties">
            {Object.values(DIFFICULTIES).map((diff) => (
              <button
                key={diff.id}
                className={`diff-card ${selectedDifficulty === diff.id ? 'diff-card--active' : ''}`}
                style={{ '--accent': THEMES[selectedTheme].accentColor }}
                onClick={() => setSelectedDifficulty(diff.id)}
              >
                <div className="diff-card__icon">{diff.icon}</div>
                <div className="diff-card__name">{diff.name}</div>
                <div className="diff-card__grid">
                  {diff.cols}×{diff.rows}
                  <span className="diff-card__pairs">· {diff.pairs}对</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedTheme && selectedDifficulty && (
        <button
          className="start-btn"
          style={{ background: THEMES[selectedTheme].background }}
          onClick={handleStart}
        >
          <span className="start-btn__icon">🎮</span>
          开始游戏
          <span className="start-btn__arrow">→</span>
        </button>
      )}
    </div>
  );
}
