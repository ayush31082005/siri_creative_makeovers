import React, { useState } from 'react';
import CategoryFilter from '../components/CategoryFilter';
import ProductGrid from '../components/ProductGrid';
import { products, categories } from '../data/products';

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);
  const counts = {};
  categories.forEach(cat => { counts[cat] = products.filter(p => p.category === cat).length; });

  return (
    <div className="pt-20 lg:pt-24 bg-cream min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b border-mist py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-body text-xs text-stone uppercase tracking-widest mb-2">siri_creative_makeovers</p>
          <h1 className="font-display text-5xl font-semibold text-ink">Shop All <em className="text-stone">Sarees</em></h1>
          <p className="font-body text-sm text-stone mt-2">Browse our complete collection of handwoven sarees.</p>
        </div>
      </div>
      <CategoryFilter active={activeCategory} onChange={setActiveCategory} counts={counts} />
      <ProductGrid products={filtered} />
    </div>
  );
}
