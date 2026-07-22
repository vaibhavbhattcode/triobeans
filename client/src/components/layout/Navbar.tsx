import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { ShoppingBag, Coffee, Menu as MenuIcon, X, Calendar, Shield, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  onOpenReservation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cart, setIsCartOpen } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Events', path: '/events' },
    { name: 'Work From Cafe', path: '/work-from-cafe' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? theme === 'dark'
            ? 'bg-coffee-950/90 backdrop-blur-xl border-b border-gold-500/20 py-2.5 shadow-xl'
            : 'bg-white/90 backdrop-blur-xl border-b border-gold-500/30 py-2.5 shadow-md'
          : 'bg-transparent py-3.5 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white p-0.5 border border-gold-500/50 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300 overflow-hidden">
            <img src="/logo.png" alt="Trio Beans Logo" className="w-full h-full object-cover rounded-full" />
          </div>
          <div>
            <span className="font-serif text-base sm:text-2xl font-bold tracking-wider text-gradient-gold block leading-none">
              TRIO BEANS
            </span>
            <span className="text-[8px] sm:text-[10px] tracking-[0.2em] opacity-70 uppercase block font-medium mt-0.5 whitespace-nowrap">
              Brew • Work • Connect
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-semibold uppercase tracking-widest transition-colors duration-300 relative py-1 ${
                  isActive
                    ? 'text-gold-500 font-bold'
                    : theme === 'dark'
                    ? 'text-cream/80 hover:text-gold-400'
                    : 'text-coffee-950/80 hover:text-gold-600'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA Buttons & Icons */}
        <div className="hidden lg:flex items-center gap-3.5">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`p-2.5 rounded-xl border transition flex items-center justify-center ${
              theme === 'dark'
                ? 'bg-coffee-900 border-white/10 text-gold-400 hover:bg-white/10'
                : 'bg-cream-100 border-gold-500/30 text-coffee-950 hover:bg-gold-500/20'
            }`}
            title={`Switch to ${theme === 'dark' ? 'Pure White Luxury Light' : 'Espresso Dark'} Theme`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Reservation CTA Button */}
          <button
            onClick={onOpenReservation}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gold-500 to-amber-400 text-coffee-950 text-xs uppercase font-bold tracking-wider rounded-xl hover:shadow-lg hover:shadow-gold-500/30 transition transform hover:-translate-y-0.5"
          >
            <Calendar className="w-3.5 h-3.5" /> Book Table
          </button>

          {/* Cart Icon Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className={`relative p-2.5 rounded-xl border transition ${
              theme === 'dark'
                ? 'bg-coffee-900/80 border-white/10 text-cream/90 hover:text-white'
                : 'bg-white border-gold-500/30 text-coffee-950 hover:border-gold-500'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-gold-500 text-coffee-950 text-[10px] font-bold rounded-full flex items-center justify-center shadow">
                {totalCartCount}
              </span>
            )}
          </button>

          {/* Admin CMS Button */}
          <Link
            to="/admin"
            className={`p-2.5 rounded-xl border transition ${
              theme === 'dark'
                ? 'bg-coffee-900/80 border-white/10 text-cream/60 hover:text-gold-400'
                : 'bg-white border-gold-500/30 text-coffee-950/70 hover:text-gold-600'
            }`}
            title="Admin Portal CMS"
          >
            <Shield className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 lg:hidden shrink-0">
          <button
            onClick={toggleTheme}
            className={`p-1.5 sm:p-2 rounded-lg border transition ${
              theme === 'dark' ? 'bg-coffee-900 border-white/10 text-gold-400' : 'bg-white border-gold-500/30 text-coffee-950'
            }`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsCartOpen(true)}
            className={`relative p-1.5 sm:p-2 rounded-lg border ${
              theme === 'dark' ? 'bg-coffee-900 border-white/10 text-cream' : 'bg-white border-gold-500/30 text-coffee-950'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold-500 text-coffee-950 text-[9px] font-bold rounded-full flex items-center justify-center">
                {totalCartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-1.5 sm:p-2 rounded-lg border transition ${
              theme === 'dark' ? 'bg-coffee-900 border-white/10 text-cream' : 'bg-white border-gold-500/30 text-coffee-950'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <MenuIcon className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden border-b px-6 py-6 space-y-4 backdrop-blur-xl animate-fadeIn ${
            theme === 'dark'
              ? 'bg-coffee-950/95 border-gold-500/20 text-cream'
              : 'bg-white/95 border-gold-500/30 text-coffee-950'
          }`}
        >
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-semibold uppercase tracking-wider ${
                  location.pathname === link.path ? 'text-gold-500' : 'opacity-80'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-3 bg-gold-500 text-coffee-950 font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Book Table Now
            </button>
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 bg-coffee-900 text-cream text-xs font-semibold rounded-xl text-center"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
