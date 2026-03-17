import React from 'react';
import ProductGrid from '../components/ProductGrid';
import { products } from '../data/products';

export default function NewArrivalsPage() {
  const newProducts = products.filter(p => p.badge === 'New' || p.badge === 'Trending');

  return (
    <div className="pt-20 lg:pt-24 bg-cream min-h-screen">
      <div className="bg-white border-b border-mist py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-body text-xs text-stone uppercase tracking-widest mb-2">Just Dropped</p>
          <h1 className="font-display text-5xl font-semibold text-ink">New <em className="text-stone">Arrivals</em></h1>
          <p className="font-body text-sm text-stone mt-2">Fresh designs added every week — be the first to shop.</p>
        </div>
      </div>

      {/* Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="rounded-2xl overflow-hidden relative h-48 sm:h-64 bg-ink flex items-center">
          <img src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1400&h=400&fit=crop&auto=format&q=80"
            className="absolute inset-0 w-full h-full object-cover opacity-40" alt="" />
          <div className="relative z-10 px-8 sm:px-12">
            <p className="font-body text-xs text-white/60 uppercase tracking-widest mb-2">This Season</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-3">New Season, New You</h2>
            <span className="font-body text-sm text-white/80 bg-white/10 border border-white/20 px-4 py-2 rounded-full">Explore {newProducts.length} new pieces</span>
          </div>
        </div>
      </div>

      <ProductGrid products={newProducts} />
    </div>
  );
}
