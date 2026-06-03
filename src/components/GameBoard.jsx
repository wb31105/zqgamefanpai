import Card from './Card';
import './GameBoard.css';

export default function GameBoard({ cards, theme, difficulty, onCardClick, isLocked }) {
  return (
    <div
      className="game-board"
      style={{
        gridTemplateColumns: `repeat(${difficulty.cols}, 1fr)`,
      }}
    >
      {cards.map((card) => (
        <Card
          key={card.uid}
          card={card}
          theme={theme}
          onClick={onCardClick}
          disabled={isLocked}
        />
      ))}
    </div>
  );
}
