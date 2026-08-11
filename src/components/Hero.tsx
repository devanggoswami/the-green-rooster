import React from 'react';
import { Calendar, Utensils, Star, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { TiltCard } from './TiltCard';

interface HeroProps {
  onExploreMenu: () => void;
  onBookTable: () => void;
  onOrderOnline: () => void;
  onAddBurgerToCart?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreMenu,
  onBookTable,
  onOrderOnline,
  onAddBurgerToCart,
}) => {
  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden bg-emerald-950 text-white">
      {/* Background Image with Ambient Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80"
          alt="The Green Rooster Irish Bistro Ambiance"
          className="w-full h-full object-cover opacity-25 scale-105 filter blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/80 to-emerald-950/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Main Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-md text-xs font-bold uppercase tracking-wider">
                Tralee & Kerry, Ireland
              </span>
              <div className="flex items-center gap-1 bg-emerald-900/60 px-3 py-1 rounded-md text-xs text-emerald-300">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Open Today: 12:00 PM – 10:00 PM</span>
              </div>
            </div>

            <h1 className="font-serif text-2xl min-[360px]:text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Taste the Legacy of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
                The Green Rooster
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-emerald-100/90 leading-relaxed max-w-2xl font-light">
              Co. Kerry's favorite authentic Irish diner & chipper. Famous for gourmet 100% Irish beef quarter pounders, fresh Atlantic beer-battered fish & chips, and legendary spicy taco fries.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onExploreMenu}
                id="hero-view-menu-btn"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-emerald-950 font-extrabold px-7 py-4 rounded-xl shadow-lg hover:shadow-amber-500/20 transition-all text-base transform hover:-translate-y-0.5"
              >
                <Utensils className="w-5 h-5" />
                <span>Explore Full Menu</span>
              </button>

              <button
                onClick={onBookTable}
                id="hero-book-table-btn"
                className="flex items-center justify-center gap-2 bg-emerald-900/90 hover:bg-emerald-800 text-white font-bold px-7 py-4 rounded-xl border border-emerald-700/60 shadow-md transition-all text-base hover:border-amber-400/50"
              >
                <Calendar className="w-5 h-5 text-amber-400" />
                <span>Reserve a Table</span>
              </button>

              <button
                onClick={onOrderOnline}
                id="hero-order-takeaway-btn"
                className="flex items-center justify-center gap-2 text-emerald-300 hover:text-amber-300 font-semibold px-4 py-3 rounded-xl transition-colors text-base"
              >
                <span>Order Takeaway</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Badges */}
            <div className="pt-6 border-t border-emerald-800/60 grid grid-cols-3 gap-2 sm:gap-4 max-w-xl">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Star className="w-4 h-4 sm:w-5 h-5 text-amber-400 fill-amber-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-sm font-bold text-white leading-tight">4.8 / 5.0</p>
                  <p className="text-[8px] sm:text-xs text-emerald-300 leading-tight">
                    500+ <span className="hidden min-[370px]:inline">Local</span> Reviews
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <ShieldCheck className="w-4 h-4 sm:w-5 h-5 text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-sm font-bold text-white leading-tight">
                    100% Irish <span className="hidden min-[370px]:inline">Beef</span>
                  </p>
                  <p className="text-[8px] sm:text-xs text-emerald-300 leading-tight truncate">Locally Sourced</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <Utensils className="w-4 h-4 sm:w-5 h-5 text-amber-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-sm font-bold text-white leading-tight">
                    Hand-Cut <span className="hidden min-[370px]:inline">Chips</span>
                  </p>
                  <p className="text-[8px] sm:text-xs text-emerald-300 leading-tight truncate">Made Fresh</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-5 relative">
            <TiltCard className="relative rounded-3xl bg-emerald-900/40 border border-emerald-700/50 p-3 shadow-2xl overflow-visible">
              <div style={{ transform: 'translateZ(20px)' }} className="relative overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
                  alt="Green Rooster Special Burger"
                  className="w-full h-80 sm:h-96 object-cover rounded-2xl transform hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Floating Highlight Card */}
              <div 
                style={{ transform: 'translateZ(60px)' }} 
                className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-emerald-950/90 backdrop-blur-md border border-emerald-700/80 p-3 sm:p-4 rounded-xl shadow-2xl flex items-center justify-between gap-2 z-20"
              >
                <div className="min-w-0">
                  <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block">Customer Choice</span>
                  <h3 className="font-bold text-white text-sm sm:text-base truncate">The Green Rooster Burger</h3>
                  <p className="text-[11px] text-emerald-200 truncate">Bacon & Irish Cheddar • €7.50</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onAddBurgerToCart) {
                      onAddBurgerToCart();
                    } else {
                      onOrderOnline();
                    }
                  }}
                  className="bg-amber-500 text-emerald-950 px-3 py-1.5 rounded-lg font-bold text-xs hover:bg-amber-400 transition-colors shrink-0 shadow-md"
                >
                  Order
                </button>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
};
