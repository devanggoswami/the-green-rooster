import React from 'react';
import { Utensils, Phone, Mail, MapPin, Clock, ArrowUp, Heart } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface FooterProps {
  onNavigate: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-emerald-900/60 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                <Utensils className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold text-white">The Green Rooster</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Co. Kerry's beloved authentic Irish diner and takeaway. Famous for gourmet quarter pounders, fresh Atlantic fish & chips, and loaded taco fries.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold">
              <Clock className="w-3.5 h-3.5" />
              <span>Open 7 Days a Week in Kerry</span>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Navigation</h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'menu', label: 'Our Full Menu' },
                { id: 'booking', label: 'Online Table Reservation' },
                { id: 'gallery', label: 'Food & Diner Gallery' },
                { id: 'location', label: 'Location & Map' },
                { id: 'contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-amber-400 transition-colors text-slate-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Opening Hours */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Opening Hours</h4>
            <div className="space-y-2 text-xs text-slate-300">
              {RESTAURANT_INFO.openingHours.map((item, idx) => (
                <div key={idx} className="flex justify-between border-b border-slate-900 pb-1.5">
                  <span className="text-slate-400">{item.days}:</span>
                  <span className="text-amber-300 font-medium">{item.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 4: Address & Phone */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Contact & Orders</h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-amber-300 font-bold">
                  {RESTAURANT_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{RESTAURANT_INFO.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} The Green Rooster Restaurant & Takeaway, Co. Kerry, Ireland. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            id="back-to-top-btn"
            className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-bold transition-colors bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
