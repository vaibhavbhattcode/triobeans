import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { GalleryItemType } from '../types';
import { X, ZoomIn, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const GalleryPage: React.FC = () => {
  const [items, setItems] = useState<GalleryItemType[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItemType | null>(null);

  useEffect(() => {
    apiService.getGallery().then((res) => {
      if (res.success) setItems(res.data);
    });
  }, []);

  const categories = ['All', 'Ambience', 'Coffee & Brews', 'Gourmet Food', 'Events & Dayro', 'Workspace'];

  const filtered = items.filter((i) => activeCategory === 'All' || i.category === activeCategory);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-gold-400">Visual Experience</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-gradient-gold">
          Gallery & Vibes
        </h1>
        <p className="text-sm text-cream/70 font-light">
          An aesthetic journey through Surat’s finest architectural design, coffee craft, and cultural evenings.
        </p>
      </div>

      {/* Categories Filter */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-xl transition border ${
              activeCategory === cat
                ? 'bg-gold-500 text-coffee-950 border-gold-500 font-bold'
                : 'bg-coffee-900 border-white/10 text-cream/70 hover:border-gold-500/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filtered.map((item) => (
          <div
            key={item._id}
            onClick={() => setActiveLightbox(item)}
            className="break-inside-avoid relative group rounded-2xl overflow-hidden cursor-pointer border border-white/10 glass-card"
          >
            <img src={item.mediaUrl} alt={item.title} className="w-full h-auto object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 p-6 flex flex-col justify-end">
              <span className="text-[10px] uppercase tracking-widest text-gold-400 font-bold">{item.category}</span>
              <h3 className="font-serif text-lg font-bold text-cream flex items-center justify-between">
                {item.title} <ZoomIn className="w-4 h-4 text-gold-400" />
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightbox && (
          <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveLightbox(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden border border-gold-500/30 z-10"
            >
              <button
                onClick={() => setActiveLightbox(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/70 text-white hover:bg-black transition z-20"
              >
                <X className="w-6 h-6" />
              </button>
              <img src={activeLightbox.mediaUrl} alt={activeLightbox.title} className="w-full max-h-[80vh] object-contain bg-black" />
              <div className="p-4 bg-coffee-950 text-cream flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-lg font-bold text-gold-300">{activeLightbox.title}</h3>
                  <p className="text-xs text-cream/60">{activeLightbox.category} • Trio Beans Surat</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
