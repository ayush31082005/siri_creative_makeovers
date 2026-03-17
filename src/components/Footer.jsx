import React from 'react';

export default function Footer({ onNavigate }) {
  const nav = (page) => { onNavigate(page); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <footer className="bg-[#111111] text-white">

      {/* Top accent line */}
      <div className="h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* ── Brand ── */}
          <div>
            <button onClick={() => nav('home')} className="flex items-center gap-3 mb-6 group">
              <div className="w-11 h-11 bg-white/15 rounded-full flex items-center justify-center text-xl group-hover:bg-white/25 transition-colors">🪷</div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white tracking-tight">siri_creative_makeovers</h3>
                {/* <p className="font-body text-xs text-amber-400 tracking-[0.18em] uppercase font-semibold">Sarees</p> */}
              </div>
            </button>
            <p className="font-body text-sm text-white/70 leading-relaxed mb-6 font-medium">
              Celebrating India's finest weaving traditions — handcrafted sarees delivered to your door since 2015.
            </p>
            {/* <div className="flex gap-2">
              {[
                { l: 'f', title: 'Facebook' },
                { l: 'in', title: 'Instagram' },
                { l: 'tw', title: 'Twitter' },
                { l: 'yt', title: 'YouTube' },
              ].map(s => (
                <a key={s.l} href="#" title={s.title}
                  className="w-9 h-9 bg-white/10 hover:bg-amber-500 rounded-full flex items-center justify-center text-xs font-body font-bold text-white/70 hover:text-white transition-all duration-200">
                  {s.l}
                </a>
              ))}
            </div> */}
          </div>

          {/* ── Quick Links ── */}
          <div>
            <h4 className="font-body font-bold text-white text-sm mb-5 uppercase tracking-[0.15em]">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', page: 'home' },
                { label: 'Shop All', page: 'shop' },
                { label: 'New Arrivals', page: 'new-arrivals' },
                { label: 'Collections', page: 'collections' },
                { label: 'About Us', page: 'about' },
              ].map(({ label, page }) => (
                <li key={page}>
                  <button onClick={() => nav(page)}
                    className="font-body text-sm font-semibold text-white/65 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-4 h-px bg-white/20 group-hover:bg-amber-400 group-hover:w-6 transition-all duration-200" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Categories ── */}
          <div>
            <h4 className="font-body font-bold text-white text-sm mb-5 uppercase tracking-[0.15em]">
              Categories
            </h4>
            <ul className="space-y-3">
              {['Silk Sarees', 'Banarasi Sarees', 'Cotton Sarees', 'Chiffon Sarees', 'Georgette Sarees', 'Kanjivaram Sarees'].map(c => (
                <li key={c}>
                  <button onClick={() => nav('collections')}
                    className="font-body text-sm font-semibold text-white/65 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-4 h-px bg-white/20 group-hover:bg-amber-400 group-hover:w-6 transition-all duration-200" />
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Newsletter + Contact ── */}
          <div>
            <h4 className="font-body font-bold text-white text-sm mb-5 uppercase tracking-[0.15em]">
              Stay Updated
            </h4>
            <p className="font-body text-sm font-medium text-white/65 mb-4 leading-relaxed">
              Get sale alerts and new arrivals in your inbox.
            </p>
            <div className="flex gap-2 mb-7">
              <input type="email" placeholder="Your email address"
                className="flex-1 bg-white/10 border border-white/15 hover:border-white/30 focus:border-amber-400 rounded-xl px-3 py-2.5 text-sm font-body font-medium text-white placeholder-white/35 outline-none transition-colors min-w-0" />
              <button className="bg-amber-500 hover:bg-amber-400 text-white px-4 py-2.5 rounded-xl font-body font-bold text-sm transition-colors flex-shrink-0 shadow-lg shadow-amber-900/30">
                →
              </button>
            </div>

            {/* Contact */}
            <div className="space-y-3">
              {[
                {
                  icon: <span>📞</span>,
                  text: '+91 98765 43210',
                  link: null,
                  bold: true
                },

                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24">
                      <defs>
                        <linearGradient id="instaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f09433" />
                          <stop offset="25%" stopColor="#e6683c" />
                          <stop offset="50%" stopColor="#dc2743" />
                          <stop offset="75%" stopColor="#cc2366" />
                          <stop offset="100%" stopColor="#bc1888" />
                        </linearGradient>
                      </defs>
                      <path fill="url(#instaGradient)" d="M7.75 2C4.678 2 2 4.678 2 7.75v8.5C2 19.322 4.678 22 7.75 22h8.5C19.322 22 22 19.322 22 16.25v-8.5C22 4.678 19.322 2 16.25 2h-8.5zm4.25 5a5 5 0 100 10 5 5 0 000-10zm6.5-1.5a1 1 0 100 2 1 1 0 000-2z" />
                    </svg>
                  ),
                  text: 'siri_creative_makeovers',
                  link: 'https://instagram.com/siri_creative_makeovers',
                  bold: false
                },

                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#FF0000">
                      <path d="M23.5 6.2s-.2-1.6-.8-2.3c-.8-.9-1.7-.9-2.1-1C17.7 2.6 12 2.6 12 2.6h0s-5.7 0-8.6.3c-.4.1-1.3.1-2.1 1C.7 4.6.5 6.2.5 6.2S.2 8 .2 9.8v1.5C.2 13 .5 14.8.5 14.8s.2 1.6.8 2.3c.8.9 1.9.9 2.4 1 1.8.2 7.6.3 7.6.3s5.7 0 8.6-.3c.4-.1 1.3-.1 2.1-1 .6-.7.8-2.3.8-2.3s.3-1.8.3-3.5V9.8c0-1.8-.3-3.6-.3-3.6zM9.5 14.5V7.9l6.3 3.3-6.3 3.3z" />
                    </svg>
                  ),
                  text: 'Siri creative makeovers',
                  link: 'https://youtube.com/@yourchannel', // 👈 yaha apna channel link daalo
                  bold: false
                },
              ].map(({ icon, text, link, bold }) => (
                <div key={text} className="flex items-center gap-3">
                  <span>{icon}</span>

                  {link ? (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-sm text-white/70 hover:text-white hover:underline"
                    >
                      {text}
                    </a>
                  ) : (
                    <span className={`font-body text-sm ${bold ? 'font-semibold text-white/85' : 'font-medium text-white/60'}`}>
                      {text}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="border-t border-white/10" />

      {/* ── Bottom bar ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-xs font-semibold text-white/40">
          © 2026 <span className="text-white/60">siri_creative_makeovers</span>. All rights reserved.
        </p>
        <div className="flex flex-wrap justify-center gap-5">
          {['Privacy Policy', 'Terms of Service', 'Return Policy'].map(l => (
            <a key={l} href="#"
              className="font-body text-xs font-semibold text-white/40 hover:text-white/80 transition-colors">
              {l}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="font-body text-xs font-bold text-white/40 uppercase tracking-wider">Pay via</span>
          {['UPI', 'Card', 'NetBanking'].map(p => (
            <span key={p} className="bg-white/10 px-2 py-1 rounded font-body text-xs font-bold text-white/60">{p}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
