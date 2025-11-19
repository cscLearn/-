import React, { useState, useEffect, useCallback } from 'react';
import { CardData, GameSettings, GameState, LevelConfig, Word } from './types';
import { LEVELS } from './constants';
import { generateDeck, generateCustomSessionWords, generateGameSessionWords } from './services/gameService';
import { Button } from './components/Button';
import { ReviewList } from './components/ReviewList';
import { Card } from './components/Card';
import { GameModal } from './components/GameModal';
import { SettingsModal } from './components/SettingsModal';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.REVIEW);
  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [score, setScore] = useState<number>(0);
  const [cards, setCards] = useState<CardData[]>([]);
  const [selectedCards, setSelectedCards] = useState<CardData[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  
  // Settings State
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [gameSettings, setGameSettings] = useState<GameSettings>({
    category: 'all',
    difficulty: 'all',
  });

  // State for the specific words used in this game session
  const [sessionWords, setSessionWords] = useState<Word[]>([]);

  // Initialize Session Words on Mount
  useEffect(() => {
    const initialWords = generateGameSessionWords();
    setSessionWords(initialWords);
  }, []);

  // Handle Settings Apply
  const handleApplySettings = (newSettings: GameSettings) => {
    setGameSettings(newSettings);
    const newWords = generateCustomSessionWords(newSettings);
    setSessionWords(newWords);
  };

  // Calculate max reachable level based on available word count
  const getMaxLevel = () => {
    const count = sessionWords.length;
    let max = 0;
    for (const l of LEVELS) {
      if (count >= l.pairs) {
        max = l.level;
      } else {
        break;
      }
    }
    return max;
  };

  // Initialize or Reset Level
  const startLevel = useCallback((level: number) => {
    // We must pass the sessionWords to ensure consistency across levels
    const deck = generateDeck(level, sessionWords);
    setCards(deck);
    setSelectedCards([]);
    setIsProcessing(false);
    setGameState(GameState.PLAYING);
  }, [sessionWords]);

  // Start entire game
  const startGame = () => {
    setScore(0);
    setCurrentLevel(1);
    startLevel(1);
  };

  // Restart current session (keep same words for review)
  const restartSession = () => {
    setGameState(GameState.REVIEW);
    setCurrentLevel(1);
    setScore(0);
  };

  // Handle Card Click
  const handleCardClick = (clickedCard: CardData) => {
    // Ignore if processing mismatch, card already matched, or clicking same card
    if (
      isProcessing ||
      clickedCard.state === 'matched' ||
      selectedCards.find((c) => c.id === clickedCard.id)
    ) {
      return;
    }

    // Update state to selected
    const newCards = cards.map((c) =>
      c.id === clickedCard.id ? { ...c, state: 'selected' as const } : c
    );
    setCards(newCards);

    const newSelected = [...selectedCards, clickedCard];
    setSelectedCards(newSelected);

    // Check logic if 2 cards selected
    if (newSelected.length === 2) {
      setIsProcessing(true);
      checkForMatch(newSelected[0], newSelected[1]);
    }
  };

  const checkForMatch = (card1: CardData, card2: CardData) => {
    const isMatch = card1.pairId === card2.pairId;

    if (isMatch) {
      // Match Found
      setTimeout(() => {
        setScore((prev) => prev + 10);
        setCards((prev) =>
          prev.map((c) =>
            c.id === card1.id || c.id === card2.id
              ? { ...c, state: 'matched' }
              : c
          )
        );
        setSelectedCards([]);
        setIsProcessing(false);
      }, 500);
    } else {
      // No Match - Show Error State then Reset
      setTimeout(() => {
        setCards((prev) =>
            prev.map((c) =>
              c.id === card1.id || c.id === card2.id
                ? { ...c, state: 'error' }
                : c
            )
          );
      }, 300); // Slight delay to show selection before error

      setTimeout(() => {
        setCards((prev) =>
          prev.map((c) =>
            c.id === card1.id || c.id === card2.id
              ? { ...c, state: 'hidden' }
              : c
          )
        );
        setSelectedCards([]);
        setIsProcessing(false);
      }, 1000); // Delay to show error shake
    }
  };

  // Check for Level Completion
  useEffect(() => {
    if (gameState === GameState.PLAYING && cards.length > 0) {
      const allMatched = cards.every((c) => c.state === 'matched');
      if (allMatched) {
        const maxLvl = getMaxLevel();
        if (currentLevel >= maxLvl) {
          setGameState(GameState.GAME_COMPLETE);
        } else {
          setGameState(GameState.LEVEL_COMPLETE);
        }
      }
    }
  }, [cards, currentLevel, gameState, sessionWords.length]);

  const handleNextLevel = () => {
    const nextLvl = currentLevel + 1;
    setCurrentLevel(nextLvl);
    startLevel(nextLvl);
  };

  // Dynamic Grid Columns based on card count
  const getGridClass = () => {
    const count = cards.length;
    // Level 1: 4 pairs (8 cards)
    if (count <= 8) return 'grid-cols-4'; 
    // Level 2: 8 pairs (16 cards)
    if (count <= 16) return 'grid-cols-4 sm:grid-cols-6 md:grid-cols-4';
    // Level 3: 16 pairs (32 cards)
    if (count <= 32) return 'grid-cols-4 sm:grid-cols-6 md:grid-cols-8';
    // Level 4: 32 pairs (64 cards) - 8x8 or similar
    if (count <= 64) return 'grid-cols-4 sm:grid-cols-8 md:grid-cols-8 lg:grid-cols-10';
    // Level 5: 64 pairs (128 cards)
    if (count <= 128) return 'grid-cols-6 sm:grid-cols-10 md:grid-cols-12';
    // Level 6: 128 pairs (256 cards)
    return 'grid-cols-8 sm:grid-cols-12 md:grid-cols-16';
  };

  const maxPossibleLevel = getMaxLevel();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-8 px-4">
      
      {/* Header */}
      <header className="w-full max-w-5xl mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
          识字消消乐
        </h1>
        <p className="text-slate-500 text-lg font-medium">Permainan Celik Kata</p>
      </header>

      <main className="w-full max-w-6xl flex-grow flex flex-col items-center">
        
        {gameState === GameState.REVIEW && (
          <div className="w-full flex flex-col items-center animate-[fadeIn_0.5s_ease-in-out]">
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-6 text-center max-w-2xl">
              <h2 className="text-xl font-bold text-blue-800 mb-2">准备好了吗？(Adakah anda bersedia?)</h2>
              <p className="text-slate-600 mb-2">请先复习以下词汇，然后点击“开始游戏”进行挑战！</p>
              <div className="inline-flex gap-2 bg-white px-3 py-1 rounded-lg border border-blue-200 text-sm text-blue-600 font-bold">
                <span>当前: {sessionWords.length} 个词汇</span>
                <span>|</span>
                <span>最高: 第 {maxPossibleLevel} 关</span>
              </div>
            </div>
            
            <ReviewList words={sessionWords.slice(0, 50)} /> {/* Show first 50 only to prevent massive list */}
            {sessionWords.length > 50 && <p className="text-slate-400 text-sm mt-2">...以及更多</p>}
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button onClick={startGame}>开始游戏 (Mula)</Button>
              <Button onClick={() => setIsSettingsOpen(true)} variant="secondary">
                设置词汇 (Tetapan)
              </Button>
            </div>
          </div>
        )}

        {gameState === GameState.PLAYING && (
          <div className="w-full flex flex-col items-center animate-[fadeIn_0.5s_ease-in-out]">
            {/* Game HUD */}
            <div className="w-full flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6 sticky top-2 z-10">
              <div className="flex items-center gap-2">
                <span className="text-sm uppercase tracking-wider text-slate-400 font-bold">Level</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg font-bold">{currentLevel} / {maxPossibleLevel}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm uppercase tracking-wider text-slate-400 font-bold">Score</span>
                <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-lg font-bold">{score}</span>
              </div>
              <button 
                onClick={restartSession}
                className="text-slate-400 hover:text-rose-500 transition-colors"
                title="Restart Game"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </div>

            {/* Game Grid */}
            <div className={`grid gap-2 w-full ${getGridClass()}`}>
              {cards.map((card) => (
                <Card 
                  key={card.id} 
                  card={card} 
                  onClick={handleCardClick}
                  gridSize={cards.length} 
                />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <SettingsModal 
        isOpen={isSettingsOpen}
        currentSettings={gameSettings}
        onClose={() => setIsSettingsOpen(false)}
        onApply={handleApplySettings}
      />

      <GameModal 
        isOpen={gameState === GameState.LEVEL_COMPLETE}
        title="太棒了！(Syabas!)"
        message={`恭喜完成第 ${currentLevel} 关！`}
        onNext={handleNextLevel}
        onRestart={restartSession}
      />

      <GameModal 
        isOpen={gameState === GameState.GAME_COMPLETE}
        title="恭喜通关！(Tahniah!)"
        message={`你完成了所有挑战！最终得分：${score}`}
        onRestart={restartSession}
        isFinal={true}
      />

      <footer className="mt-8 text-slate-400 text-sm font-medium">
        Generated by Gemini AI
      </footer>
    </div>
  );
};

export default App;