import React from 'react';
import { Calendar, Users, Music, Gift, Sparkles, CheckCircle2 } from 'lucide-react';

interface PrivateEventsProps {
  onOpenReservation: () => void;
}

export const PrivateEventsPage: React.FC<PrivateEventsProps> = ({ onOpenReservation }) => {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Exclusive Gatherings</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-gradient-gold">
          Private Events & Celebrations
        </h1>
        <p className="text-sm text-cream/75 font-light leading-relaxed">
          Host corporate meetups, milestone birthdays, Gujarati Dayro private soirees, and creative workshops at Trio Beans Surat.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-8 rounded-2xl border border-white/10 space-y-4">
          <Gift className="w-8 h-8 text-gold-400" />
          <h3 className="font-serif text-xl font-bold">Birthday Celebrations</h3>
          <p className="text-xs text-cream/70 leading-relaxed">
            Customized table decoration, molten lava sphere cake show, and curating your favorite soundtrack.
          </p>
        </div>

        <div className="glass-card p-8 rounded-2xl border border-white/10 space-y-4">
          <Users className="w-8 h-8 text-gold-400" />
          <h3 className="font-serif text-xl font-bold">Corporate Meetups</h3>
          <p className="text-xs text-cream/70 leading-relaxed">
            Projector setup, high-speed WiFi, artisanal lunch platters, and quiet networking ambiance.
          </p>
        </div>

        <div className="glass-card p-8 rounded-2xl border border-white/10 space-y-4">
          <Music className="w-8 h-8 text-gold-400" />
          <h3 className="font-serif text-xl font-bold">Private Dayro & Musical Nights</h3>
          <p className="text-xs text-cream/70 leading-relaxed">
            Exclusive booking of our outdoor garden courtyard with private Gujarati folk singer performances.
          </p>
        </div>
      </div>

      <div className="glass-panel p-8 lg:p-12 rounded-3xl text-center space-y-4 border border-gold-500/30">
        <h2 className="font-serif text-3xl font-bold">Plan Your Custom Private Event</h2>
        <p className="text-xs text-cream/70 max-w-md mx-auto">
          Our events team will customize catering menus, decor, lighting, and sound to match your exact vision.
        </p>
        <button
          onClick={onOpenReservation}
          className="px-8 py-3 bg-gold-500 text-coffee-950 font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-gold-400 transition"
        >
          Submit Event Inquiry
        </button>
      </div>
    </div>
  );
};
