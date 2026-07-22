import React from 'react';
import { Wifi, Zap, Volume2, ShieldCheck, Clock, Coffee, Check, Laptop } from 'lucide-react';

interface WorkProps {
  onOpenReservation: () => void;
}

export const WorkFromCafePage: React.FC<WorkProps> = ({ onOpenReservation }) => {
  const packages = [
    {
      name: 'Day Pass Nomad',
      price: '₹499',
      period: 'Per Day',
      perks: ['Unlimited 500 Mbps WiFi', '₹400 Full Food/Coffee Credit', 'Ergonomic Desk Power Dock', 'Access to Silent Workstation Area']
    },
    {
      name: 'Weekly Founder Pass',
      price: '₹2,499',
      period: '7 Days Access',
      perks: ['Dedicated Desk Reservation', '₹2,000 Food & Drink Credit', 'High-Speed Fiber Pass', '1 Hour Private Meeting Booth Access']
    },
    {
      name: 'Monthly Executive Club',
      price: '₹8,999',
      period: '30 Days Access',
      perks: ['VIP Reserved Pod with Name Plate', '₹7,500 Food & Beverage Credit', 'Unlimited Nitro Brew Perks', '4 Hours Meeting Booth Access', 'Priority Event Night Access']
    }
  ];

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-400">High Productivity Haven</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-gradient-gold">
          Work From Trio Beans
        </h1>
        <p className="text-sm text-cream/75 leading-relaxed font-light">
          Surat’s premier hybrid workspace where high-speed tech meets artisanal coffee roasts and comfortable ergonomics.
        </p>
      </div>

      {/* Feature Specs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-card p-6 rounded-2xl border border-white/10 text-center space-y-2">
          <Wifi className="w-8 h-8 mx-auto text-gold-500" />
          <h3 className="font-serif text-lg font-bold">500 Mbps Fiber</h3>
          <p className="text-xs text-cream/60">Low latency dual-band Wi-Fi 6 router mesh.</p>
        </div>
        <div className="glass-card p-6 rounded-2xl border border-white/10 text-center space-y-2">
          <Zap className="w-8 h-8 mx-auto text-gold-500" />
          <h3 className="font-serif text-lg font-bold">Power Docks</h3>
          <p className="text-xs text-cream/60">Universal AC + Type-C 65W fast charging sockets.</p>
        </div>
        <div className="glass-card p-6 rounded-2xl border border-white/10 text-center space-y-2">
          <Volume2 className="w-8 h-8 mx-auto text-gold-500" />
          <h3 className="font-serif text-lg font-bold">Quiet Acoustic Zone</h3>
          <p className="text-xs text-cream/60">Sound dampening panels for distraction-free focus.</p>
        </div>
        <div className="glass-card p-6 rounded-2xl border border-white/10 text-center space-y-2">
          <Laptop className="w-8 h-8 mx-auto text-gold-500" />
          <h3 className="font-serif text-lg font-bold">Private Call Booths</h3>
          <p className="text-xs text-cream/60">Soundproof pods for private client meetings.</p>
        </div>
      </div>

      {/* Workspace Packages Pricing */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold">Workspace Pass Options</h2>
          <p className="text-xs text-cream/60 mt-1">100% of pass cost is redeemable on food & coffee!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <div
              key={pkg.name}
              className={`glass-card rounded-3xl p-8 border flex flex-col justify-between space-y-6 ${
                idx === 1 ? 'border-gold-500 bg-coffee-900/90 shadow-2xl scale-105' : 'border-white/10'
              }`}
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gold-400">{pkg.period}</span>
                <h3 className="font-serif text-2xl font-bold text-cream mt-1">{pkg.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-mono text-3xl font-bold text-gold-400">{pkg.price}</span>
                </div>
                <ul className="mt-6 space-y-3 text-xs text-cream/80">
                  {pkg.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-gold-500 shrink-0" /> {perk}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={onOpenReservation}
                className="w-full py-3 bg-gold-500 text-coffee-950 font-bold rounded-xl hover:bg-gold-400 transition"
              >
                Reserve Workspace Pass
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
