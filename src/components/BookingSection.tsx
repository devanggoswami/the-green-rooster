import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, CheckCircle, AlertCircle, Bookmark, Utensils, Sparkles, X, Phone, Mail, MessageSquare } from 'lucide-react';
import { Reservation } from '../types';
import { motion } from 'framer-motion';

export const BookingSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'new' | 'my-bookings'>('new');
  const [reservations, setReservations] = useState<Reservation[]>([]);

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('18:00');
  const [guests, setGuests] = useState(2);
  const [seatingPreference, setSeatingPreference] = useState<'indoor' | 'booth' | 'outdoor'>('booth');
  const [specialRequests, setSpecialRequests] = useState('');

  // Confirmation state
  const [confirmedBooking, setConfirmedBooking] = useState<Reservation | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Load existing bookings from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('green_rooster_reservations');
      if (saved) {
        setReservations(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load reservations:', e);
    }
  }, []);

  const saveReservationsToStorage = (updated: Reservation[]) => {
    setReservations(updated);
    try {
      localStorage.setItem('green_rooster_reservations', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save reservation:', e);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !date || !time) {
      setErrorMsg('Please fill in all required fields (Name, Email, Phone, Date & Time).');
      return;
    }

    setErrorMsg('');

    const newBooking: Reservation = {
      id: `ROOSTER-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      seatingPreference,
      specialRequests: specialRequests.trim(),
      status: 'confirmed',
      createdAt: new Date().toLocaleDateString('en-IE', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [newBooking, ...reservations];
    saveReservationsToStorage(updated);
    setConfirmedBooking(newBooking);

    // Reset fields
    setName('');
    setEmail('');
    setPhone('');
    setSpecialRequests('');
  };

  const handleCancelBooking = (id: string) => {
    const updated = reservations.map((r) =>
      r.id === id ? { ...r, status: 'cancelled' as const } : r
    );
    saveReservationsToStorage(updated);
  };

  const availableTimeSlots = [
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'
  ];

  return (
    <section id="booking" className="py-20 bg-emerald-950 text-white relative">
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
            Instant Online Table Booking
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Reserve Your Table at The Green Rooster
          </h2>
          <p className="text-emerald-100/90 text-base sm:text-lg">
            Join us for dinner, lunch, or family gatherings. Guarantee your favorite booth or table in seconds with instant booking confirmation.
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex justify-center mb-8"
        >
          <div className="bg-emerald-900/80 p-1.5 rounded-xl border border-emerald-800 flex gap-2">
            <button
              onClick={() => setActiveTab('new')}
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === 'new'
                  ? 'bg-amber-500 text-emerald-950 shadow-md'
                  : 'text-emerald-200 hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4" /> Book a Table
            </button>
            <button
              onClick={() => setActiveTab('my-bookings')}
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === 'my-bookings'
                  ? 'bg-amber-500 text-emerald-950 shadow-md'
                  : 'text-emerald-200 hover:text-white'
              }`}
            >
              <Bookmark className="w-4 h-4" /> My Reservations ({reservations.length})
            </button>
          </div>
        </motion.div>

        {/* TAB 1: New Reservation Form */}
        {activeTab === 'new' && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 80, damping: 14 }}
            className="max-w-4xl mx-auto bg-emerald-900/50 backdrop-blur-md rounded-3xl border border-emerald-800/80 p-6 sm:p-10 shadow-2xl"
          >
            {errorMsg && (
              <div className="mb-6 bg-red-900/60 border border-red-700 text-red-200 p-4 rounded-xl flex items-center gap-3 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleBookingSubmit} className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                {/* Date */}
                <div>
                  <label className="block text-xs font-bold uppercase text-emerald-300 mb-2">
                    Date *
                  </label>
                  <div className="relative">
                    <Calendar className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-400" />
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      id="booking-date-input"
                      className="w-full bg-emerald-950 border border-emerald-700 rounded-xl pl-11 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>

                {/* Time */}
                <div>
                  <label className="block text-xs font-bold uppercase text-emerald-300 mb-2">
                    Time *
                  </label>
                  <div className="relative">
                    <Clock className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-400" />
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                      id="booking-time-select"
                      className="w-full bg-emerald-950 border border-emerald-700 rounded-xl pl-11 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    >
                      {availableTimeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Number of Guests */}
                <div>
                  <label className="block text-xs font-bold uppercase text-emerald-300 mb-2">
                    Guests *
                  </label>
                  <div className="relative">
                    <Users className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-400" />
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      required
                      id="booking-guests-select"
                      className="w-full bg-emerald-950 border border-emerald-700 rounded-xl pl-11 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Seating Preference */}
              <div>
                <label className="block text-xs font-bold uppercase text-emerald-300 mb-2">
                  Seating Preference
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'booth', label: 'Diner Booth', desc: 'Cozy padded seating' },
                    { id: 'indoor', label: 'Main Hall', desc: 'Central restaurant tables' },
                    { id: 'outdoor', label: 'Covered Patio', desc: 'Fresh air outdoor area' },
                  ].map((pref) => (
                    <button
                      type="button"
                      key={pref.id}
                      onClick={() => setSeatingPreference(pref.id as any)}
                      id={`seating-pref-${pref.id}`}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        seatingPreference === pref.id
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                          : 'bg-emerald-950/80 border-emerald-800 text-emerald-200 hover:border-emerald-600'
                      }`}
                    >
                      <p className="text-sm font-semibold">{pref.label}</p>
                      <p className="text-[11px] opacity-75">{pref.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid md:grid-cols-3 gap-6 pt-2">
                <div>
                  <label className="block text-xs font-bold uppercase text-emerald-300 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Liam O'Connor"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    id="booking-name-input"
                    className="w-full bg-emerald-950 border border-emerald-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-emerald-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="liam@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    id="booking-email-input"
                    className="w-full bg-emerald-950 border border-emerald-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-emerald-300 mb-2">
                    Irish Mobile Phone *
                  </label>
                  <input
                    type="tel"
                    placeholder="+353 87 123 4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    id="booking-phone-input"
                    className="w-full bg-emerald-950 border border-emerald-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-bold uppercase text-emerald-300 mb-2">
                  Special Requests / Birthday / High Chair
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Celebrating anniversary, need high chair for baby..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  id="booking-special-requests"
                  className="w-full bg-emerald-950 border border-emerald-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                id="booking-submit-btn"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-emerald-950 font-extrabold text-base py-4 rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-5 h-5" /> Confirm Table Reservation
              </button>
            </form>
          </motion.div>
        )}

        {/* TAB 2: My Reservations */}
        {activeTab === 'my-bookings' && (
          <div className="max-w-4xl mx-auto space-y-4">
            {reservations.length === 0 ? (
              <div className="text-center py-16 bg-emerald-900/40 rounded-3xl border border-emerald-800">
                <Bookmark className="w-12 h-12 text-amber-400 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-white mb-2">No Active Reservations</h3>
                <p className="text-emerald-200 text-sm mb-6">
                  You haven't made any table bookings yet. Click below to reserve now!
                </p>
                <button
                  onClick={() => setActiveTab('new')}
                  className="bg-amber-500 text-emerald-950 px-6 py-3 rounded-xl font-bold text-sm"
                >
                  Book a Table Now
                </button>
              </div>
            ) : (
              reservations.map((res) => (
                <div
                  key={res.id}
                  className="bg-emerald-900/60 border border-emerald-800 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-lg"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs bg-amber-400/20 text-amber-300 font-bold px-3 py-1 rounded-md border border-amber-400/30">
                        {res.id}
                      </span>
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full uppercase ${
                          res.status === 'confirmed'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-red-500/20 text-red-300 border border-red-500/40'
                        }`}
                      >
                        {res.status}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-white">{res.name}</h4>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-emerald-200">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-amber-400" /> {res.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-400" /> {res.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-amber-400" /> {res.guests} Guests ({res.seatingPreference})
                      </span>
                    </div>

                    {res.specialRequests && (
                      <p className="text-xs text-emerald-300 italic">
                        "{res.specialRequests}"
                      </p>
                    )}
                  </div>

                  {res.status === 'confirmed' && (
                    <button
                      onClick={() => handleCancelBooking(res.id)}
                      className="px-4 py-2 bg-red-900/60 hover:bg-red-800 border border-red-700 text-red-200 rounded-xl text-xs font-bold transition-colors"
                    >
                      Cancel Reservation
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Booking Instant Confirmation Modal */}
        {confirmedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
            <div className="bg-emerald-950 border border-amber-400/50 rounded-3xl max-w-lg w-full p-8 shadow-2xl text-center relative space-y-6">
              <button
                onClick={() => setConfirmedBooking(null)}
                className="absolute top-4 right-4 text-emerald-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="w-16 h-16 bg-amber-500 text-emerald-950 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
                <CheckCircle className="w-10 h-10 stroke-[2.5]" />
              </div>

              <div>
                <span className="text-xs text-amber-400 font-extrabold uppercase tracking-widest block">
                  Table Reservation Confirmed!
                </span>
                <h3 className="font-serif text-2xl font-bold text-white mt-1">
                  See You Soon, {confirmedBooking.name}!
                </h3>
              </div>

              <div className="bg-emerald-900/80 p-5 rounded-2xl border border-emerald-800 text-left space-y-3 font-mono text-xs">
                <div className="flex justify-between border-b border-emerald-800/80 pb-2">
                  <span className="text-emerald-300 font-semibold">Booking Ref:</span>
                  <span className="text-amber-400 font-bold text-sm">{confirmedBooking.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-300">Date & Time:</span>
                  <span className="text-white font-bold">{confirmedBooking.date} @ {confirmedBooking.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-300">Guests & Seating:</span>
                  <span className="text-white">{confirmedBooking.guests} Guests ({confirmedBooking.seatingPreference})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-300">Phone:</span>
                  <span className="text-white">{confirmedBooking.phone}</span>
                </div>
              </div>

              <div className="bg-amber-400/10 border border-amber-400/20 rounded-xl p-3 text-xs text-amber-200 flex items-center gap-2 text-left">
                <MessageSquare className="w-5 h-5 text-amber-400 shrink-0" />
                <span>Confirmation SMS and Email sent to {confirmedBooking.phone} & {confirmedBooking.email}.</span>
              </div>

              <button
                onClick={() => setConfirmedBooking(null)}
                className="w-full bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold py-3.5 rounded-xl shadow-lg"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
