import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { badgeColors } from '../data/products';

// Fallback placeholder when image fails
const FALLBACK = 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=800&fit=crop&auto=format&q=80';

export default function ProductCard({ product, index }) {
  const { addToCart, items } = useCart();
  const [wishlist, setWishlist] = useState(false);
  const [added, setAdded]       = useState(false);
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const inCart = items.some(i => i.id === product.id);

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const Stars = () => Array.from({ length: 5 }, (_, i) => (
    <svg key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-amber-500' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  ));

  return (
    <div className="product-card group bg-white rounded-2xl overflow-hidden border border-mist hover:border-stone/30 hover:shadow-xl transition-all duration-300">

      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>

        {/* Shimmer while loading */}
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 img-loading flex flex-col items-center justify-center gap-2">
            <span className="text-4xl opacity-20">🪷</span>
          </div>
        )}

        <img
          src={imgError ? FALLBACK : product.image}
          alt={product.name}
          onLoad={() => setImgLoaded(true)}
          onError={() => { setImgError(true); setImgLoaded(true); }}
          className={`product-img w-full h-full object-cover transition-all duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-ink/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-5">
          <button onClick={handleAdd}
            className="bg-white text-ink font-body font-semibold px-6 py-2.5 rounded-full text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-ink hover:text-white shadow-lg">
            {inCart ? '✓ In Cart' : 'Add to Cart'}
          </button>
        </div>

        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-3 left-3 text-xs font-body font-semibold px-2.5 py-1 rounded-full ${badgeColors[product.badge]}`}>
            {product.badge}
          </span>
        )}

        {/* Discount */}
        <span className="absolute top-3 right-10 bg-white/90 backdrop-blur-sm text-ink text-xs font-body font-bold px-2 py-1 rounded-full border border-mist">
          -{product.discount}%
        </span>

        {/* Wishlist */}
        <button onClick={(e) => { e.stopPropagation(); setWishlist(!wishlist); }}
          className="absolute top-3 right-3 w-7 h-7 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform">
          <svg className={`w-3.5 h-3.5 transition-colors ${wishlist ? 'text-red-500 fill-red-500' : 'text-stone'}`}
            fill={wishlist ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <span className="font-body text-xs text-stone uppercase tracking-wider">{product.category}</span>
          <span className="font-body text-xs text-stone/60">{product.color}</span>
        </div>
        <h3 className="font-display font-semibold text-ink text-lg leading-tight mb-1 line-clamp-1">{product.name}</h3>
        <p className="font-body text-xs text-stone mb-3 line-clamp-2 leading-relaxed">{product.description}</p>

        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex gap-0.5"><Stars /></div>
          <span className="font-body text-xs text-stone">{product.rating} ({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="font-display text-xl font-bold text-ink">₹{product.price.toLocaleString()}</span>
            <span className="font-body text-xs text-stone/50 line-through ml-2">₹{product.originalPrice.toLocaleString()}</span>
          </div>
          <button onClick={handleAdd}
            className={`px-4 py-2 rounded-full text-xs font-body font-semibold transition-all duration-200
              ${added ? 'bg-green-600 text-white scale-95'
                : inCart ? 'bg-mist text-stone border border-stone/20'
                : 'bg-ink text-white hover:bg-stone hover:scale-105'}`}>
            {added ? '✓ Added' : inCart ? 'In Cart' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
}
