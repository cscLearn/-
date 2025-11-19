import React, { useState } from 'react';
import { Button } from './Button';
import { GameSettings } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  currentSettings: GameSettings;
  onClose: () => void;
  onApply: (settings: GameSettings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  currentSettings,
  onClose,
  onApply,
}) => {
  const [settings, setSettings] = useState<GameSettings>(currentSettings);

  if (!isOpen) return null;

  const handleSave = () => {
    onApply(settings);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease-in-out]">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl transform transition-all scale-100 mx-4">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">
          设置词汇 (Tetapan)
        </h2>

        {/* Category Section */}
        <div className="mb-6">
          <label className="block text-sm font-bold text-slate-500 mb-2 uppercase tracking-wide">
            词性 (Kategori)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'all', label: '随机 (Semua)' },
              { id: 'noun', label: '名词 (Nama)' },
              { id: 'verb', label: '动词 (Kerja)' },
              { id: 'adjective', label: '形容词 (Adjektif)' },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSettings({ ...settings, category: opt.id as any })}
                className={`py-2 px-3 rounded-lg text-sm font-bold transition-colors border-2 ${
                  settings.category === opt.id
                    ? 'bg-blue-50 border-blue-500 text-blue-600'
                    : 'bg-white border-slate-200 text-slate-500 hover:border-blue-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty Section */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-slate-500 mb-2 uppercase tracking-wide">
            难度 (Tahap)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'all', label: '随机 (Campuran)' },
              { id: 'easy', label: '简单 (Mudah)' },
              { id: 'medium', label: '中等 (Sederhana)' },
              { id: 'hard', label: '困难 (Sukar)' },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSettings({ ...settings, difficulty: opt.id as any })}
                className={`py-2 px-3 rounded-lg text-sm font-bold transition-colors border-2 ${
                  settings.difficulty === opt.id
                    ? 'bg-amber-50 border-amber-500 text-amber-600'
                    : 'bg-white border-slate-200 text-slate-500 hover:border-amber-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button onClick={onClose} variant="secondary" className="flex-1">
            取消
          </Button>
          <Button onClick={handleSave} variant="primary" className="flex-1">
            确定
          </Button>
        </div>
      </div>
    </div>
  );
};