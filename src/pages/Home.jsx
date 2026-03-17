import React, { useState } from 'react';
import Hero from '../components/Hero';
import CategoryFilter from '../components/CategoryFilter';
import ProductGrid from '../components/ProductGrid';
import Features from '../components/Features';
import { products, categories } from '../data/products';

export default function Home({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);
  const counts = {};
  categories.forEach(cat => { counts[cat] = products.filter(p => p.category === cat).length; });

  return (
    <main>
      <Hero onShopNow={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} />
      <Features />
      <CategoryFilter active={activeCategory} onChange={setActiveCategory} counts={counts} />
      <div className="bg-cream min-h-screen">
        <ProductGrid products={filtered} />
      </div>
    </main>
  );
}
