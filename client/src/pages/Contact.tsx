import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, CheckCircle2, Send } from 'lucide-react';
import { apiService } from '../services/api';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiService.submitContact(formData);
      setSubmitted(true);
    } catch (e) {
      alert('Failed to send message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Get In Touch</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-gradient-gold">
          Contact Trio Beans Surat
        </h1>
        <p className="text-sm text-cream/70 font-light">
          We would love to hear from you. Drop by for a cup, inquire about events, or share your feedback.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Info Column */}
        <div className="lg:col-span-5 glass-card p-8 rounded-3xl border border-white/10 space-y-6">
          <h2 className="font-serif text-2xl font-bold">Cafe Details</h2>
          <div className="space-y-4 text-xs text-cream/80">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-cream text-sm">Location Address</strong>
                <span>Unique Square, 209, Dabholi Link Rd, Katargam, Surat, Gujarat 395004</span>
                <a
                  href="https://share.google/YhtGgHhqRUmkcsWck"
                  target="_blank"
                  rel="noreferrer"
                  className="block text-gold-400 font-bold text-[11px] underline mt-1"
                >
                  Open Google Maps Location ↗
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-cream text-sm">Opening Hours</strong>
                <span>Monday – Sunday: 8:00 AM to 11:30 PM</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-cream text-sm">Call & WhatsApp</strong>
                <span>+91 98765 43210</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-cream text-sm">Email Inquiries</strong>
                <span>hello@triobeans.com</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-500 transition"
            >
              <MessageSquare className="w-4 h-4" /> Quick WhatsApp Chat
            </a>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7 glass-card p-8 rounded-3xl border border-white/10">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-gold-500 mx-auto animate-bounce" />
              <h3 className="font-serif text-2xl font-bold text-gradient-gold">Message Received!</h3>
              <p className="text-xs text-cream/70 max-w-sm mx-auto">
                Thank you for reaching out to Trio Beans Surat. Our management team will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl font-bold mb-2">Send Us A Message</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-cream/70 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ananya Patel"
                    className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-sm focus:border-gold-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-cream/70 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-sm focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-cream/70 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="ananya@example.com"
                  className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-sm focus:border-gold-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-cream/70 mb-1">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Private Event / Feedback / Workspace Inquiry"
                  className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-sm focus:border-gold-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-cream/70 mb-1">Message</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us how we can help you..."
                  className="w-full px-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-sm focus:border-gold-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gold-500 text-coffee-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-gold-400 transition flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" /> {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
