import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { apiService } from '../../services/api';
import { CalendarCheck, ShoppingBag, Coffee, Users, TrendingUp, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    reservationsCount: 0,
    ordersCount: 0,
    menuCount: 0,
    eventsCount: 0,
    recentOrders: [] as any[],
    recentReservations: [] as any[]
  });

  useEffect(() => {
    Promise.all([
      apiService.getReservations(),
      apiService.getOrders(),
      apiService.getMenu(),
      apiService.getEvents()
    ]).then(([resRes, ordRes, menuRes, evtRes]) => {
      setStats({
        reservationsCount: resRes.data?.length || 0,
        ordersCount: ordRes.data?.length || 0,
        menuCount: menuRes.data?.length || 0,
        eventsCount: evtRes.data?.length || 0,
        recentOrders: ordRes.data?.slice(0, 5) || [],
        recentReservations: resRes.data?.slice(0, 5) || []
      });
    });
  }, []);

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Control Center</span>
          <h1 className="font-serif text-3xl font-bold text-gradient-gold">Dashboard Overview</h1>
          <p className="text-xs text-cream/60">Trio Beans Surat • Admin Analytics</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-2">
            <div className="flex justify-between items-center text-gold-400">
              <CalendarCheck className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase bg-gold-500/20 px-2 py-0.5 rounded">Live</span>
            </div>
            <div className="font-mono text-3xl font-bold">{stats.reservationsCount}</div>
            <div className="text-xs text-cream/60">Total Reservations</div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-2">
            <div className="flex justify-between items-center text-gold-400">
              <ShoppingBag className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase bg-gold-500/20 px-2 py-0.5 rounded">Live</span>
            </div>
            <div className="font-mono text-3xl font-bold">{stats.ordersCount}</div>
            <div className="text-xs text-cream/60">Total Orders Placed</div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-2">
            <div className="flex justify-between items-center text-gold-400">
              <Coffee className="w-6 h-6" />
            </div>
            <div className="font-mono text-3xl font-bold">{stats.menuCount}</div>
            <div className="text-xs text-cream/60">Menu Items Active</div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-2">
            <div className="flex justify-between items-center text-gold-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="font-mono text-3xl font-bold">{stats.eventsCount}</div>
            <div className="text-xs text-cream/60">Active Events & Dayro</div>
          </div>
        </div>

        {/* Quick Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="font-serif text-lg font-bold">Recent Customer Orders</h3>
              <Link to="/admin/orders" className="text-xs text-gold-400 font-bold hover:underline">
                View All →
              </Link>
            </div>
            <div className="space-y-3">
              {stats.recentOrders.map((ord) => (
                <div key={ord._id} className="p-3 rounded-xl bg-coffee-950/60 flex justify-between items-center text-xs">
                  <div>
                    <div className="font-bold text-cream">{ord.customerName} ({ord.phone})</div>
                    <div className="text-[11px] text-cream/50">ID: {ord.orderId} • {ord.orderType}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-bold text-gold-400">₹{ord.totalAmount}</div>
                    <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-gold-500/20 text-gold-300">
                      {ord.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Reservations */}
          <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="font-serif text-lg font-bold">Recent Table Reservations</h3>
              <Link to="/admin/reservations" className="text-xs text-gold-400 font-bold hover:underline">
                View All →
              </Link>
            </div>
            <div className="space-y-3">
              {stats.recentReservations.map((res) => (
                <div key={res._id} className="p-3 rounded-xl bg-coffee-950/60 flex justify-between items-center text-xs">
                  <div>
                    <div className="font-bold text-cream">{res.name} ({res.guests} Guests)</div>
                    <div className="text-[11px] text-cream/50">{res.date} at {res.time} • {res.seatingArea}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-gold-500/20 text-gold-300">
                    {res.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
