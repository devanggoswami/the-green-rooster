import React, { useState } from 'react';
import { Maximize2, X, Star, Utensils, Sparkles, MessageSquare } from 'lucide-react';
import { GALLERY_ITEMS, REVIEWS } from '../data/restaurantData';
import { GalleryItem } from '../types';
import { motion } from 'framer-motion';
import { TiltCard } from './TiltCard';

export const GallerySection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'food' | 'ambiance' | 'specials'>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  const filterTabs = [
    { id: 'all', label: 'All Photos' },
    { id: 'food', label: 'Food & Dishes' },
    { id: 'ambiance', label: 'Diner Ambiance' },
    { id: 'specials', label: 'House Specials' },
  ];

  const filteredItems = GALLERY_ITEMS.filter((item) =>
    selectedFilter === 'all' ? true : item.category === selectedFilter
  );

  return (
    <section id="gallery" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-amber-400 font-bold uppercase tracking-widest text-xs px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20">
            A Visual Feast
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            The Green Rooster Gallery
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Explore our mouthwatering dishes, vibrant diner atmosphere, and authentic Kerry hospitality.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 pb-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id as any)}
              id={`gallery-filter-btn-${tab.id}`}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedFilter === tab.id
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-lg'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <motion.div
          key={selectedFilter}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
        >
          {filteredItems.map((item) => (
            <motion.div
              variants={cardVariants}
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-xl cursor-pointer hover:border-amber-400/60 transition-all transform hover:-translate-y-1"
            >
              <div className="aspect-w-4 aspect-h-3 h-28 sm:h-48 md:h-64 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              </div>

              {/* Caption overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-4 text-left">
                <span className="text-[8px] sm:text-[10px] uppercase font-bold text-amber-400 tracking-wider">
                  {item.category}
                </span>
                <h3 className="text-[10px] sm:text-base font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2 leading-tight">
                  {item.title}
                </h3>
              </div>

              {/* Zoom badge */}
              <div className="absolute top-1.5 right-1.5 sm:top-3 sm:right-3 bg-slate-950/80 text-amber-400 p-1 sm:p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Customer Reviews Section */}
        <div className="mt-20 pt-16 border-t border-slate-800">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="text-amber-400 font-bold uppercase tracking-widest text-xs">
              What Locals & Travelers Say
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
              Loved Across County Kerry
            </h3>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-3 gap-6"
          >
            {REVIEWS.map((rev) => (
              <motion.div key={rev.id} variants={cardVariants}>
                <TiltCard
                  className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl shadow-lg space-y-4 flex flex-col justify-between h-full hover:border-amber-400/40 transition-colors"
                >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md font-semibold">
                      {rev.tag}
                    </span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-800/80">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-10 h-10 rounded-full object-cover border border-amber-400/40"
                  />
                  <div>
                    <p className="text-sm font-bold text-white">{rev.author}</p>
                    <p className="text-xs text-slate-400">{rev.date}</p>
                  </div>
                </div>
              </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Lightbox Modal */}
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fade-in">
            <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative">
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-10 bg-slate-950/80 text-white rounded-full p-2.5 hover:bg-slate-950"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative h-80 sm:h-96">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {activeItem.category}
                </span>
                <h3 className="text-2xl font-bold text-white">{activeItem.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{activeItem.caption}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
