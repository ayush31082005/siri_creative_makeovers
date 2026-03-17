import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Cart({ isOpen, onClose }) {
  const { items, removeFromCart, updateQty, clearCart, totalItems, totalPrice } = useCart();
  const [ordered, setOrdered] = useState(false);

  const handleOrder = () => {
    setOrdered(true);
    setTimeout(() => { clearCart(); setOrdered(false); onClose(); }, 2800);
  };

  if (!isOpen) return null;

  const delivery = totalPrice >= 999 ? 0 : 99;
  const total = totalPrice + delivery;

  return (
    <>
      <div className="fixed inset-0 bg-ink/40 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-full sm:w-[400px] bg-white z-50 shadow-2xl flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-mist">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Your Cart</h2>
            <p className="font-body text-xs text-stone">{totalItems} {totalItems === 1 ? 'item' : 'items'}</p>
          </div>
          <button onClick={onClose}
            className="w-9 h-9 bg-mist hover:bg-stone/20 rounded-full flex items-center justify-center transition-colors">
            <svg className="w-4 h-4 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Order success overlay */}
        {ordered && (
          <div className="absolute inset-0 bg-white z-10 flex flex-col items-center justify-center gap-4">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl">✓</div>
            <h3 className="font-display text-3xl font-semibold text-ink">Order Placed!</h3>
            <p className="font-body text-sm text-stone text-center px-10">
              Your saree order has been confirmed. Delivery in 3–5 business days.
            </p>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="w-20 h-20 bg-mist rounded-full flex items-center justify-center text-4xl">🛒</div>
              <h3 className="font-display text-2xl font-semibold text-stone">Your cart is empty</h3>
              <p className="font-body text-sm text-stone/70">Browse our collection and add sarees you love!</p>
              <button onClick={onClose}
                className="bg-ink text-white font-body font-medium px-6 py-3 rounded-full text-sm hover:bg-stone transition-colors">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.id} className="flex gap-3 p-3 rounded-xl border border-mist hover:border-stone/30 transition-colors">
                  <div className="w-20 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-mist">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-xs text-stone uppercase tracking-wider mb-0.5">{item.category}</p>
                    <h4 className="font-display font-semibold text-ink text-base leading-tight mb-1 line-clamp-2">{item.name}</h4>
                    <p className="font-display font-bold text-ink text-lg">₹{item.price.toLocaleString()}</p>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1 bg-mist rounded-full px-2 py-1">
                        <button onClick={() => updateQty(item.id, item.qty - 1)}
                          className="w-6 h-6 flex items-center justify-center text-ink hover:text-stone font-semibold transition-colors text-lg leading-none">−</button>
                        <span className="font-body text-sm w-5 text-center text-ink">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, item.qty + 1)}
                          className="w-6 h-6 flex items-center justify-center text-ink hover:text-stone font-semibold transition-colors text-lg leading-none">+</button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)}
                        className="font-body text-xs text-stone/60 hover:text-red-500 transition-colors underline underline-offset-2">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-mist px-5 py-5 bg-white">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between font-body text-sm text-stone">
                <span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-body text-sm">
                <span className="text-stone">Delivery</span>
                <span className={delivery === 0 ? 'text-green-600 font-medium' : 'text-stone'}>
                  {delivery === 0 ? 'Free' : `₹${delivery}`}
                </span>
              </div>
              <div className="flex justify-between font-display font-bold text-xl text-ink pt-2 border-t border-mist">
                <span>Total</span><span>₹{total.toLocaleString()}</span>
              </div>
            </div>

            {delivery > 0 && (
              <p className="font-body text-xs text-amber-700 bg-amber-50 border border-amber-100 px-3 py-2 rounded-lg mb-4 text-center">
                Add ₹{(999 - totalPrice).toLocaleString()} more for free delivery!
              </p>
            )}

            <button onClick={handleOrder}
              className="w-full bg-ink text-white font-body font-medium py-4 rounded-2xl hover:bg-stone transition-all text-sm tracking-wide hover:scale-[1.01] active:scale-95">
              Place Order →
            </button>
            <button onClick={clearCart}
              className="w-full mt-2 font-body text-xs text-stone/50 hover:text-red-500 transition-colors py-2">
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
