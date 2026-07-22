import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  LayoutDashboard,
  CalendarCheck,
  ShoppingBag,
  Coffee,
  Calendar,
  Settings,
  LogOut,
  ArrowLeft,
  Sun,
  Moon
} from 'lucide-react';

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Reservations', path: '/admin/reservations', icon: CalendarCheck },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingBag },
    { name: 'Menu Items', path: '/admin/menu', icon: Coffee },
    { name: 'Events & Dayro', path: '/admin/events', icon: Calendar },
    { name: 'Site Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col md:flex-row transition-colors duration-400 ${
        theme === 'dark' ? 'bg-coffee-950 text-cream' : 'bg-cream-50 text-coffee-950'
      }`}
    >
      {/* Sidebar */}
      <aside
        className={`w-full md:w-64 p-6 flex flex-col justify-between shrink-0 border-r transition-colors duration-400 ${
          theme === 'dark'
            ? 'bg-coffee-900 border-gold-500/20'
            : 'bg-white border-gold-500/30 shadow-sm'
        }`}
      >
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white p-0.5 border border-gold-500/50 flex items-center justify-center shadow overflow-hidden">
                <img src="/logo.png" alt="Trio Beans Logo" className="w-full h-full object-cover rounded-full" />
              </div>
              <div>
                <span className="font-serif font-bold text-sm text-gradient-gold block">TRIO BEANS</span>
                <span className="text-[9px] uppercase tracking-widest opacity-60">Admin CMS</span>
              </div>
            </div>

            {/* Theme Switcher Button */}
            <button
              onClick={toggleTheme}
              className={`p-1.5 rounded-lg border transition ${
                theme === 'dark'
                  ? 'bg-coffee-950 border-white/10 text-gold-400'
                  : 'bg-cream-100 border-gold-500/30 text-coffee-950'
              }`}
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                    isActive
                      ? 'bg-gold-500 text-coffee-950 font-bold'
                      : theme === 'dark'
                      ? 'text-cream/70 hover:bg-white/5 hover:text-cream'
                      : 'text-coffee-950/70 hover:bg-coffee-950/5 hover:text-coffee-950'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 space-y-3">
          <Link to="/" className="flex items-center gap-2 text-xs opacity-70 hover:text-gold-500">
            <ArrowLeft className="w-3.5 h-3.5" /> Back To Customer Site
          </Link>
          <button
            onClick={() => {
              logout();
              navigate('/admin');
            }}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-500/10 transition"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">{children}</main>
    </div>
  );
};
