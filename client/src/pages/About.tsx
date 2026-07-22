import React from 'react';
import { Coffee, Award, ShieldCheck, Heart, Users, Compass } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="pt-28 pb-20 space-y-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Our Heritage & Craft</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-gradient-gold">
          The Trio Beans Story
        </h1>
        <p className="text-base text-cream/75 leading-relaxed font-light">
          Rooted in Surat, Gujarat — Trio Beans was crafted to redefine coffee culture in Western India. We combine master roasting, high-speed ergonomic workspace lounge, and authentic cultural celebrations under one roof.
        </p>
      </div>

      {/* 3 Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card p-8 rounded-2xl border border-white/10 space-y-4 text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
            <Coffee className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-cream">1. Artisanal Brews</h3>
          <p className="text-xs text-cream/70 leading-relaxed">
            Directly traded Arabica microlots roasted in small batches to highlight floral notes, caramel sweetness, and rich body.
          </p>
        </div>

        <div className="glass-card p-8 rounded-2xl border border-white/10 space-y-4 text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-cream">2. Work Sanctuary</h3>
          <p className="text-xs text-cream/70 leading-relaxed">
            500 Mbps dedicated fiber internet, universal power docks, ergonomic booths, and silent zones for deep work.
          </p>
        </div>

        <div className="glass-card p-8 rounded-2xl border border-white/10 space-y-4 text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-cream">3. Cultural Connection</h3>
          <p className="text-xs text-cream/70 leading-relaxed">
            Authentic Gujarati Dayro music nights, acoustic sessions, workshops, and community events that bring Surat together.
          </p>
        </div>
      </div>

      {/* Founders Journey Section */}
      <div className="glass-panel p-8 lg:p-12 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-gold-500/20">
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Founders Vision</span>
          <h2 className="font-serif text-3xl font-bold">Born from a Passion for Coffee & Surat Culture</h2>
          <p className="text-sm text-cream/75 leading-relaxed">
            "When we designed Trio Beans, we envisioned a space that didn't compromise. It had to serve coffee as good as Melbourne or Milan, offer a workspace cleaner and faster than top Silicon Valley hubs, and preserve the warm, hospitable soul of Gujarati tradition."
          </p>
          <div className="pt-2 text-xs font-bold text-gold-300">
            — Aarav & Riya Shah, Co-Founders of Trio Beans
          </div>
        </div>
        <div className="lg:col-span-6">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
            alt="Founders of Trio Beans"
            className="w-full h-80 object-cover rounded-2xl border border-white/10"
          />
        </div>
      </div>
    </div>
  );
};
