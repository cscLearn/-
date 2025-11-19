import { Word, LevelConfig } from './types';

export const ALL_WORDS: Word[] = [
  // Easy (Need >= 4)
  { id: 1, malay: 'murid', chinese: '学生', difficulty: 'easy' },
  { id: 2, malay: 'wang', chinese: '钱', difficulty: 'easy' },
  { id: 3, malay: 'pagi', chinese: '早上', difficulty: 'easy' },
  { id: 4, malay: 'main', chinese: '玩', difficulty: 'easy' },
  { id: 101, malay: 'buku', chinese: '书', difficulty: 'easy' },
  { id: 102, malay: 'susu', chinese: '牛奶', difficulty: 'easy' },
  { id: 103, malay: 'nasi', chinese: '饭', difficulty: 'easy' },
  { id: 104, malay: 'baju', chinese: '衣服', difficulty: 'easy' },
  { id: 105, malay: 'mata', chinese: '眼睛', difficulty: 'easy' },
  { id: 106, malay: 'kaki', chinese: '脚', difficulty: 'easy' },

  // Medium (Need >= 12)
  { id: 5, malay: 'permainan', chinese: '游戏', difficulty: 'medium' },
  { id: 6, malay: 'mula', chinese: '开始', difficulty: 'medium' },
  { id: 7, malay: 'gerak', chinese: '移动', difficulty: 'medium' },
  { id: 8, malay: 'pemain', chinese: '玩家', difficulty: 'medium' },
  { id: 9, malay: 'tamat', chinese: '结束', difficulty: 'medium' },
  { id: 10, malay: 'cabaran', chinese: '挑战', difficulty: 'medium' },
  { id: 11, malay: 'jimat', chinese: '节省', difficulty: 'medium' },
  { id: 12, malay: 'boros', chinese: '浪费', difficulty: 'medium' },
  { id: 13, malay: 'bazir', chinese: '挥霍', difficulty: 'medium' },
  { id: 14, malay: 'hutang', chinese: '债务', difficulty: 'medium' },
  { id: 15, malay: 'ganjaran', chinese: '奖励', difficulty: 'medium' },
  { id: 16, malay: 'pemenang', chinese: '赢家', difficulty: 'medium' },
  { id: 201, malay: 'sekolah', chinese: '学校', difficulty: 'medium' },
  { id: 202, malay: 'kawan', chinese: '朋友', difficulty: 'medium' },
  { id: 203, malay: 'tolong', chinese: '帮忙', difficulty: 'medium' },
  { id: 204, malay: 'makan', chinese: '吃', difficulty: 'medium' },
  { id: 205, malay: 'minum', chinese: '喝', difficulty: 'medium' },
  { id: 206, malay: 'tidur', chinese: '睡觉', difficulty: 'medium' },
  { id: 207, malay: 'bersih', chinese: '干净', difficulty: 'medium' },
  { id: 208, malay: 'kotor', chinese: '脏', difficulty: 'medium' },

  // Hard (Need >= 4)
  { id: 17, malay: 'laksana', chinese: '执行', difficulty: 'hard' },
  { id: 18, malay: 'tempuh', chinese: '经历', difficulty: 'hard' },
  { id: 19, malay: 'peroleh', chinese: '获得', difficulty: 'hard' },
  { id: 20, malay: 'anggap', chinese: '视为', difficulty: 'hard' },
  { id: 301, malay: 'tanggungjawab', chinese: '责任', difficulty: 'hard' },
  { id: 302, malay: 'kebersihan', chinese: '清洁', difficulty: 'hard' },
  { id: 303, malay: 'kesihatan', chinese: '健康', difficulty: 'hard' },
  { id: 304, malay: 'perpaduan', chinese: '团结', difficulty: 'hard' },
  { id: 305, malay: 'masyarakat', chinese: '社会', difficulty: 'hard' },
  { id: 306, malay: 'faedah', chinese: '好处', difficulty: 'hard' },
];

export const LEVELS: LevelConfig[] = [
  { level: 1, pairs: 4 },
  { level: 2, pairs: 8 },
  { level: 3, pairs: 12 },
  { level: 4, pairs: 20 },
];