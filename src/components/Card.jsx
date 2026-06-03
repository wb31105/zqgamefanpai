import { playFlipSound } from '../utils/audio';
import './Card.css';

export default function Card({ card, theme, onClick, disabled }) {
  const handleClick = () => {
    if (disabled || card.isFlipped || card.isMatched) return;
    playFlipSound();
    onClick(card.uid);
  };

  const isRevealed = card.isFlipped || card.isMatched;

  return (
    <div
      className={`card ${isRevealed ? 'card--flipped' : ''} ${card.isMatched ? 'card--matched' : ''}`}
      onClick={handleClick}
    >
      <div className="card__inner">
        <div
          className="card__face card__face--back"
          style={{ backgroundColor: theme.cardBackColor }}
        >
          <span className="card__back-icon">?</span>
        </div>
        <div className="card__face card__face--front">
          {card.color && (
            <span
              className="card__color-dot"
              style={{ backgroundColor: card.color }}
            />
          )}
          <span className="card__emoji">{card.emoji}</span>
          <span className="card__label">{card.display}</span>
        </div>
      </div>
    </div>
  );
}
