import { useRef, useCallback } from 'react';
import html2canvas from 'html2canvas';
import { formatTime } from '../utils/audio';
import './GameOver.css';

export default function GameOver({ theme, difficulty, elapsedTime, steps, score, onRestart, onHome }) {
  const posterRef = useRef(null);

  const handleDownload = useCallback(async () => {
    if (!posterRef.current) return;
    try {
      const canvas = await html2canvas(posterRef.current, {
        scale: 2,
        backgroundColor: null,
        useCORS: true,
      });
      const link = document.createElement('a');
      link.download = `记忆翻牌-${theme.name}-${difficulty.name}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (e) {
      console.error('Poster generation failed', e);
    }
  }, [theme, difficulty]);

  const accuracy = Math.round((difficulty.pairs / steps) * 100);
  const stars = accuracy >= 90 ? '⭐⭐⭐' : accuracy >= 60 ? '⭐⭐' : '⭐';

  return (
    <div className="gameover-overlay">
      <div className="gameover-modal">
        <div className="gameover-poster" ref={posterRef} style={{ background: theme.background }}>
          <div className="gameover-poster__inner">
            <div className="gameover-poster__badge">🎉 恭喜通关</div>
            <div className="gameover-poster__theme-row">
              <span className="gameover-poster__theme-icon">{theme.icon}</span>
              <span className="gameover-poster__theme-label">{theme.name}</span>
              <span className="gameover-poster__diff-label">{difficulty.icon} {difficulty.name}</span>
            </div>
            <div className="gameover-poster__stars">{stars}</div>
            <div className="gameover-poster__score">
              <span className="gameover-poster__score-number">{score}</span>
              <span className="gameover-poster__score-label">总分</span>
            </div>
            <div className="gameover-poster__stats">
              <div className="gameover-poster__stat">
                <span className="gameover-poster__stat-value">{formatTime(elapsedTime)}</span>
                <span className="gameover-poster__stat-label">用时</span>
              </div>
              <div className="gameover-poster__stat">
                <span className="gameover-poster__stat-value">{steps}</span>
                <span className="gameover-poster__stat-label">步数</span>
              </div>
              <div className="gameover-poster__stat">
                <span className="gameover-poster__stat-value">{accuracy}%</span>
                <span className="gameover-poster__stat-label">准确率</span>
              </div>
            </div>
            <div className="gameover-poster__footer">🃏 记忆翻牌</div>
          </div>
        </div>

        <div className="gameover-actions">
          <button className="gameover-btn gameover-btn--download" onClick={handleDownload}>
            📥 下载海报
          </button>
          <button className="gameover-btn gameover-btn--restart" onClick={onRestart}>
            🔄 再来一局
          </button>
          <button className="gameover-btn gameover-btn--home" onClick={onHome}>
            🏠 返回首页
          </button>
        </div>
      </div>
    </div>
  );
}
