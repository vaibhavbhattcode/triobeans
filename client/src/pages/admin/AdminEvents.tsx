import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { apiService } from '../../services/api';
import { EventType } from '../../types';
import { Plus, Calendar, Music } from 'lucide-react';

export const AdminEvents: React.FC = () => {
  const [events, setEvents] = useState<EventType[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    type: 'Gujarati Dayro',
    date: '2026-08-30',
    time: '08:00 PM',
    artist: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800',
    price: 399
  });

  const fetchEvents = () => {
    apiService.getEvents().then((res) => {
      if (res.success) setEvents(res.data);
    });
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiService.createEvent(newEvent);
    setShowAdd(false);
    fetchEvents();
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Cultural CMS</span>
            <h1 className="font-serif text-3xl font-bold text-gradient-gold">Events & Gujarati Dayro Manager</h1>
          </div>
          <button
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gold-500 text-coffee-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-gold-400 transition"
          >
            <Plus className="w-4 h-4" /> Create Event
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((evt) => (
            <div key={evt._id} className="glass-card rounded-2xl overflow-hidden border border-white/10 p-4 space-y-3">
              <img src={evt.image} alt={evt.title} className="w-full h-40 object-cover rounded-xl" />
              <div>
                <span className="text-[10px] uppercase font-bold text-gold-400">{evt.type}</span>
                <h3 className="font-serif text-base font-bold text-cream">{evt.title}</h3>
                <p className="text-xs text-gold-300 font-semibold">{evt.date} • {evt.time}</p>
                <p className="text-xs text-cream/60 mt-1 line-clamp-2">{evt.description}</p>
              </div>
            </div>
          ))}
        </div>

        {showAdd && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="w-full max-w-md bg-coffee-900 border border-gold-500/30 rounded-2xl p-6 space-y-4 text-cream">
              <h2 className="font-serif text-xl font-bold">Add Event / Dayro</h2>
              <form onSubmit={handleCreate} className="space-y-3">
                <div>
                  <label className="block text-xs text-cream/70">Event Title</label>
                  <input
                    type="text"
                    required
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-cream/70">Event Type</label>
                    <select
                      value={newEvent.type}
                      onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                      className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs text-cream"
                    >
                      {['Gujarati Dayro', 'Live Music', 'Open Mic', 'Standup Comedy', 'Workshop', 'Corporate Meetup'].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-cream/70">Price (0 = Free)</label>
                    <input
                      type="number"
                      value={newEvent.price}
                      onChange={(e) => setNewEvent({ ...newEvent, price: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-cream/70">Date</label>
                    <input
                      type="date"
                      value={newEvent.date}
                      onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                      className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-cream/70">Time</label>
                    <input
                      type="text"
                      value={newEvent.time}
                      onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                      className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-cream/70">Artist / Host</label>
                  <input
                    type="text"
                    value={newEvent.artist}
                    onChange={(e) => setNewEvent({ ...newEvent, artist: e.target.value })}
                    className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs text-cream/70">Description</label>
                  <textarea
                    rows={2}
                    value={newEvent.description}
                    onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                    className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAdd(false)}
                    className="w-full py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-full py-2 bg-gold-500 text-coffee-950 font-bold rounded-lg text-xs"
                  >
                    Save Event
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
