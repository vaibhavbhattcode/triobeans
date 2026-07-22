import React, { useState } from 'react';
import { X, Calendar, Clock, Users, MapPin, CheckCircle2 } from 'lucide-react';
import { apiService } from '../../services/api';
import { motion, AnimatePresence } from 'framer-motion';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    guests: 2,
    date: new Date().toISOString().split('T')[0],
    time: '07:00 PM',
    seatingArea: 'Main Lounge',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await apiService.createReservation(formData);
      if (res && res.success) {
        setIsSuccess(true);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to submit reservation.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg bg-coffee-900 border border-gold-500/40 rounded-3xl p-6 sm:p-8 text-cream shadow-2xl z-10 my-8 max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          {isSuccess ? (
            <div className="text-center py-8 space-y-5">
              <CheckCircle2 className="w-16 h-16 text-gold-500 mx-auto animate-bounce" />
              <h3 className="font-serif text-3xl font-bold text-gradient-gold">Reservation Received</h3>
              <p className="text-sm text-cream/80 max-w-sm mx-auto leading-relaxed">
                Thank you <span className="text-gold-400 font-bold">{formData.name}</span>! Your table request for{' '}
                <span className="font-bold">{formData.guests} Guests</span> on{' '}
                <span className="font-bold">{formData.date}</span> at <span className="font-bold">{formData.time}</span> has been saved.
              </p>
              <div className="p-4 bg-coffee-950 rounded-xl border border-white/10 text-xs text-cream/60 leading-relaxed">
                📍 Trio Beans Surat — VIP Road, Vesu. Our host team will confirm via WhatsApp / SMS shortly.
              </div>
              <button
                onClick={() => {
                  setIsSuccess(false);
                  onClose();
                }}
                className="w-full py-3.5 bg-gold-500 text-coffee-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-gold-400 transition shadow-lg shadow-gold-500/20"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400">Experience Luxury</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1 text-gradient-gold">Reserve Your Table</h2>
                <p className="text-xs text-cream/60 mt-1">Trio Beans • VIP Road, Surat</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-cream/70 font-semibold mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ananya Patel"
                      className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/15 rounded-xl text-sm focus:border-gold-500 focus:outline-none placeholder:text-cream/30 text-cream"
                    />
                  </div>
                  <div>
                    <label className="block text-cream/70 font-semibold mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/15 rounded-xl text-sm focus:border-gold-500 focus:outline-none placeholder:text-cream/30 text-cream"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-cream/70 font-semibold mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ananya@example.com"
                    className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/15 rounded-xl text-sm focus:border-gold-500 focus:outline-none placeholder:text-cream/30 text-cream"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-cream/70 font-semibold mb-1 flex items-center gap-1">
                      <Users className="w-3 h-3 text-gold-500" /> Guests
                    </label>
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                      className="w-full px-3 py-2.5 bg-coffee-950 border border-white/15 rounded-xl text-xs focus:border-gold-500 focus:outline-none text-cream"
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
                        <option key={num} value={num} className="bg-coffee-900">
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-cream/70 font-semibold mb-1 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-gold-500" /> Date
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-2.5 py-2 bg-coffee-950 border border-white/15 rounded-xl text-xs focus:border-gold-500 focus:outline-none text-cream [color-scheme:dark]"
                    />
                  </div>

                  <div>
                    <label className="block text-cream/70 font-semibold mb-1 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-gold-500" /> Time
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-2 py-2.5 bg-coffee-950 border border-white/15 rounded-xl text-xs focus:border-gold-500 focus:outline-none text-cream"
                    >
                      {['09:00 AM', '11:00 AM', '01:00 PM', '04:00 PM', '07:00 PM', '08:30 PM', '10:00 PM'].map((t) => (
                        <option key={t} value={t} className="bg-coffee-900">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-cream/70 font-semibold mb-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-gold-500" /> Seating Atmosphere
                  </label>
                  <select
                    value={formData.seatingArea}
                    onChange={(e) => setFormData({ ...formData, seatingArea: e.target.value })}
                    className="w-full px-3 py-2.5 bg-coffee-950 border border-white/15 rounded-xl text-xs focus:border-gold-500 focus:outline-none text-cream"
                  >
                    <option value="Main Lounge">Main Espresso Lounge (Warm & Vibrant)</option>
                    <option value="Work Sanctuary">Work Sanctuary Pod (Quiet + Power)</option>
                    <option value="Garden Terrace">Garden Courtyard (Al-Fresco Breeze)</option>
                    <option value="Private Booth">VIP Private Dining Booth</option>
                  </select>
                </div>

                <div>
                  <label className="block text-cream/70 font-semibold mb-1">Special Requests (Optional)</label>
                  <textarea
                    rows={2}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Birthday setup, high chair, window seat, dietary needs..."
                    className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/15 rounded-xl text-xs focus:border-gold-500 focus:outline-none placeholder:text-cream/30 text-cream resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-gold-500 text-coffee-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-gold-400 transition shadow-lg shadow-gold-500/20 disabled:opacity-50 mt-2"
                >
                  {isSubmitting ? 'Confirming Reservation...' : 'Confirm Table Booking'}
                </button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
