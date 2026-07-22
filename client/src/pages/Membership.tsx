import React from 'react';
import { Crown, Check, Star, Shield } from 'lucide-react';

export const MembershipPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Exclusive Loyalty</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-gradient-gold">
          Trio Beans Club
        </h1>
        <p className="text-sm text-cream/75 font-light leading-relaxed">
          Elevate your daily coffee ritual with member-only privileges, secret menu access, reserved parking in Surat, and invitation-only Gujarati Dayro front row seats.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-cream/60">Tier 1</span>
            <h3 className="font-serif text-2xl font-bold text-cream mt-1">Silver Beans</h3>
            <div className="mt-2 text-gold-400 font-mono text-xl font-bold">Complimentary</div>
          </div>
          <ul className="space-y-3 text-xs text-cream/70">
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-gold-500" /> Earn 5% Cashback in Beans Points</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-gold-500" /> Free Birthday Espresso & Pastry</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-gold-500" /> High-speed WiFi Access</li>
          </ul>
          <button className="w-full py-3 bg-coffee-900 border border-white/10 text-cream font-bold text-xs rounded-xl hover:border-gold-500 transition">
            Join Free
          </button>
        </div>

        <div className="glass-card rounded-3xl p-8 border border-gold-500 bg-coffee-900/90 shadow-2xl scale-105 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold-400">Popular</span>
            <h3 className="font-serif text-2xl font-bold text-cream mt-1">Gold Roast</h3>
            <div className="mt-2 text-gold-400 font-mono text-xl font-bold">₹1,999 / Year</div>
          </div>
          <ul className="space-y-3 text-xs text-cream/80">
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-gold-500" /> Earn 12% Cashback in Beans Points</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-gold-500" /> 1 Free Specialty Pour-Over Every Week</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-gold-500" /> Priority Table & Workstation Reservations</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-gold-500" /> 15% Off Gujarati Dayro Passes</li>
          </ul>
          <button className="w-full py-3 bg-gold-500 text-coffee-950 font-bold text-xs rounded-xl hover:bg-gold-400 transition">
            Become Gold Member
          </button>
        </div>

        <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-cream/60">Tier 3</span>
            <h3 className="font-serif text-2xl font-bold text-cream mt-1">Platinum VIP</h3>
            <div className="mt-2 text-gold-400 font-mono text-xl font-bold">₹4,999 / Year</div>
          </div>
          <ul className="space-y-3 text-xs text-cream/70">
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-gold-500" /> Earn 20% Cashback on All Orders</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-gold-500" /> Unlimited Free Cold Brew Nitro Top-ups</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-gold-500" /> Reserved VIP Booths & Valet Parking</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-gold-500" /> VIP Front Row Seats at Dayro Nights</li>
          </ul>
          <button className="w-full py-3 bg-coffee-900 border border-white/10 text-cream font-bold text-xs rounded-xl hover:border-gold-500 transition">
            Apply For VIP
          </button>
        </div>
      </div>
    </div>
  );
};
