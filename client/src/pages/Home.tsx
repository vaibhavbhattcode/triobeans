import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CoffeeCup3D } from '../components/3d/CoffeeCup3D';
import { apiService } from '../services/api';
import { MenuItemType, EventType, TestimonialType } from '../types';
import { useCart } from '../context/CartContext';
import {
  Coffee,
  Wifi,
  Zap,
  Volume2,
  Sparkles,
  Calendar,
  ChevronRight,
  Star,
  Clock,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Award,
  Users
} from 'lucide-react';
import { motion } from 'framer-motion';

interface HomeProps {
  onOpenReservation: () => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenReservation }) => {
  const [featuredMenu, setFeaturedMenu] = useState<MenuItemType[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<EventType[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialType[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    apiService.getMenu().then((res) => {
      if (res.success) {
        setFeaturedMenu(res.data.filter((i) => i.isFeatured).slice(0, 6));
      }
    });
    apiService.getEvents().then((res) => {
      if (res.success) {
        setUpcomingEvents(res.data.slice(0, 3));
      }
    });
    apiService.getTestimonials().then((res) => {
      if (res.success) {
        setTestimonials(res.data);
      }
    });
  }, []);

  return (
    <div className="space-y-24 pb-16">
      {/* SECTION 1: LUXURY HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-aurora">
        {/* Ambient Floating Bean Elements */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-gold-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-coffee-600/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
          {/* Left Headline Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" /> Surat’s Premier Coffee & Work Sanctuary
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1]">
              Brew • Work <br />
              <span className="text-gradient-gold">Connect</span>
            </h1>

            <p className="text-base sm:text-lg text-cream/75 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
              Welcome to <strong className="text-cream font-semibold">Trio Beans</strong> in Surat, Gujarat. An ultra-luxurious haven where single-origin Arabica roasts blend effortlessly with 500 Mbps high-speed workstations, authentic Gujarati Dayro nights, and gourmet dining.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOpenReservation}
                className="px-8 py-4 bg-gradient-to-r from-gold-500 to-amber-400 text-coffee-950 font-bold text-sm uppercase tracking-widest rounded-xl hover:shadow-2xl hover:shadow-gold-500/30 transition transform hover:-translate-y-1"
              >
                Reserve Your Table
              </button>
              <Link
                to="/menu"
                className="px-8 py-4 bg-coffee-900/80 border border-white/15 text-cream hover:border-gold-500/50 font-semibold text-sm uppercase tracking-widest rounded-xl transition transform hover:-translate-y-1"
              >
                Explore Specialty Menu
              </Link>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-3 gap-6 text-center lg:text-left">
              <div>
                <div className="font-serif text-2xl font-bold text-gold-400">500 Mbps</div>
                <div className="text-xs text-cream/60 uppercase tracking-wider">Dedicated Fiber</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-gold-400">100%</div>
                <div className="text-xs text-cream/60 uppercase tracking-wider">Single Origin</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-gold-400">4.9 ★</div>
                <div className="text-xs text-cream/60 uppercase tracking-wider">Surat Loved</div>
              </div>
            </div>
          </motion.div>

          {/* Right 3D Interactive Coffee Canvas Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <CoffeeCup3D />
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: ABOUT PREVIEW & HERITAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-gold-500/20">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-gold-400">The Trio Beans Story</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">A Masterpiece Born in Surat, Gujarat</h2>
            <p className="text-sm text-cream/70 leading-relaxed">
              Trio Beans was founded on three unwavering pillars: <strong className="text-cream">Craft Coffee</strong> brewed with surgical precision, an <strong className="text-cream">Inspiring Work Sanctuary</strong> tailored for modern founders, and <strong className="text-cream">Cultural Connection</strong> featuring authentic Gujarati Dayro and live acoustic performances.
            </p>
            <div className="pt-2 flex items-center gap-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-gold-300">
                <Award className="w-4 h-4" /> Artisanal Micro-Roasts
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gold-300">
                <ShieldCheck className="w-4 h-4" /> Quiet Work Booths
              </div>
            </div>
            <div className="pt-4">
              <Link to="/about" className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-gold-400 hover:text-gold-300">
                Read Full Founders Journey <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=600"
              alt="Artisanal Espresso Bar"
              className="w-full h-48 sm:h-64 object-cover rounded-2xl border border-white/10"
            />
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600"
              alt="Trio Beans Ambience"
              className="w-full h-48 sm:h-64 object-cover rounded-2xl border border-white/10 mt-6"
            />
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED COFFEE & GOURMET MENU */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Curated Offerings</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mt-1">Today’s Signature Creations</h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-gold-400 hover:text-gold-300"
          >
            View Complete Menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredMenu.map((item) => (
            <motion.div
              key={item._id}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl overflow-hidden border border-white/10 flex flex-col justify-between group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  {item.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-coffee-950/80 backdrop-blur-md text-[10px] uppercase font-bold tracking-wider text-gold-400 rounded-md border border-gold-500/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-serif text-lg font-bold text-cream group-hover:text-gold-300 transition">
                      {item.name}
                    </h3>
                    <span className="font-mono text-gold-400 font-bold text-lg">₹{item.price}</span>
                  </div>
                  <p className="text-xs text-cream/70 line-clamp-2 mt-1.5">{item.description}</p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-cream/50">★ {item.rating} Rating</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="px-4 py-2 bg-gold-500/20 hover:bg-gold-500 border border-gold-500/40 text-gold-400 hover:text-coffee-950 text-xs font-bold rounded-lg transition"
                  >
                    Quick Add +
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 4: WORK-FRIENDLY SPACE SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-coffee-900 to-coffee-950 border border-gold-500/30 p-8 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Workstation Sanctuary</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
                Designed for Surat’s Entrepreneurs, Creators & Remote Visionaries
              </h2>
              <p className="text-sm text-cream/75 leading-relaxed">
                Trio Beans offers seamless high-speed connectivity with dedicated universal power outlets at every desk, acoustic sound damping, ergonomically crafted seating, and private booth options for confidential zoom calls.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-coffee-950/60 border border-white/10 space-y-1">
                  <Wifi className="w-5 h-5 text-gold-400" />
                  <div className="font-bold text-sm">500 Mbps WiFi</div>
                  <div className="text-[11px] text-cream/50">Dedicated Dual Band</div>
                </div>
                <div className="p-4 rounded-xl bg-coffee-950/60 border border-white/10 space-y-1">
                  <Zap className="w-5 h-5 text-gold-400" />
                  <div className="font-bold text-sm">Universal Sockets</div>
                  <div className="text-[11px] text-cream/50">At Every Seat</div>
                </div>
                <div className="p-4 rounded-xl bg-coffee-950/60 border border-white/10 space-y-1">
                  <Volume2 className="w-5 h-5 text-gold-400" />
                  <div className="font-bold text-sm">Quiet Zones</div>
                  <div className="text-[11px] text-cream/50">Acoustic Treated</div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/work-from-cafe"
                  className="px-6 py-3 bg-gold-500 text-coffee-950 font-bold text-xs uppercase tracking-wider rounded-xl inline-block hover:bg-gold-400 transition"
                >
                  Explore Work Packages
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
                alt="Workspace Lounge"
                className="w-full h-80 object-cover rounded-2xl border border-white/10 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: UPCOMING EVENTS & GUJARATI DAYRO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Cultural Evenings</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mt-1">Live Events & Gujarati Dayro</h2>
          </div>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-gold-400 hover:text-gold-300"
          >
            All Upcoming Shows <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingEvents.map((evt) => (
            <div key={evt._id} className="glass-card rounded-2xl overflow-hidden border border-white/10">
              <img src={evt.image} alt={evt.title} className="w-full h-48 object-cover" />
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs text-gold-400 font-semibold">
                  <Calendar className="w-3.5 h-3.5" /> {evt.date} • {evt.time}
                </div>
                <h3 className="font-serif text-lg font-bold text-cream">{evt.title}</h3>
                <p className="text-xs text-cream/70 line-clamp-2">{evt.description}</p>
                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-bold text-gold-300">
                    {evt.price === 0 ? 'Free Entry' : `₹${evt.price} / Seat`}
                  </span>
                  <button
                    onClick={onOpenReservation}
                    className="px-3.5 py-1.5 bg-gold-500 text-coffee-950 text-xs font-bold rounded-lg hover:bg-gold-400 transition"
                  >
                    RSVP Seat
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: PATRON TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Words From Patrons</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold">Surat’s Loved Coffee Sanctuary</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div key={t._id} className="glass-card p-8 rounded-2xl border border-white/10 space-y-4">
              <div className="flex items-center gap-1 text-gold-400">
                {[...Array(t.rating)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm italic text-cream/80 leading-relaxed">"{t.comment}"</p>
              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                {t.avatar && <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />}
                <div>
                  <div className="font-bold text-sm">{t.name}</div>
                  <div className="text-xs text-cream/50">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 7: LOCATION & SURAT CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 lg:p-12 rounded-3xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center border border-gold-500/20">
          <div className="space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Visit Us In Surat</span>
            <h2 className="font-serif text-3xl font-bold">Experience Trio Beans Today</h2>
            <div className="space-y-3 text-xs text-cream/70 pt-2">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span>Unique Square, 209, Dabholi Link Rd, Katargam, Surat, Gujarat 395004</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-gold-500 shrink-0" />
                <span>Open Daily: 8:00 AM – 11:30 PM</span>
              </div>
            </div>
            <div className="pt-4 flex gap-4">
              <button
                onClick={onOpenReservation}
                className="px-6 py-3 bg-gold-500 text-coffee-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-gold-400 transition"
              >
                Book Table Now
              </button>
              <a
                href="https://share.google/YhtGgHhqRUmkcsWck"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 bg-coffee-950 border border-white/15 text-cream text-xs font-semibold uppercase tracking-wider rounded-xl hover:border-gold-500/50 transition"
              >
                Get Directions
              </a>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/10 h-64 lg:h-80 relative">
            <iframe
              title="Surat Katargam Map Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.123456789!2d72.82234!3d21.22987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f4c8b211111%3A0x123456789!2sKatargam%2C%20Surat%2C%20Gujarat%20395004!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="w-full h-full border-0 filter grayscale opacity-80"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
