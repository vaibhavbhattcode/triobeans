import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { MenuItemType } from '../types';
import { useCart } from '../context/CartContext';
import { Search, Filter, Coffee, Star, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const MenuPage: React.FC = () => {
  const [items, setItems] = useState<MenuItemType[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<MenuItemType | null>(null);
  const { addToCart } = useCart();

  const categories = [
    'All',
    'Coffee',
    'Cold Coffee',
    'Tea',
    'Matcha',
    'Mocktails',
    'Desserts',
    'Pizza',
    'Pasta',
    'Burger',
    'Sandwich',
    'Breakfast',
    'Lunch',
    'Dinner'
  ];

  useEffect(() => {
    apiService.getMenu().then((res) => {
      if (res.success) {
        setItems(res.data);
      }
    });
  }, []);

  const filteredItems = items.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Gastronomic Excellence</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-gradient-gold">
          Specialty Menu
        </h1>
        <p className="text-sm text-cream/70 font-light">
          Handcrafted espresso extractions, ceremonial matcha infusions, woodfired pizzas, and decadent desserts.
        </p>
      </div>

      {/* Search Bar & Filter Tabs */}
      <div className="space-y-6">
        <div className="max-w-md mx-auto relative">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-cream/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search espresso, matcha, truffle pizza, desserts..."
            className="w-full pl-11 pr-4 py-3 bg-coffee-900 border border-white/10 rounded-2xl text-sm focus:border-gold-500 focus:outline-none text-cream"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/50 hover:text-cream"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Horizontal Category Scroll Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 no-scrollbar justify-start md:justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-xl whitespace-nowrap transition border ${
                activeCategory === cat
                  ? 'bg-gold-500 text-coffee-950 border-gold-500 font-bold shadow-lg shadow-gold-500/20'
                  : 'bg-coffee-900/80 border-white/10 text-cream/70 hover:border-gold-500/40 hover:text-cream'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <motion.div
            key={item._id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-2xl overflow-hidden border border-white/10 flex flex-col justify-between"
          >
            <div
              className="relative h-56 overflow-hidden cursor-pointer group"
              onClick={() => setSelectedItem(item)}
            >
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
                  <h3
                    onClick={() => setSelectedItem(item)}
                    className="font-serif text-lg font-bold text-cream hover:text-gold-300 transition cursor-pointer"
                  >
                    {item.name}
                  </h3>
                  <span className="font-mono text-gold-400 font-bold text-lg">₹{item.price}</span>
                </div>
                <p className="text-xs text-cream/70 line-clamp-2 mt-1">{item.description}</p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-cream/50">★ {item.rating} Rating</span>
                <button
                  onClick={() => addToCart(item)}
                  className="px-4 py-2 bg-gold-500/20 hover:bg-gold-500 border border-gold-500/40 text-gold-400 hover:text-coffee-950 text-xs font-bold rounded-lg transition"
                >
                  Order +
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-16 space-y-3 text-cream/50">
          <Coffee className="w-12 h-12 mx-auto text-gold-500/40" />
          <p className="text-lg font-serif">No items found matching "{searchQuery}"</p>
          <p className="text-xs">Try selecting a different category or search term.</p>
        </div>
      )}

      {/* Item Quick View Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-lg w-full bg-coffee-900 border border-gold-500/30 rounded-2xl overflow-hidden shadow-2xl z-10 text-cream"
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black transition z-20"
              >
                <X className="w-5 h-5" />
              </button>
              <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-64 object-cover" />
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400">
                      {selectedItem.category}
                    </span>
                    <h3 className="font-serif text-2xl font-bold mt-0.5">{selectedItem.name}</h3>
                  </div>
                  <span className="font-mono text-gold-400 font-bold text-2xl">₹{selectedItem.price}</span>
                </div>
                <p className="text-xs text-cream/80 leading-relaxed">{selectedItem.description}</p>

                {selectedItem.ingredients && (
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold-300 block mb-1">
                      Key Ingredients & Artisanal Craft
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.ingredients.map((ing) => (
                        <span key={ing} className="px-2.5 py-1 rounded-md bg-coffee-950 border border-white/10 text-[11px] text-cream/70">
                          • {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => {
                    addToCart(selectedItem);
                    setSelectedItem(null);
                  }}
                  className="w-full py-3 bg-gold-500 text-coffee-950 font-bold rounded-xl hover:bg-gold-400 transition"
                >
                  Add To Cart — ₹{selectedItem.price}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
