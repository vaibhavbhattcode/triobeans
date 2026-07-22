import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Coffee, MapPin, Phone, Mail, Clock, Instagram, Facebook, Send, Heart } from 'lucide-react';
import { apiService } from '../../services/api';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    try {
      await apiService.subscribeNewsletter(newsletterEmail);
      setSubscribed(true);
      setNewsletterEmail('');
    } catch (e) {}
  };

  return (
    <footer className="bg-coffee-950 border-t border-gold-500/20 text-cream relative overflow-hidden pt-16 pb-12">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-gold-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white p-0.5 border border-gold-500/50 flex items-center justify-center shadow overflow-hidden">
                <img src="/logo.png" alt="Trio Beans Logo" className="w-full h-full object-cover rounded-full" />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-wider text-gradient-gold block">
                  TRIO BEANS
                </span>
                <span className="text-[10px] tracking-[0.25em] text-cream/60 uppercase block">
                  Brew • Work • Connect
                </span>
              </div>
            </Link>
            <p className="text-xs text-cream/70 leading-relaxed max-w-sm">
              Surat's premier luxury coffee sanctuary. Where single-origin Arabica roasts meet high-speed workstation pods, Gujarati Dayro cultural nights, and artisan dining.
            </p>
            <div className="pt-2 flex items-center gap-4 text-cream/60">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-gold-400 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-gold-400 transition">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-gold-400 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2 text-xs text-cream/70">
              <li><Link to="/about" className="hover:text-gold-400 transition">About Our Heritage</Link></li>
              <li><Link to="/menu" className="hover:text-gold-400 transition">Specialty Menu</Link></li>
              <li><Link to="/events" className="hover:text-gold-400 transition">Gujarati Dayro & Events</Link></li>
              <li><Link to="/work-from-cafe" className="hover:text-gold-400 transition">Work From Cafe Lounge</Link></li>
              <li><Link to="/membership" className="hover:text-gold-400 transition">Club Membership</Link></li>
              <li><Link to="/private-events" className="hover:text-gold-400 transition">Private Event Hosting</Link></li>
            </ul>
          </div>

          {/* Col 3: Support & Information */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-gold-400 uppercase tracking-wider">Information</h4>
            <ul className="space-y-2 text-xs text-cream/70">
              <li><Link to="/blog" className="hover:text-gold-400 transition">Coffee Journal & Blog</Link></li>
              <li><Link to="/gallery" className="hover:text-gold-400 transition">Photo & Video Gallery</Link></li>
              <li><Link to="/careers" className="hover:text-gold-400 transition">Careers & Openings</Link></li>
              <li><Link to="/faq" className="hover:text-gold-400 transition">Frequently Asked Questions</Link></li>
              <li><Link to="/privacy" className="hover:text-gold-400 transition">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-gold-400 transition">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-gold-400 uppercase tracking-wider">Insider Club</h4>
            <p className="text-xs text-cream/70">
              Subscribe to get invite-only access to Gujarati Dayro VIP seats & seasonal microlot roasts.
            </p>

            {subscribed ? (
              <p className="text-xs text-gold-400 font-semibold py-2">✓ You are subscribed to Trio Beans Insiders!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-1.5">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 bg-coffee-900 border border-white/10 rounded-lg text-xs focus:border-gold-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="p-2 bg-gold-500 text-coffee-950 font-bold rounded-lg hover:bg-gold-400 transition shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}

            <div className="pt-2 text-xs text-cream/60 space-y-2">
              <a
                href="https://share.google/YhtGgHhqRUmkcsWck"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2 hover:text-gold-400 transition"
              >
                <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span>Unique Square, 209, Dabholi Link Rd, Katargam, Surat, Gujarat 395004</span>
              </a>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                <span>Mon - Sun: 8:00 AM - 11:30 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-cream/50 gap-4">
          <p>© {new Date().getFullYear()} TRIO BEANS Surat. All rights reserved.</p>
          <div className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-red-500 fill-current inline mx-1" /> for Coffee & Culture in Surat, Gujarat.
          </div>
        </div>
      </div>
    </footer>
  );
};
