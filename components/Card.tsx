import React from 'react';
import { CardData } from '../types';

interface CardProps {
  card: CardData;
  onClick: (card: CardData) => void;
  gridSize?: number;
}

export const Card: React.FC<CardProps> = ({ card, onClick, gridSize = 0 }) => {
  const isMatched = card.state === 'matched';
  const isSelected = card.state === 'selected';
  const isError = card.state === 'error';

  // Adjust scale for very large grids
  const isDense = gridSize > 32;
  const isVeryDense = gridSize > 64;

  // Base container styles
  const containerClasses = `
    relative aspect-[3/2] rounded-lg cursor-pointer select-none 
    transition-all duration-300 border-2 
    flex items-center justify-center text-center
    ${isDense ? 'p-1 border' : 'p-2'}
    ${isMatched ? 'opacity-0 pointer-events-none scale-90' : 'opacity-100 scale-100 hover:shadow-lg hover:-translate-y-0.5'}
    ${isSelected ? 'bg-amber-50 border-amber-300 shadow-md ring-2 ring-amber-200 scale-105' : 'bg-white border-blue-100 shadow-sm'}
    ${isError ? 'bg-rose-50 border-rose-300 animate-shake' : ''}
  `;

  // Text styling adjustment based on density
  let textSizeClass = 'text-lg sm:text-xl';
  if (isDense) textSizeClass = 'text-sm sm:text-base';
  if (isVeryDense) textSizeClass = 'text-xs sm:text-sm';

  const textClasses = `
    font-bold leading-tight
    ${textSizeClass}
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