import { ALL_WORDS, LEVELS } from '../constants';
import { CardData, Word } from '../types';

// Fisher-Yates Shuffle
export const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// Generates a curated list of 20 words (4 Easy, 12 Medium, 4 Hard) for a full game session
export const generateGameSessionWords = (): Word[] => {
  const easy = shuffleArray(ALL_WORDS.filter((w) => w.difficulty === 'easy')).slice(0, 4);
  const medium = shuffleArray(ALL_WORDS.filter((w) => w.difficulty === 'medium')).slice(0, 12);
  const hard = shuffleArray(ALL_WORDS.filter((w) => w.difficulty === 'hard')).slice(0, 4);

  return [...easy, ...medium, ...hard];
};

export const getWordsForLevel = (level: number, availableWords: Word[]): Word[] => {
  const levelConfig = LEVELS.find((l) => l.level === level);
  if (!levelConfig) return [];

  const numPairs = levelConfig.pairs;
  const easy = availableWords.filter((w) => w.difficulty === 'easy');
  const medium = availableWords.filter((w) => w.difficulty === 'medium');
  const hard = availableWords.filter((w) => w.difficulty === 'hard');

  let wordsForLevel: Word[] = [];

  if (numPairs <= 4) {
    wordsForLevel = easy.slice(0, numPairs);
  } else if (numPairs <= 16) {
    // 4 easy + rest medium
    wordsForLevel = [...easy, ...medium.slice(0, numPairs - 4)];
  } else {
    // All easy, all medium, rest hard
    wordsForLevel = [...easy, ...medium, ...hard.slice(0, numPairs - 16)];
  }

  return wordsForLevel;
};

export const generateDeck = (level: number, availableWords: Word[]): CardData[] => {
  const words = getWordsForLevel(level, availableWords);
  const cards: CardData[] = [];

  words.forEach((word) => {
    // Malay Card
    cards.push({
      id: `m-${word.id}`,
      pairId: word.id,
      text: word.malay,
      type: 'malay',
      state: 'hidden',
    });
    // Chinese Card
    cards.push({
      id: `c-${word.id}`,
      pairId: word.id,
      text: word.chinese,
      type: 'chinese',
      state: 'hidden',
    });
  });

  return shuffleArray(cards);
};