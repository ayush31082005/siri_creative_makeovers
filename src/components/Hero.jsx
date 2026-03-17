import React, { useState, useEffect, useCallback } from 'react';

// Three confirmed reliable Unsplash saree images
const SLIDE_IMAGES = [
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1600&h=900&fit=crop&auto=format&q=90',
  'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=1600&h=900&fit=crop&auto=format&q=90',
];

const slides = [
  {
    tag: '✦ Grand Sale — Up to 60% Off',
    heading: 'Refined Grace &',
    headingItalic: 'Timeless Elegance',
    desc: 'Discover handwoven sarees crafted by master artisans — where every thread tells a story of heritage and beauty.',
    cta: 'Shop Collection',
    floatLabel: '100% Pure Silk',
    floatSub: 'Handwoven in Varanasi',
  },
  // {
  //   tag: '✦ Bridal Series 2024',
  //   heading: 'Crafted for Your',
  //   headingItalic: 'Most Beautiful Moments',
  //   desc: 'An exclusive bridal collection featuring intricate zari work, rich silk, and colours that celebrate Indian tradition.',
  //   cta: 'Explore Bridal',
  //   floatLabel: 'Bridal Exclusive',
  //   floatSub: 'Starting ₹4,999',
  // },
  {
    tag: '✦ New Arrivals — Fresh Designs',
    heading: 'Where Tradition',
    headingItalic: 'Meets Modern Artistry',
    desc: "Fresh designs inspired by India's rich weaving heritage — reimagined for the contemporary woman.",
    cta: 'See New Arrivals',
    floatLabel: 'Just Arrived',
    floatSub: '50+ New Designs',
  },
];

export default function Hero({ onShopNow }) {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [loaded, setLoaded] = useState([false, false, false]);

  // Eagerly preload all 3 images as soon as component mounts
  useEffect(() => {
    SLIDE_IMAGES.forEach((src, i) => {
      const img = new window.Image();
      img.onload = () => setLoaded(prev => { const n = [...prev]; n[i] = true; return n; });
      img.onerror = () => setLoaded(prev => { const n = [...prev]; n[i] = true; return n; }); // show anyway
      img.src = src;
    });
  }, []);

  const goTo = useCallback((idx) => {
    setVisible(false);
    setTimeout(() => { setCurrent(idx); setVisible(true); }, 380);
  }, []);

  useEffect(() => {
    const t = setInterval(() => goTo((current + 1) % slides.length), 5800);
    return () => clearInterval(t);
  }, [current, goTo]);

  const s = slides[current];

  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center bg-[#1a1a1a]">

      {/* ── Background images stacked, crossfade ── */}
      {SLIDE_IMAGES.map((src, i) => (
        <div key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current && visible ? 'opacity-100' : 'opacity-0'}`}>
          {/* The actual image fills the full section */}
          <img
            src={src}
            alt=""
            className="w-full h-full object-cover object-center"
            style={{ display: 'block', minHeight: '100vh', minWidth: '100%' }}
          />
        </div>
      ))}

      {/* ── Gradient overlay: dark on left + subtle top/bottom vignette ── */}
      <div className="absolute inset-0 z-10"
        style={{
          background: 'linear-gradient(to right, rgba(240,238,235,0.97) 0%, rgba(240,238,235,0.82) 38%, rgba(240,238,235,0.35) 65%, rgba(240,238,235,0.05) 100%)',
        }} />
      <div className="absolute inset-0 z-10"
        style={{ background: 'linear-gradient(to bottom, rgba(26,26,26,0.18) 0%, transparent 18%, transparent 80%, rgba(26,26,26,0.22) 100%)' }} />

      {/* ── Large watermark number ── */}
      <div className="absolute right-8 bottom-16 z-10 hidden lg:block font-display font-bold leading-none select-none pointer-events-none"
        style={{ fontSize: '200px', color: 'rgba(26,26,26,0.04)' }}>
        0{current + 1}
      </div>

      {/* ── Content ── */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-28 pb-24 w-full">
        <div className="max-w-[580px]">

          {/* Tag */}
          <p className={`font-body text-xs tracking-[0.22em] uppercase text-stone mb-5 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
            {s.tag}
          </p>

          {/* Heading */}
          <div className={`mb-6 transition-all duration-500 delay-75 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h1 className="font-display font-semibold text-ink leading-[1.05]">
              <span className="block text-5xl sm:text-6xl lg:text-[72px]">{s.heading}</span>
              <span className="block text-5xl sm:text-6xl lg:text-[72px] italic text-stone/80">{s.headingItalic}</span>
            </h1>
          </div>

          {/* Desc */}
          <p className={`font-body text-base text-stone leading-relaxed mb-8 max-w-md transition-all duration-500 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
            {s.desc}
          </p>

          {/* CTAs */}
          <div className={`flex flex-wrap items-center gap-4 mb-12 transition-all duration-500 delay-150 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
            <button onClick={onShopNow}
              className="inline-flex items-center gap-2 bg-ink text-white font-body font-medium px-7 py-3.5 rounded-full hover:bg-stone transition-all text-sm tracking-wide shadow-lg">
              {s.cta}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button className="font-body text-sm text-stone hover:text-ink transition-colors underline underline-offset-4">
              View Lookbook →
            </button>
          </div>

          {/* Stats */}
          <div className={`flex gap-8 transition-all duration-500 delay-200 ${visible ? 'opacity-100' : 'opacity-0'}`}>
            {[['500+', 'Designs'], ['60%', 'Max Off'], ['10k+', 'Happy Customers']].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-2xl font-bold text-ink">{n}</div>
                <div className="font-body text-xs text-stone tracking-wider">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Floating card (bottom right of text area) ── */}
      <div className={`absolute bottom-10 right-6 sm:right-12 z-20
        bg-white/90 backdrop-blur-md rounded-2xl px-5 py-4 shadow-xl border border-white/60
        flex items-center gap-4 transition-all duration-500 delay-300
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0 text-xl">🪷</div>
        <div>
          <p className="font-body text-sm font-semibold text-ink">{s.floatLabel}</p>
          <p className="font-body text-xs text-stone">{s.floatSub}</p>
        </div>
      </div>

      {/* ── Prev / Next arrows ── */}
      <button onClick={() => goTo((current - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow hover:bg-white transition-all">
        <svg className="w-4 h-4 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button onClick={() => goTo((current + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow hover:bg-white transition-all">
        <svg className="w-4 h-4 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* ── Dots ── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-300 ${i === current ? 'w-7 h-2.5 bg-ink' : 'w-2.5 h-2.5 bg-ink/30 hover:bg-ink/60'}`} />
        ))}
      </div>
    </section>
  );
}
