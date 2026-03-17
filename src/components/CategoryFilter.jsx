import React from 'react';
import { categories } from '../data/products';

const icons = { 'All':'🛍️','Silk':'✨','Cotton':'🌿','Chiffon':'🌸','Banarasi':'🏛️','Georgette':'💫','Kanjivaram':'👑' };

export default function CategoryFilter({ active, onChange, counts }) {
  return (
    <section id="categories" className="bg-white border-b border-mist sticky top-[64px] lg:top-[80px] z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto py-4" style={{ scrollbarWidth: 'none' }}>
          <span className="font-body text-xs text-stone uppercase tracking-widest mr-2 whitespace-nowrap hidden sm:block">Filter by</span>
          {categories.map(cat => {
            const active_ = active === cat;
            return (
              <button key={cat} onClick={() => onChange(cat)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-body font-medium whitespace-nowrap transition-all duration-200
                  ${active_ ? 'bg-ink text-white shadow-md' : 'bg-mist text-stone hover:bg-stone/20 hover:text-ink'}`}>
                <span>{icons[cat]}</span>
                <span>{cat}</span>
                {cat !== 'All' && counts?.[cat] && (
                  <span className={`text-xs ${active_ ? 'text-white/60' : 'text-stone/60'}`}>({counts[cat]})</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
