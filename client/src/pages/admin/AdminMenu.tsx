import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { apiService } from '../../services/api';
import { MenuItemType } from '../../types';
import { Plus, Trash2, Coffee, Star } from 'lucide-react';

export const AdminMenu: React.FC = () => {
  const [items, setItems] = useState<MenuItemType[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({
    name: '',
    slug: '',
    category: 'Coffee',
    price: 250,
    description: '',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=800',
    tags: 'Specialty, Bestseller'
  });

  const fetchMenu = () => {
    apiService.getMenu().then((res) => {
      if (res.success) setItems(res.data);
    });
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...newItem,
      slug: newItem.slug || newItem.name.toLowerCase().replace(/\s+/g, '-'),
      tags: newItem.tags.split(',').map((t) => t.trim())
    };
    await apiService.createMenuItem(payload);
    setShowAddModal(false);
    fetchMenu();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this item from menu?')) {
      await apiService.deleteMenuItem(id);
      fetchMenu();
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Gastronomy CMS</span>
            <h1 className="font-serif text-3xl font-bold text-gradient-gold">Menu Items Manager</h1>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gold-500 text-coffee-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-gold-400 transition"
          >
            <Plus className="w-4 h-4" /> Add New Item
          </button>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item._id} className="glass-card rounded-2xl overflow-hidden border border-white/10 p-4 space-y-3">
              <div className="flex gap-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] uppercase font-bold text-gold-400 block">{item.category}</span>
                  <h3 className="font-serif text-sm font-bold truncate text-cream">{item.name}</h3>
                  <div className="font-mono text-gold-400 font-bold text-sm mt-1">₹{item.price}</div>
                </div>
              </div>
              <p className="text-xs text-cream/60 line-clamp-2">{item.description}</p>
              <div className="pt-2 border-t border-white/10 flex justify-between items-center">
                <span className="text-[10px] text-cream/50">★ {item.rating}</span>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="p-1.5 text-red-400 hover:text-red-300 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="w-full max-w-md bg-coffee-900 border border-gold-500/30 rounded-2xl p-6 space-y-4 text-cream">
              <h2 className="font-serif text-xl font-bold">Add Menu Item</h2>
              <form onSubmit={handleCreate} className="space-y-3">
                <div>
                  <label className="block text-xs text-cream/70">Item Name</label>
                  <input
                    type="text"
                    required
                    value={newItem.name}
                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                    className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-cream/70">Category</label>
                    <select
                      value={newItem.category}
                      onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                      className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs text-cream"
                    >
                      {['Coffee', 'Tea', 'Matcha', 'Cold Coffee', 'Mocktails', 'Desserts', 'Pizza', 'Pasta', 'Burger', 'Sandwich', 'Breakfast', 'Lunch', 'Dinner'].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-cream/70">Price (INR)</label>
                    <input
                      type="number"
                      required
                      value={newItem.price}
                      onChange={(e) => setNewItem({ ...newItem, price: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-cream/70">Description</label>
                  <textarea
                    rows={2}
                    value={newItem.description}
                    onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                    className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs text-cream/70">Image URL</label>
                  <input
                    type="text"
                    value={newItem.image}
                    onChange={(e) => setNewItem({ ...newItem, image: e.target.value })}
                    className="w-full px-3 py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="w-full py-2 bg-coffee-950 border border-white/10 rounded-lg text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-full py-2 bg-gold-500 text-coffee-950 font-bold rounded-lg text-xs"
                  >
                    Save Item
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
