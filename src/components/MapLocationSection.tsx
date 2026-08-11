import React from 'react';
import { MapPin, Navigation, Clock, Phone, ExternalLink, Compass, Bus, Car } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { motion } from 'framer-motion';

export const MapLocationSection: React.FC = () => {
  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${RESTAURANT_INFO.coordinates.lat},${RESTAURANT_INFO.coordinates.lng}&destination_place_id=The+Green+Rooster+Kerry`;

  return (
    <section id="location" className="py-20 bg-slate-900 text-white relative">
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
            Find Us in Co. Kerry
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Map & Location
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Located conveniently on 19 Pembroke St, Tralee & Main St, Co. Kerry. Stop by for dining in or grab your takeaway order!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Map View Box */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-8 bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl relative h-[480px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d19532.880252757674!2d-9.7055314!3d52.2686262!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4845357cae8b022b%3A0x502fc132b2df4612!2sThe%20Green%20Rooster!5e0!3m2!1sen!2sin!4v1786468128542!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="The Green Rooster Location Map"
            />
          </motion.div>

          {/* Location Info & Driving Directions Panel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="bg-slate-800 border border-slate-700 p-6 rounded-3xl shadow-xl space-y-6">
              <div>
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider block">Address</span>
                <p className="text-lg font-bold text-white mt-1">{RESTAURANT_INFO.name}</p>
                <p className="text-sm text-slate-300 mt-0.5">{RESTAURANT_INFO.address}</p>
              </div>

              <div className="pt-4 border-t border-slate-700 space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-amber-300 font-medium">
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>

                <div className="flex items-start gap-3 text-sm text-slate-200">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block text-xs">Opening Hours:</span>
                    <span className="text-xs text-slate-300 block">Mon - Sat: 12:00 PM - 10:00 PM</span>
                    <span className="text-xs text-slate-300 block">Sunday: 5:00 PM - 11:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Distances from nearby Kerry hubs */}
              <div className="pt-4 border-t border-slate-700 space-y-2.5">
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider block">Estimated Travel Times</span>
                <div className="space-y-2 text-xs text-slate-300 font-medium">
                  <div className="flex justify-between items-center bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                    <span className="flex items-center gap-1.5"><Car className="w-3.5 h-3.5 text-amber-400" /> Kerry Airport (KIR)</span>
                    <span className="text-white font-bold">12 mins drive</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                    <span className="flex items-center gap-1.5"><Car className="w-3.5 h-3.5 text-amber-400" /> Killarney Town Center</span>
                    <span className="text-white font-bold">18 mins drive</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                    <span className="flex items-center gap-1.5"><Bus className="w-3.5 h-3.5 text-amber-400" /> Tralee Bus Station</span>
                    <span className="text-white font-bold">5 mins walk</span>
                  </div>
                </div>
              </div>

              {/* Get Directions Link */}
              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="get-directions-external-link"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm transition-all"
              >
                <Navigation className="w-4 h-4" /> Get Live Driving Directions
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
