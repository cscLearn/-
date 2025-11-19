export interface Word {
  id: number;
  malay: string;
  chinese: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'noun' | 'verb' | 'adjective'; // Kata Nama, Kata Kerja, Kata Adjektif
}

export interface LevelConfig {
  level: number;
  pairs: number;
}

export interface CardData {
  id: string; // Unique instance ID
  pairId: number; // ID linking the Malay and Chinese word
  text: string;
  type: 'malay' | 'chinese';
  state: 'hidden' | 'selected' | 'matched' | 'error';
}

export enum GameState {
  REVIEW = 'REVIEW',
  PLAYING = 'PLAYING',
  LEVEL_COMPLETE = 'LEVEL_COMPLETE',
  GAME_COMPLETE = 'GAME_COMPLETE',
}

export interface GameSettings {
  category: 'all' | 'noun' | 'verb' | 'adjective';
  difficulty: 'all' | 'easy' | 'medium' | 'hard';
}