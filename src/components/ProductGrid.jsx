import React, { useState } from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products }) {
  const [sort, setSort] = useState('default');

  const sorted = [...products].sort((a, b) => {
    if (sort === 'low')    return a.price - b.price;
    if (sort === 'high')   return b.price - a.price;
    if (sort === 'disc')   return b.discount - a.discount;
    if (sort === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Section heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-body text-xs text-stone uppercase tracking-widest mb-2">Our Collection</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ink leading-tight">
            Handpicked <em className="text-stone">Sarees</em>
          </h2>
          <p className="font-body text-sm text-stone mt-2">{products.length} pieces available</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-body text-xs text-stone hidden sm:block">Sort:</span>
          <select value={sort} onChange={e => setSort(e.target.value)}
            className="font-body text-sm bg-white border border-mist rounded-xl px-4 py-2.5 text-ink focus:outline-none focus:border-stone/50 cursor-pointer">
            <option value="default">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="disc">Highest Discount</option>
            <option value="rating">Best Rated</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {sorted.length === 0 ? (
        <div className="text-center py-28">
          <p className="font-display text-5xl font-semibold text-stone/30 mb-4">No sarees found</p>
          <p className="font-body text-sm text-stone">Try a different category filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {sorted.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
