import React, { useState } from 'react';
import ProductGrid from '../components/ProductGrid';
import { products, categories } from '../data/products';

const collectionImages = {
  'Silk': 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&h=400&fit=crop&auto=format&q=80',
  'Cotton': 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=400&fit=crop&auto=format&q=80',
  'Chiffon': '/Chiffon Party Saree.jpg',
  'Banarasi': '/Designer Banarasi Saree.jpg',
  'Georgette': '/Georgette Embroidered.jpg',
  'Kanjivaram': '/Kanjivaram Silk Saree.jpg',
};

export default function CollectionsPage() {
  const [selected, setSelected] = useState(null);
  const cats = categories.filter(c => c !== 'All');

  if (selected) {
    const filtered = products.filter(p => p.category === selected);
    return (
      <div className="pt-20 lg:pt-24 bg-cream min-h-screen">
        <div className="bg-white border-b border-mist py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4">
            <button onClick={() => setSelected(null)}
              className="w-9 h-9 bg-mist rounded-full flex items-center justify-center hover:bg-stone/20 transition-colors">
              <svg className="w-4 h-4 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <p className="font-body text-xs text-stone uppercase tracking-widest">Collections</p>
              <h1 className="font-display text-3xl font-semibold text-ink">{selected} Sarees</h1>
            </div>
          </div>
        </div>
        <ProductGrid products={filtered} />
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24 bg-cream min-h-screen">
      <div className="bg-white border-b border-mist py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-body text-xs text-stone uppercase tracking-widest mb-2">Browse By Type</p>
          <h1 className="font-display text-5xl font-semibold text-ink">Our <em className="text-stone">Collections</em></h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cats.map(cat => {
            const count = products.filter(p => p.category === cat).length;
            return (
              <button key={cat} onClick={() => setSelected(cat)}
                className="group relative rounded-2xl overflow-hidden aspect-video bg-mist hover:shadow-xl transition-all duration-300 text-left">
                <img src={collectionImages[cat]} alt={cat}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5">
                  <h3 className="font-display text-2xl font-semibold text-white">{cat} Sarees</h3>
                  <p className="font-body text-sm text-white/70">{count} pieces</p>
                </div>
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
