import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { apiService } from '../../services/api';
import { OrderType } from '../../types';
import { Download, ShoppingBag, Check } from 'lucide-react';

export const AdminOrders: React.FC = () => {
  const [orders, setOrders] = useState<OrderType[]>([]);

  const fetchOrders = () => {
    apiService.getOrders().then((res) => {
      if (res.success) setOrders(res.data);
    });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatus = async (id: string, status: string) => {
    await apiService.updateOrderStatus(id, status);
    fetchOrders();
  };

  const handleExportCSV = () => {
    window.open('/api/orders/export/csv', '_blank');
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Order Management</span>
            <h1 className="font-serif text-3xl font-bold text-gradient-gold">Customer Orders</h1>
          </div>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 bg-gold-500 text-coffee-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-gold-400 transition shrink-0"
          >
            <Download className="w-4 h-4" /> Export CSV Report
          </button>
        </div>

        <div className="glass-card rounded-2xl overflow-hidden border border-white/10">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-coffee-950 text-gold-400 uppercase font-bold tracking-wider border-b border-white/10">
                <tr>
                  <th className="p-4">Order ID & Customer</th>
                  <th className="p-4">Type / Table</th>
                  <th className="p-4">Items Ordered</th>
                  <th className="p-4">Total Payable</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {orders.map((ord) => (
                  <tr key={ord._id} className="hover:bg-white/5">
                    <td className="p-4 font-bold text-cream">
                      <span className="font-mono text-gold-400 block">{ord.orderId}</span>
                      {ord.customerName} ({ord.phone})
                    </td>
                    <td className="p-4 text-cream/80">
                      {ord.orderType} {ord.tableNumber ? `(${ord.tableNumber})` : ''}
                    </td>
                    <td className="p-4 space-y-1">
                      {ord.items.map((item, idx) => (
                        <div key={idx} className="text-cream/90">
                          {item.quantity}x {item.name} <span className="text-gold-400 font-mono">₹{item.price}</span>
                        </div>
                      ))}
                    </td>
                    <td className="p-4 font-mono font-bold text-gold-300 text-sm">₹{ord.totalAmount}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded text-[10px] uppercase font-bold ${
                        ord.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-300' :
                        ord.status === 'Preparing' ? 'bg-amber-500/20 text-amber-300' :
                        'bg-blue-500/20 text-blue-300'
                      }`}>
                        {ord.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-1.5">
                      <button
                        onClick={() => handleStatus(ord._id, 'Preparing')}
                        className="px-2 py-1 bg-amber-500/20 text-amber-300 hover:bg-amber-500 hover:text-black rounded text-[10px] font-bold"
                      >
                        Preparing
                      </button>
                      <button
                        onClick={() => handleStatus(ord._id, 'Completed')}
                        className="px-2 py-1 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500 hover:text-black rounded text-[10px] font-bold"
                      >
                        Completed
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
