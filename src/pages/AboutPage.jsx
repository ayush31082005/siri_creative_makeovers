import React from 'react';

// const team = [
//   { name: 'Priya Sharma', role: 'Founder & Creative Director', emoji: '👩‍🎨' },
//   { name: 'Ravi Kumar', role: 'Master Weaver & Artisan Lead', emoji: '🧶' },
//   { name: 'Meena Patel', role: 'Head of Curation', emoji: '👗' },
// ];

export default function AboutPage() {
  return (
    <div className="pt-20 lg:pt-24 bg-cream min-h-screen">
      {/* Hero */}
      <div className="relative h-64 sm:h-80 overflow-hidden bg-ink">
        <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1400&h=500&fit=crop&auto=format&q=80"
          className="absolute inset-0 w-full h-full object-cover opacity-30" alt="" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          {/* <p className="font-body text-xs text-white/50 uppercase tracking-widest mb-3">Est. 2015, Varanasi</p> */}
          <h1 className="font-display text-5xl sm:text-6xl font-semibold text-white">Our <em>Story</em></h1>
        </div>
      </div>

      {/* Story */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <p className="font-body text-xs text-stone uppercase tracking-widest mb-4">Who We Are</p>
        <h2 className="font-display text-4xl font-semibold text-ink mb-6">
          Celebrating India's <em className="text-stone">Weaving Heritage</em>
        </h2>
        <p className="font-body text-base text-stone leading-relaxed mb-4">
          siri_creative_makeovers was born from a deep love for India's handloom traditions. Founded in the historic city of Varanasi, we work directly with master weavers  families who have practiced their craft for generations.
        </p>
        <p className="font-body text-base text-stone leading-relaxed">
          Every saree in our collection is handpicked for its quality, artistry, and authenticity. We believe that wearing a handwoven saree is not just a fashion choice  it's a celebration of living heritage and support for the artisans who keep these traditions alive.
        </p>
      </div>

      {/* Values */}
      <div className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-body text-xs text-stone uppercase tracking-widest text-center mb-8">What Drives Us</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { icon: '🤝', title: 'Artisan First', desc: 'We pay fair wages directly to weavers and support their craft communities.' },
              { icon: '✅', title: 'Genuine Quality', desc: 'Every saree is verified for authenticity before it reaches your door.' },
              { icon: '🌿', title: 'Sustainable Craft', desc: 'Natural fibres, traditional dyes, and eco-conscious packaging.' },
            ].map(v => (
              <div key={v.title} className="text-center">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-display text-xl font-semibold text-ink mb-2">{v.title}</h3>
                <p className="font-body text-sm text-stone leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="font-body text-xs text-stone uppercase tracking-widest text-center mb-2">Meet The Team</p>
        <h2 className="font-display text-4xl font-semibold text-ink text-center mb-10">The People Behind <em className="text-stone">Rangoli</em></h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {team.map(t => (
            <div key={t.name} className="bg-white rounded-2xl p-6 text-center border border-mist hover:border-stone/30 hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-mist rounded-full flex items-center justify-center text-3xl mx-auto mb-4">{t.emoji}</div>
              <h3 className="font-display text-lg font-semibold text-ink">{t.name}</h3>
              <p className="font-body text-xs text-stone mt-1">{t.role}</p>
            </div>
          ))}
        </div>
      </div> */}

      {/* Contact strip */}
      <div className="bg-ink py-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-semibold text-white mb-3">Get In Touch</h2>
          <p className="font-body text-sm text-stone/60 mb-6">We'd love to hear from you  questions, feedback, or custom orders.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {/* <a href="mailto:hello@rangolisarees.in" className="bg-white text-ink font-body font-medium px-6 py-3 rounded-full text-sm hover:bg-mist transition-colors">
              siri_creative_makeovers
            </a> */}
            <a href="tel:+91738222299" className="bg-white/10 border border-white/20 text-white font-body font-medium px-6 py-3 rounded-full text-sm hover:bg-white/20 transition-colors">
              📞 91 738222299"
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
