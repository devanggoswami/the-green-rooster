import React, { useState, useMemo } from 'react';
import { Search, Flame, Leaf, Star, Plus, Check, Info, ShoppingBag, Sparkles } from 'lucide-react';
import { MENU_ITEMS } from '../data/restaurantData';
import { MenuItem } from '../types';
import { TiltCard } from './TiltCard';
import { motion } from 'framer-motion';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [vegetarianOnly, setVegetarianOnly] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const categories = [
    { id: 'all', label: 'All Specialties' },
    { id: 'burgers', label: 'Gourmet Burgers' },
    { id: 'fish_chicken', label: 'Fish & Fried Chicken' },
    { id: 'breakfast', label: 'Breakfast & Rolls' },
    { id: 'loaded_fries', label: 'Loaded Fries & Sides' },
    { id: 'drinks_sweets', label: 'Drinks & Desserts' },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesVeg = !vegetarianOnly || item.isVegetarian;

      return matchesCategory && matchesSearch && matchesVeg;
    });
  }, [selectedCategory, searchQuery, vegetarianOnly]);

  const handleAddWithFeedback = (item: MenuItem) => {
    onAddToCart(item);
    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 14 } }
  };

  return (
    <section id="menu" className="py-20 bg-slate-900 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-amber-400 font-bold uppercase tracking-widest text-xs px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20">
            Freshly Prepared Daily
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            The Green Rooster Menu
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            From our legendary 100% Irish Beef Quarter Pounders to Atlantic Cod Fish & Chips and signature spicy Taco Fries, everything is prepared fresh to order.
          </p>
        </motion.div>

        {/* Search & Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-slate-700 shadow-xl mb-10 space-y-4"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search burgers, fish & chips, taco fries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                id="menu-search-input"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Filter Toggle */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <button
                onClick={() => setVegetarianOnly(!vegetarianOnly)}
                id="menu-veg-filter-btn"
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  vegetarianOnly
                    ? 'bg-emerald-600 text-white border border-emerald-500 shadow-md'
                    : 'bg-slate-900 text-slate-300 border border-slate-700 hover:bg-slate-700'
                }`}
              >
                <Leaf className="w-4 h-4 text-emerald-400" />
                <span>Vegetarian Only</span>
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-700 w-full max-w-full">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                id={`menu-cat-btn-${cat.id}`}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold shadow-md'
                    : 'bg-slate-900/80 text-slate-300 hover:bg-slate-700 border border-slate-700/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-slate-800/40 rounded-2xl border border-slate-700/60">
            <Info className="w-12 h-12 text-amber-400 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-white mb-1">No Menu Items Found</h3>
            <p className="text-slate-400 text-sm">
              Try adjusting your search query or removing filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setVegetarianOnly(false);
              }}
              className="mt-4 px-4 py-2 bg-amber-500 text-slate-950 rounded-xl font-bold text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            key={`${selectedCategory}-${searchQuery}-${vegetarianOnly}`}
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6"
          >
            {filteredItems.map((item) => {
              const isAdded = addedItemIds[item.id];
              return (
                <motion.div key={item.id} variants={cardVariants}>
                  <TiltCard
                    className="bg-slate-800 rounded-2xl border border-slate-700/80 overflow-hidden shadow-lg hover:border-amber-400/50 transition-all flex flex-col group h-full"
                  >
                  {/* Image Header */}
                  <div className="relative h-28 sm:h-48 overflow-hidden bg-slate-900">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />

                    {/* Badges */}
                    <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 flex flex-wrap gap-1">
                      {item.isPopular && (
                        <span className="flex items-center gap-0.5 bg-amber-500 text-slate-950 text-[8px] sm:text-[10px] font-extrabold px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full shadow-md uppercase">
                          <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-slate-950" /> <span className="hidden min-[360px]:inline">Popular</span>
                        </span>
                      )}
                      {item.isSpicy && (
                        <span className="flex items-center gap-0.5 bg-red-600 text-white text-[8px] sm:text-[10px] font-extrabold px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full shadow-md uppercase">
                          <Flame className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> <span className="hidden min-[360px]:inline">Spicy</span>
                        </span>
                      )}
                      {item.isVegetarian && (
                        <span className="flex items-center gap-0.5 bg-emerald-600 text-white text-[8px] sm:text-[10px] font-extrabold px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full shadow-md uppercase">
                          <Leaf className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> <span className="hidden min-[360px]:inline">Veg</span>
                        </span>
                      )}
                    </div>

                    {/* Price Tag */}
                    <div className="absolute bottom-1.5 right-1.5 sm:bottom-3 sm:right-3 bg-slate-950/90 text-amber-400 font-extrabold text-xs sm:text-base px-2 py-0.5 sm:px-3 sm:py-1 rounded-lg border border-amber-400/40 shadow-md">
                      €{item.price.toFixed(2)}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between space-y-2 sm:space-y-4">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xs sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2 min-h-[32px] sm:min-h-0 leading-tight">
                          {item.name}
                        </h3>
                      </div>
                      <p className="text-slate-300 text-[10px] sm:text-sm mt-1 sm:mt-2 line-clamp-2 leading-tight sm:leading-relaxed font-light">
                        {item.description}
                      </p>
                      {item.calories && (
                        <span className="text-[9px] sm:text-[11px] text-slate-400 mt-1 sm:mt-2 block font-mono">
                          approx. {item.calories} kcal
                        </span>
                      )}
                    </div>

                    {/* Action Bar */}
                    <div className="pt-2 sm:pt-3 border-t border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
                      <button
                        onClick={() => setSelectedItem(item)}
                        className="text-[10px] sm:text-xs text-amber-400 hover:text-amber-300 font-medium underline underline-offset-2 flex items-center gap-1 justify-center sm:justify-start"
                      >
                        <Info className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Details
                      </button>

                      <button
                        onClick={() => handleAddWithFeedback(item)}
                        id={`add-to-cart-btn-${item.id}`}
                        className={`flex items-center justify-center gap-1 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-bold transition-all w-full sm:w-auto whitespace-nowrap shrink-0 ${
                          isAdded
                            ? 'bg-emerald-500 text-slate-950 shadow-md'
                            : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3 h-3 sm:w-4 sm:h-4 stroke-[3]" />
                            <span>Added</span><span className="hidden sm:inline">!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span>Add</span><span className="hidden sm:inline"> to Order</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Item Details Modal */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div className="bg-slate-800 border border-slate-700 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative">
              <div className="relative h-56 bg-slate-900">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 bg-slate-950/80 text-white rounded-full p-2 hover:bg-slate-950"
                >
                  ✕
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-bold text-white">{selectedItem.name}</h3>
                  <span className="text-xl font-extrabold text-amber-400">
                    €{selectedItem.price.toFixed(2)}
                  </span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {selectedItem.description}
                </p>
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-700 space-y-2 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="font-semibold text-white">Preparation Time:</span>
                    <span>10 - 15 mins</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-white">Ingredients Source:</span>
                    <span>100% Local Kerry Suppliers</span>
                  </div>
                </div>
                <div className="pt-3 flex gap-3">
                  <button
                    onClick={() => {
                      handleAddWithFeedback(selectedItem);
                      setSelectedItem(null);
                    }}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 rounded-xl flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add to Order (€{selectedItem.price.toFixed(2)})
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
