import React from 'react';
import { Button } from './Button';

interface GameModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onNext?: () => void;
  onRestart: () => void;
  isFinal?: boolean;
}

export const GameModal: React.FC<GameModalProps> = ({
  isOpen,
  title,
  message,
  onNext,
  onRestart,
  isFinal = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-[fadeIn_0.3s_ease-in-out]">
      <div className="bg-white rounded-3xl p-8 max-w-sm w-[90%] text-center shadow-2xl transform transition-all scale-100">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <h2 className="text-3xl font-bold text-slate-800 mb-2">{title}</h2>
        <p className="text-slate-500 mb-8 text-lg">{message}</p>
        
        <div className="flex flex-col gap-3">
          {!isFinal && onNext && (
            <Button onClick={onNext} variant="secondary">
              下一关 (Seterusnya)
            </Button>
          )}
          <Button onClick={onRestart} variant={isFinal ? "secondary" : "danger"}>
            重新开始 (Mula Semula)
          </Button>
        </div>
      </div>
    </div>
  );
};