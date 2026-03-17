import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import Footer from './components/Footer';
import Home from './pages/Home';
import ShopPage from './pages/ShopPage';
import NewArrivalsPage from './pages/NewArrivalsPage';
import CollectionsPage from './pages/CollectionsPage';
import AboutPage from './pages/AboutPage';

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'shop':        return <ShopPage />;
      case 'new-arrivals': return <NewArrivalsPage />;
      case 'collections': return <CollectionsPage />;
      case 'about':       return <AboutPage />;
      default:            return <Home />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar onCartOpen={() => setCartOpen(true)} onNavigate={setCurrentPage} currentPage={currentPage} />
        <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
        <div className="flex-1">{renderPage()}</div>
        <Footer onNavigate={setCurrentPage} />
      </div>
    </CartProvider>
  );
}
