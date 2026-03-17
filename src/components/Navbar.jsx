import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

const navLinks = [
  { label: 'Shop', page: 'shop' },
  { label: 'New Arrivals', page: 'new-arrivals' },
  { label: 'Collections', page: 'collections' },
  { label: 'About Us', page: 'about' },
];

export default function Navbar({ onCartOpen, onNavigate, currentPage }) {
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page) => {
    onNavigate(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-cream/80 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <button onClick={() => handleNav('home')} className="flex items-center gap-2 group">
            {/* <div className="w-9 h-9 bg-ink rounded-full flex items-center justify-center">
              <span className="text-white text-lg">🪷</span>
            </div> */}
            <div>
              <span className="font-display text-2xl font-bold text-ink tracking-tight">siri_creative_makeovers</span>
              {/* <span className="hidden sm:inline font-body text-xs text-stone ml-1 tracking-widest uppercase">Sarees</span> */}
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, page }) => (
              <button key={page} onClick={() => handleNav(page)}
                className={`font-body text-sm font-medium transition-colors relative group ${currentPage === page ? 'text-ink' : 'text-stone hover:text-ink'}`}>
                {label}
                <span className={`absolute -bottom-0.5 left-0 h-px bg-ink transition-all duration-300 ${currentPage === page ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </button>
            ))}
          </nav>

          {/* Search bar – desktop */}
          <div className="hidden lg:flex items-center bg-mist border border-transparent hover:border-stone/30 rounded-full px-4 py-2 gap-2 w-52 transition-all">
            <svg className="w-4 h-4 text-stone flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input className="bg-transparent text-sm font-body text-ink placeholder-stone/60 outline-none w-full" placeholder="Search sarees…" />
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Wishlist */}
            <button className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full hover:bg-mist transition-colors">
              <svg className="w-5 h-5 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            {/* Cart */}
            <button onClick={onCartOpen}
              className="relative flex items-center gap-2 bg-ink text-white px-4 py-2 rounded-full hover:bg-stone transition-colors text-sm font-body font-medium">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="bg-accent text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-mist transition-colors">
              <svg className="w-5 h-5 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-mist py-3 bg-white/98 backdrop-blur-md">
            <div className="flex flex-col gap-1 px-2">
              {navLinks.map(({ label, page }) => (
                <button key={page} onClick={() => handleNav(page)}
                  className={`text-left font-body text-sm font-medium px-3 py-2.5 rounded-lg transition-all
                    ${currentPage === page ? 'bg-ink text-white' : 'text-stone hover:bg-mist hover:text-ink'}`}>
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-3 px-5">
              <div className="flex items-center bg-mist rounded-full px-4 py-2.5 gap-2">
                <svg className="w-4 h-4 text-stone" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input className="bg-transparent text-sm font-body text-ink placeholder-stone/60 outline-none w-full" placeholder="Search sarees…" />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
