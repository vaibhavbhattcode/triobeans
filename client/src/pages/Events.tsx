import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { EventType } from '../types';
import { Calendar, Clock, MapPin, Ticket, Sparkles, Users } from 'lucide-react';

interface EventsProps {
  onOpenReservation: () => void;
}

export const EventsPage: React.FC<EventsProps> = ({ onOpenReservation }) => {
  const [events, setEvents] = useState<EventType[]>([]);
  const [activeType, setActiveType] = useState<string>('All');

  useEffect(() => {
    apiService.getEvents().then((res) => {
      if (res.success) {
        setEvents(res.data);
      }
    });
  }, []);

  const types = ['All', 'Gujarati Dayro', 'Live Music', 'Open Mic', 'Standup Comedy', 'Workshop'];

  const filtered = events.filter((e) => activeType === 'All' || e.type === activeType);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Cultural & Music Gatherings</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-gradient-gold">
          Live Events & Gujarati Dayro
        </h1>
        <p className="text-sm text-cream/70 font-light leading-relaxed">
          From traditional Gujarati Dayro folk storytelling to acoustic jazz, open mic comedy nights, and barista workshops in Surat.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {types.map((type) => (
          <button
            key={type}
            onClick={() => setActiveType(type)}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-xl whitespace-nowrap transition border ${
              activeType === type
                ? 'bg-gold-500 text-coffee-950 border-gold-500 font-bold'
                : 'bg-coffee-900 border-white/10 text-cream/70 hover:border-gold-500/40'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((evt) => (
          <div key={evt._id} className="glass-card rounded-2xl overflow-hidden border border-white/10 flex flex-col justify-between">
            <div className="relative h-56">
              <img src={evt.image} alt={evt.title} className="w-full h-full object-cover" />
              <span className="absolute top-3 right-3 px-3 py-1 bg-coffee-950/80 backdrop-blur-md text-[10px] uppercase font-bold text-gold-400 border border-gold-500/30 rounded-md">
                {evt.type}
              </span>
            </div>
            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-gold-400 font-semibold">
                  <Calendar className="w-3.5 h-3.5" /> {evt.date} • {evt.time}
                </div>
                <h3 className="font-serif text-xl font-bold text-cream">{evt.title}</h3>
                {evt.artist && (
                  <p className="text-xs text-gold-300 font-medium">Performed by: {evt.artist}</p>
                )}
                <p className="text-xs text-cream/70 leading-relaxed">{evt.description}</p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs text-cream/50 block">Pass Price</span>
                  <span className="font-mono text-gold-400 font-bold text-base">
                    {evt.price === 0 ? 'Free Entry' : `₹${evt.price}`}
                  </span>
                </div>
                <button
                  onClick={onOpenReservation}
                  className="px-4 py-2 bg-gold-500 text-coffee-950 font-bold text-xs rounded-xl hover:bg-gold-400 transition"
                >
                  Book Pass
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
