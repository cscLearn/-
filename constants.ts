import { Word, LevelConfig } from './types';

export const ALL_WORDS: Word[] = [
  // Easy (Noun/Concrete)
  { id: 1, malay: 'murid', chinese: '学生', difficulty: 'easy', category: 'noun' },
  { id: 2, malay: 'wang', chinese: '钱', difficulty: 'easy', category: 'noun' },
  { id: 3, malay: 'pagi', chinese: '早上', difficulty: 'easy', category: 'noun' },
  { id: 4, malay: 'main', chinese: '玩', difficulty: 'easy', category: 'verb' },
  { id: 101, malay: 'buku', chinese: '书', difficulty: 'easy', category: 'noun' },
  { id: 102, malay: 'susu', chinese: '牛奶', difficulty: 'easy', category: 'noun' },
  { id: 103, malay: 'nasi', chinese: '饭', difficulty: 'easy', category: 'noun' },
  { id: 104, malay: 'baju', chinese: '衣服', difficulty: 'easy', category: 'noun' },
  { id: 105, malay: 'mata', chinese: '眼睛', difficulty: 'easy', category: 'noun' },
  { id: 106, malay: 'kaki', chinese: '脚', difficulty: 'easy', category: 'noun' },
  { id: 107, malay: 'lari', chinese: '跑', difficulty: 'easy', category: 'verb' },
  { id: 108, malay: 'baca', chinese: '读', difficulty: 'easy', category: 'verb' },
  { id: 109, malay: 'besar', chinese: '大', difficulty: 'easy', category: 'adjective' },
  { id: 110, malay: 'kecil', chinese: '小', difficulty: 'easy', category: 'adjective' },
  { id: 111, malay: 'bola', chinese: '球', difficulty: 'easy', category: 'noun' },
  { id: 112, malay: 'meja', chinese: '桌子', difficulty: 'easy', category: 'noun' },
  { id: 113, malay: 'kerusi', chinese: '椅子', difficulty: 'easy', category: 'noun' },
  { id: 114, malay: 'guru', chinese: '老师', difficulty: 'easy', category: 'noun' },
  { id: 115, malay: 'tulis', chinese: '写', difficulty: 'easy', category: 'verb' },
  { id: 116, malay: 'jalan', chinese: '走', difficulty: 'easy', category: 'verb' },

  // Medium
  { id: 5, malay: 'permainan', chinese: '游戏', difficulty: 'medium', category: 'noun' },
  { id: 6, malay: 'mula', chinese: '开始', difficulty: 'medium', category: 'verb' },
  { id: 7, malay: 'gerak', chinese: '移动', difficulty: 'medium', category: 'verb' },
  { id: 8, malay: 'pemain', chinese: '玩家', difficulty: 'medium', category: 'noun' },
  { id: 9, malay: 'tamat', chinese: '结束', difficulty: 'medium', category: 'verb' },
  { id: 10, malay: 'cabaran', chinese: '挑战', difficulty: 'medium', category: 'noun' },
  { id: 11, malay: 'jimat', chinese: '节省', difficulty: 'medium', category: 'verb' },
  { id: 12, malay: 'boros', chinese: '浪费', difficulty: 'medium', category: 'adjective' },
  { id: 13, malay: 'bazir', chinese: '挥霍', difficulty: 'medium', category: 'verb' },
  { id: 14, malay: 'hutang', chinese: '债务', difficulty: 'medium', category: 'noun' },
  { id: 15, malay: 'ganjaran', chinese: '奖励', difficulty: 'medium', category: 'noun' },
  { id: 16, malay: 'pemenang', chinese: '赢家', difficulty: 'medium', category: 'noun' },
  { id: 201, malay: 'sekolah', chinese: '学校', difficulty: 'medium', category: 'noun' },
  { id: 202, malay: 'kawan', chinese: '朋友', difficulty: 'medium', category: 'noun' },
  { id: 203, malay: 'tolong', chinese: '帮忙', difficulty: 'medium', category: 'verb' },
  { id: 204, malay: 'makan', chinese: '吃', difficulty: 'medium', category: 'verb' },
  { id: 205, malay: 'minum', chinese: '喝', difficulty: 'medium', category: 'verb' },
  { id: 206, malay: 'tidur', chinese: '睡觉', difficulty: 'medium', category: 'verb' },
  { id: 207, malay: 'bersih', chinese: '干净', difficulty: 'medium', category: 'adjective' },
  { id: 208, malay: 'kotor', chinese: '脏', difficulty: 'medium', category: 'adjective' },
  { id: 209, malay: 'cantik', chinese: '美丽', difficulty: 'medium', category: 'adjective' },
  { id: 210, malay: 'rajin', chinese: '勤劳', difficulty: 'medium', category: 'adjective' },
  { id: 211, malay: 'malas', chinese: '懒惰', difficulty: 'medium', category: 'adjective' },
  { id: 212, malay: 'pandai', chinese: '聪明', difficulty: 'medium', category: 'adjective' },
  { id: 213, malay: 'senang', chinese: '容易', difficulty: 'medium', category: 'adjective' },
  { id: 214, malay: 'susah', chinese: '困难', difficulty: 'medium', category: 'adjective' },
  { id: 215, malay: 'bising', chinese: '吵闹', difficulty: 'medium', category: 'adjective' },
  { id: 216, malay: 'sunyi', chinese: '安静', difficulty: 'medium', category: 'adjective' },
  { id: 217, malay: 'cepat', chinese: '快', difficulty: 'medium', category: 'adjective' },
  { id: 218, malay: 'lambat', chinese: '慢', difficulty: 'medium', category: 'adjective' },
  { id: 219, malay: 'tinggi', chinese: '高', difficulty: 'medium', category: 'adjective' },
  { id: 220, malay: 'rendah', chinese: '低', difficulty: 'medium', category: 'adjective' },

  // Hard
  { id: 17, malay: 'laksana', chinese: '执行', difficulty: 'hard', category: 'verb' },
  { id: 18, malay: 'tempuh', chinese: '经历', difficulty: 'hard', category: 'verb' },
  { id: 19, malay: 'peroleh', chinese: '获得', difficulty: 'hard', category: 'verb' },
  { id: 20, malay: 'anggap', chinese: '视为', difficulty: 'hard', category: 'verb' },
  { id: 301, malay: 'tanggungjawab', chinese: '责任', difficulty: 'hard', category: 'noun' },
  { id: 302, malay: 'kebersihan', chinese: '清洁', difficulty: 'hard', category: 'noun' },
  { id: 303, malay: 'kesihatan', chinese: '健康', difficulty: 'hard', category: 'noun' },
  { id: 304, malay: 'perpaduan', chinese: '团结', difficulty: 'hard', category: 'noun' },
  { id: 305, malay: 'masyarakat', chinese: '社会', difficulty: 'hard', category: 'noun' },
  { id: 306, malay: 'faedah', chinese: '好处', difficulty: 'hard', category: 'noun' },
  { id: 307, malay: 'cemerlang', chinese: '卓越', difficulty: 'hard', category: 'adjective' },
  { id: 308, malay: 'bijaksana', chinese: '明智', difficulty: 'hard', category: 'adjective' },
  { id: 309, malay: 'prihatin', chinese: '关注', difficulty: 'hard', category: 'adjective' },
  { id: 310, malay: 'berdikari', chinese: '独立', difficulty: 'hard', category: 'adjective' },
  { id: 311, malay: 'bekerjasama', chinese: '合作', difficulty: 'hard', category: 'verb' },
  { id: 312, malay: 'menghormati', chinese: '尊重', difficulty: 'hard', category: 'verb' },
  { id: 313, malay: 'melindungi', chinese: '保护', difficulty: 'hard', category: 'verb' },
  { id: 314, malay: 'mencapai', chinese: '达到', difficulty: 'hard', category: 'verb' },
];

export const LEVELS: LevelConfig[] = [
  { level: 1, pairs: 4 },   // 8 cards
  { level: 2, pairs: 8 },   // 16 cards
  { level: 3, pairs: 16 },  // 32 cards
  { level: 4, pairs: 32 },  // 64 cards
  { level: 5, pairs: 64 },  // 128 cards
  { level: 6, pairs: 128 }, // 256 cards
];