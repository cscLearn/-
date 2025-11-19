import { ALL_WORDS, LEVELS } from '../constants';
import { CardData, GameSettings, Word } from '../types';

// Fisher-Yates Shuffle
export const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// Generates words based on user settings
export const generateCustomSessionWords = (settings: GameSettings): Word[] => {
  let pool = ALL_WORDS;

  // Filter by Category
  if (settings.category !== 'all') {
    pool = pool.filter(w => w.category === settings.category);
  }

  // Filter by Difficulty
  if (settings.difficulty !== 'all') {
    pool = pool.filter(w => w.difficulty === settings.difficulty);
  }

  // Shuffle the filtered pool and return all available words
  // We do not limit the size here to allow reaching higher levels (32, 64 pairs etc)
  return shuffleArray(pool);
};

// Default fallback generation - returns ALL words shuffled
export const generateGameSessionWords = (): Word[] => {
  return shuffleArray([...ALL_WORDS]);
};

export const getWordsForLevel = (level: number, availableWords: Word[]): Word[] => {
  const levelConfig = LEVELS.find((l) => l.level === level);
  if (!levelConfig) return [];

  const numPairs = levelConfig.pairs;
  
  // Important: Since availableWords are already randomized and filtered by the session settings,
  // we can simply take the first N words. 
  return availableWords.slice(0, numPairs);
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