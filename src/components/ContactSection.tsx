import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Clock, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { motion } from 'framer-motion';
import { TiltCard } from './TiltCard';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  const faqs = [
    {
      q: 'Do you offer gluten-free or vegetarian options?',
      a: 'Yes! We prepare fresh vegetarian veggie burgers, salads, and our chips are fried in dedicated vegetable oil. Please inform our staff about any severe allergies.'
    },
    {
      q: 'How do I place a takeaway order for pickup?',
      a: 'You can build your order directly using our Online Takeaway Cart on this website or call us at +353 66 712 4258.'
    },
    {
      q: 'Can I reserve tables for large groups or birthday parties?',
      a: 'Absolutely. Use our Online Booking form above or select "Catering / Large Group" in the contact form to reserve space for groups of up to 20 people.'
    },
    {
      q: 'What are your busiest opening hours?',
      a: 'Fridays and Saturdays from 6:30 PM to 9:00 PM are usually high demand. We recommend booking your table online in advance for weekend dinners.'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-emerald-950 text-white relative">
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
            We'd Love to Hear From You
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Contact The Green Rooster
          </h2>
          <p className="text-emerald-100/90 text-base sm:text-lg">
            Have questions about our menu, feedback, or catering inquiries? Send us a message or get in touch directly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 h-full"
          >
            <TiltCard className="bg-emerald-900/50 backdrop-blur-md rounded-3xl border border-emerald-800 p-6 sm:p-8 shadow-2xl h-full">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-amber-400" /> Send Us a Direct Message
            </h3>

            {submitted ? (
              <div className="bg-emerald-900 border border-amber-400/50 p-8 rounded-2xl text-center space-y-4 animate-fade-in">
                <CheckCircle2 className="w-12 h-12 text-amber-400 mx-auto" />
                <h4 className="text-xl font-bold text-white">Thank You for Reaching Out!</h4>
                <p className="text-emerald-200 text-sm">
                  Your message has been received by The Green Rooster team. We will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 bg-amber-500 text-emerald-950 font-bold text-xs rounded-xl"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-emerald-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Mary Kelly"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      id="contact-name-input"
                      className="w-full bg-emerald-950 border border-emerald-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-emerald-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="mary@example.ie"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      id="contact-email-input"
                      className="w-full bg-emerald-950 border border-emerald-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-emerald-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+353 66 123 4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      id="contact-phone-input"
                      className="w-full bg-emerald-950 border border-emerald-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-emerald-300 mb-2">
                      Topic / Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      id="contact-subject-select"
                      className="w-full bg-emerald-950 border border-emerald-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Catering / Group">Catering / Large Group</option>
                      <option value="Takeaway Feedback">Takeaway Feedback</option>
                      <option value="Career Opportunities">Career / Join Team</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-emerald-300 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Write your message or inquiry here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    id="contact-message-textarea"
                    className="w-full bg-emerald-950 border border-emerald-700 rounded-xl p-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-emerald-950 font-extrabold text-base py-4 rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                >
                  <Send className="w-5 h-5" /> Send Message
                </button>
              </form>
            )}
            </TiltCard>
          </motion.div>

          {/* Right Info Cards & FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 space-y-6"
          >
            <TiltCard className="bg-emerald-900/50 border border-emerald-800 p-6 rounded-3xl space-y-4 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-2">Direct Contact Information</h3>

              <div className="space-y-3">
                <a
                  href={`tel:${RESTAURANT_INFO.phone}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-emerald-950/80 border border-emerald-800 hover:border-amber-400/50 transition-colors"
                >
                  <Phone className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <span className="text-xs text-emerald-300 block">Phone Order & Reservations</span>
                    <span className="text-sm font-bold text-white">{RESTAURANT_INFO.phone}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-emerald-950/80 border border-emerald-800 hover:border-amber-400/50 transition-colors"
                >
                  <Mail className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <span className="text-xs text-emerald-300 block">Email Support</span>
                    <span className="text-sm font-bold text-white">{RESTAURANT_INFO.email}</span>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-950/80 border border-emerald-800">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <span className="text-xs text-emerald-300 block">Address</span>
                    <span className="text-sm font-bold text-white">{RESTAURANT_INFO.address}</span>
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* FAQ Accordion */}
            <TiltCard className="bg-emerald-900/50 border border-emerald-800 p-6 rounded-3xl space-y-3 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-amber-400" /> Frequently Asked Questions
              </h3>

              <div className="space-y-2">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={idx} className="border border-emerald-800/80 rounded-xl overflow-hidden bg-emerald-950/60">
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full text-left p-3.5 flex justify-between items-center text-xs font-bold text-white hover:text-amber-300 transition-colors"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-amber-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-emerald-400 shrink-0" />}
                      </button>
                      {isOpen && (
                        <div className="p-3.5 pt-0 text-xs text-emerald-200 border-t border-emerald-800/40 leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
