import React from 'react';
import { Car, Zap, Trophy, History, Truck, LayoutGrid } from 'lucide-react';

const categories = [
  { id: 'all', label: 'All Fleet', icon: LayoutGrid },
  { id: 'sedan', label: 'Sedan', icon: Car },
  { id: 'electric', label: 'Electric', icon: Zap },
  { id: 'performance', label: 'Performance', icon: Trophy },
  { id: 'vintage', label: 'Vintage', icon: History },
  { id: 'truck', label: 'Truck', icon: Truck },
];

const CategoryBar = ({ activeCategory, onCategoryChange }) => {
  return (
    <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 sm:pb-6 mb-6 sm:mb-8 no-scrollbar scroll-smooth px-1">
      {categories.map((cat) => {
        const Icon = cat.icon;
        const isActive = activeCategory === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`
              flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg text-[10px] sm:text-xs font-black uppercase tracking-widest transition-all duration-300 border-2 whitespace-nowrap
              ${isActive 
                ? 'bg-brand-950 border-brand-950 text-white shadow-lg shadow-brand-950/10 scale-105' 
                : 'bg-white border-brand-100 text-brand-500 hover:border-brand-200 hover:bg-brand-50'}
            `}
          >
            <Icon size={14} className={isActive ? 'text-accent-400' : 'text-brand-300'} />
            {cat.label}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryBar;
