import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { apiService } from '../../services/api';
import { ReservationType } from '../../types';
import { Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';

export const AdminReservations: React.FC = () => {
  const [reservations, setReservations] = useState<ReservationType[]>([]);

  const fetchReservations = () => {
    apiService.getReservations().then((res) => {
      if (res.success) setReservations(res.data);
    });
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleStatusChange = async (id: string, status: string) => {
    await apiService.updateReservationStatus(id, status);
    fetchReservations();
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Guest Bookings</span>
          <h1 className="font-serif text-3xl font-bold text-gradient-gold">Reservations Management</h1>
        </div>

        <div className="glass-card rounded-2xl overflow-hidden border border-white/10">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-coffee-950 text-gold-400 uppercase font-bold tracking-wider border-b border-white/10">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Guests</th>
                  <th className="p-4">Date & Time</th>
                  <th className="p-4">Atmosphere</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {reservations.map((res) => (
                  <tr key={res._id} className="hover:bg-white/5">
                    <td className="p-4 font-bold text-cream">
                      {res.name}
                      <span className="block text-[11px] text-cream/50 font-normal">{res.phone} • {res.email}</span>
                    </td>
                    <td className="p-4 font-mono font-bold text-gold-300">{res.guests} Guests</td>
                    <td className="p-4">
                      {res.date}
                      <span className="block text-[11px] text-cream/50">{res.time}</span>
                    </td>
                    <td className="p-4 text-cream/80">{res.seatingArea}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded text-[10px] uppercase font-bold ${
                        res.status === 'Approved' ? 'bg-emerald-500/20 text-emerald-300' :
                        res.status === 'Cancelled' ? 'bg-red-500/20 text-red-300' :
                        'bg-amber-500/20 text-amber-300'
                      }`}>
                        {res.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleStatusChange(res._id, 'Approved')}
                        className="px-2.5 py-1 bg-emerald-600/30 text-emerald-300 hover:bg-emerald-600 hover:text-white rounded text-[11px] font-bold transition"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleStatusChange(res._id, 'Cancelled')}
                        className="px-2.5 py-1 bg-red-600/30 text-red-300 hover:bg-red-600 hover:text-white rounded text-[11px] font-bold transition"
                      >
                        Decline
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
