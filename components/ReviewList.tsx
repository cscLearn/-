import React from 'react';
import { Word } from '../types';

interface ReviewListProps {
  words: Word[];
}

export const ReviewList: React.FC<ReviewListProps> = ({ words }) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-4 h-[50vh] overflow-y-auto no-scrollbar">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {words.map((word) => (
          <div
            key={word.id}
            className="flex items-center justify-between p-4 rounded-lg bg-slate-50 border-l-4 border-blue-500 hover:bg-blue-50 transition-colors animate-[fadeIn_0.3s_ease-in-out]"
          >
            <span className="font-bold text-blue-600 text-lg">{word.malay}</span>
            <span className="text-slate-500 font-medium">{word.chinese}</span>
          </div>
        ))}
      </div>
    </div>
  );
};