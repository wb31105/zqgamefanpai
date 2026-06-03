import { useCallback, useRef, useState } from 'react';
import { DIFFICULTIES, generateCards } from '../data/themes';
import { playMatchSound, playMismatchSound } from '../utils/audio';

export function useGameLogic(themeId, difficultyId) {
  const [cards, setCards] = useState(() => generateCards(themeId, difficultyId));
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [steps, setSteps] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const timerRef = useRef(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) return;
    const startTime = Date.now();
    timerRef.current = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
    }, 100);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const initGame = useCallback(() => {
    stopTimer();
    const newCards = generateCards(themeId, difficultyId);
    setCards(newCards);
    setFlippedCards([]);
    setMatchedPairs(0);
    setSteps(0);
    setIsLocked(false);
    setGameStarted(false);
    setGameOver(false);
    setElapsedTime(0);
  }, [themeId, difficultyId, stopTimer]);

  const handleCardClick = useCallback(
    (uid) => {
      if (isLocked) return;
      const card = cards.find((c) => c.uid === uid);
      if (!card || card.isFlipped || card.isMatched) return;

      if (!gameStarted) {
        setGameStarted(true);
        startTimer();
      }

      const newCards = cards.map((c) =>
        c.uid === uid ? { ...c, isFlipped: true } : c
      );
      setCards(newCards);

      const newFlipped = [...flippedCards, uid];
      setFlippedCards(newFlipped);
      setSteps((s) => s + 1);

      if (newFlipped.length === 2) {
        setIsLocked(true);
        const [firstUid, secondUid] = newFlipped;
        const firstCard = newCards.find((c) => c.uid === firstUid);
        const secondCard = newCards.find((c) => c.uid === secondUid);

        if (firstCard.id === secondCard.id) {
          setTimeout(() => {
            playMatchSound();
            setCards((prev) =>
              prev.map((c) =>
                c.uid === firstUid || c.uid === secondUid
                  ? { ...c, isMatched: true }
                  : c
              )
            );
            setFlippedCards([]);
            setIsLocked(false);
            setMatchedPairs((prev) => {
              const next = prev + 1;
              if (next >= DIFFICULTIES[difficultyId].pairs) {
                stopTimer();
                setTimeout(() => setGameOver(true), 600);
              }
              return next;
            });
          }, 500);
        } else {
          setTimeout(() => {
            playMismatchSound();
            setCards((prev) =>
              prev.map((c) =>
                c.uid === firstUid || c.uid === secondUid
                  ? { ...c, isFlipped: false }
                  : c
              )
            );
            setFlippedCards([]);
            setIsLocked(false);
          }, 800);
        }
      }
    },
    [cards, flippedCards, isLocked, gameStarted, difficultyId, startTimer, stopTimer]
  );

  const calculateScore = useCallback(() => {
    const pairs = DIFFICULTIES[difficultyId].pairs;
    const perfectSteps = pairs;
    const accuracy = Math.max(0, Math.round((perfectSteps / steps) * 100));
    const timeBonus = Math.max(0, 1000 - elapsedTime * 5);
    const stepBonus = Math.max(0, 500 - (steps - perfectSteps) * 20);
    return Math.round(accuracy * 5 + timeBonus + stepBonus);
  }, [difficultyId, steps, elapsedTime]);

  return {
    cards,
    matchedPairs,
    steps,
    isLocked,
    gameStarted,
    gameOver,
    elapsedTime,
    initGame,
    handleCardClick,
    calculateScore,
    stopTimer,
  };
}
