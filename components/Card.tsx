import React from 'react';
import { CardData } from '../types';

interface CardProps {
  card: CardData;
  onClick: (card: CardData) => void;
}

export const Card: React.FC<CardProps> = ({ card, onClick }) => {
  const isMatched = card.state === 'matched';
  const isSelected = card.state === 'selected';
  const isError = card.state === 'error';

  // Base container styles
  const containerClasses = `
    relative aspect-[3/2] rounded-xl cursor-pointer select-none 
    transition-all duration-300 border-2 
    flex items-center justify-center text-center p-2
    ${isMatched ? 'opacity-0 pointer-events-none scale-90' : 'opacity-100 scale-100 hover:shadow-xl hover:-translate-y-1'}
    ${isSelected ? 'bg-amber-50 border-amber-300 shadow-lg ring-2 ring-amber-200 scale-105' : 'bg-white border-blue-100 shadow-md'}
    ${isError ? 'bg-rose-50 border-rose-300 animate-shake' : ''}
  `;

  // Text styling
  const textClasses = `
    text-lg sm:text-xl font-bold 
    ${card.type === 'malay' ? 'text-blue-600' : 'text-slate-600'}
  `;

  return (
    <div 
      onClick={() => !isMatched && onClick(card)} 
      className={containerClasses}
    >
      <span className={textClasses}>
        {card.text}
      </span>
    </div>
  );
};