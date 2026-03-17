import React from 'react';

const features = [
  { icon: '🚚', title: 'Free Delivery', desc: 'On all orders above ₹999' },
  { icon: '↩️', title: 'Easy Returns', desc: '7-day hassle-free returns' },
  { icon: '🔒', title: 'Secure Payments', desc: '100% encrypted checkout' },
  { icon: '✅', title: 'Certified Genuine', desc: 'Direct from master weavers' },
];

const offers = [
  { code: 'FIRST10', desc: '10% off your first order', gradient: 'from-ink to-stone' },
  { code: 'SILK20',  desc: '20% extra on Silk Sarees', gradient: 'from-amber-800 to-amber-600' },
  { code: 'BRIDE30', desc: '₹500 off Bridal Collection', gradient: 'from-stone to-ink' },
];

export default function Features() {
  const copy = (code) => {
    navigator.clipboard?.writeText(code);
  };

  return (
    <>
      {/* Features */}
      <section className="bg-white py-14 border-y border-mist">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(f => (
              <div key={f.title} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-mist rounded-xl flex items-center justify-center flex-shrink-0 text-xl">{f.icon}</div>
                <div>
                  <p className="font-body font-semibold text-ink text-sm">{f.title}</p>
                  <p className="font-body text-xs text-stone mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sale Banner */}
      <section className="bg-ink py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="font-body text-xs text-stone/60 uppercase tracking-widest mb-2">Limited Time</p>
            <h2 className="font-display text-4xl font-semibold text-white">
              Exclusive <em>Offers</em> For You
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {offers.map(o => (
              <div key={o.code} className={`bg-gradient-to-br ${o.gradient} rounded-2xl p-6 flex items-center justify-between border border-white/10`}>
                <div>
                  <p className="font-body text-xs text-white/50 uppercase tracking-widest mb-1">Coupon Code</p>
                  <p className="font-display text-2xl font-bold text-white mb-1">{o.code}</p>
                  <p className="font-body text-sm text-white/70">{o.desc}</p>
                </div>
                <button onClick={() => copy(o.code)}
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-body font-medium px-4 py-2 rounded-xl transition-all flex-shrink-0">
                  Copy
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
