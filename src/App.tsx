import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Phone, Mail, Clock, MessageSquare, Shield, CheckCircle, Info, Award, Star, MapPin } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import RoomsSection from './components/RoomsSection';
import ReviewsSection from './components/ReviewsSection';
import DirectionsSection from './components/DirectionsSection';
import Footer from './components/Footer';
import StaffDashboard from './components/StaffDashboard';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalType, setModalType] = useState<'room' | 'table'>('room');
  const [inquirySubmitted, setInquirySubmitted] = useState<boolean>(false);
  const [refId, setRefId] = useState<string>('');

  // Form states
  const [guestName, setGuestName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [guestsCount, setGuestsCount] = useState<number>(2);
  const [date, setDate] = useState<string>('2026-08-02'); // Default Sun, Aug 2
  const [notes, setNotes] = useState<string>('');

  const handleGlobalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const randomRef = (modalType === 'room' ? 'WUB-RM-' : 'WUB-TB-') + Math.floor(1000 + Math.random() * 9000);
    setRefId(randomRef);
    setInquirySubmitted(true);

    const newInquiry = {
      id: 'inq-' + Date.now(),
      refId: randomRef,
      type: modalType,
      guestName,
      email,
      phone,
      guestsCount,
      date,
      notes,
      status: 'pending' as const,
      createdAt: new Date().toISOString()
    };

    // Save to local collection
    try {
      const saved = localStorage.getItem('wubete_inquiries');
      const list = saved ? JSON.parse(saved) : [];
      localStorage.setItem('wubete_inquiries', JSON.stringify([newInquiry, ...list]));
    } catch (err) {
      console.error('Error saving customer inquiry:', err);
    }

    // Dispatch automated webhook alerts instantly if configured by receptionists
    try {
      const savedConfig = localStorage.getItem('wubete_notif_config');
      if (savedConfig) {
        const config = JSON.parse(savedConfig);

        // Webhook Post
        if (config.webhookEnabled && config.webhookUrl) {
          const payload = {
            content: `🆕 **New Wubete Reservation Inquiry Received!**`,
            embeds: [{
              title: `Reference ID: ${newInquiry.refId}`,
              color: 15844367, // Gold/amber
              fields: [
                { name: 'Guest Name', value: newInquiry.guestName, inline: true },
                { name: 'Contact Phone', value: newInquiry.phone, inline: true },
                { name: 'Email Address', value: newInquiry.email, inline: true },
                { name: 'Category', value: newInquiry.type.toUpperCase(), inline: true },
                { name: 'Target Date', value: newInquiry.date, inline: true },
                { name: 'Total Guests', value: String(newInquiry.guestsCount), inline: true },
                { name: 'Customer Notes', value: newInquiry.notes || 'None' }
              ],
              footer: { text: 'Wubete Hotel Web Portal' },
              timestamp: new Date().toISOString()
            }]
          };

          await fetch(config.webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
        }

        // EmailJS automated dispatch
        if (config.emailjsEnabled && config.emailjsServiceId && config.emailjsTemplateId && config.emailjsPublicKey) {
          await fetch('https://api.emailjs.com/api/v1.0/email/send', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              service_id: config.emailjsServiceId,
              template_id: config.emailjsTemplateId,
              user_id: config.emailjsPublicKey,
              template_params: {
                to_email: config.emailjsReceiverEmail || newInquiry.email,
                guest_name: newInquiry.guestName,
                ref_id: newInquiry.refId,
                date: newInquiry.date,
                status: 'PENDING',
                phone: newInquiry.phone,
                notes: newInquiry.notes || 'None',
                staff_notes: 'Automated intake review pending.',
                type: newInquiry.type
              }
            })
          });
        }
      }
    } catch (error) {
      console.error('Error dispatching instant alerts:', error);
    }
  };

  const closeGlobalModal = () => {
    setIsModalOpen(false);
    setInquirySubmitted(false);
    setGuestName('');
    setEmail('');
    setPhone('');
    setGuestsCount(2);
    setDate('2026-08-02');
    setNotes('');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between font-sans selection:bg-amber-500 selection:text-white">
      
      {/* 1. Dynamic Responsive Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openBookingModal={() => {
          setModalType('room');
          setIsModalOpen(true);
        }}
      />

      {/* 2. Main Tabbed Body Segment */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Core Hero Showcase */}
              <Hero
                setActiveTab={setActiveTab}
                openBookingModal={() => {
                  setModalType('room');
                  setIsModalOpen(true);
                }}
              />

              {/* Quick Section Highlights Card Container */}
              <div className="bg-brand-cream/20 py-12 border-t border-brand-border">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-3xl mx-auto mb-10">
                    <span className="text-[10px] font-mono tracking-widest text-brand-gold font-bold uppercase block mb-1">Browse Quick Modules</span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">Explore What We Offer</h2>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-6">
                    {/* Menu Card */}
                    <div className="bg-white border border-brand-border p-6 flex flex-col justify-between">
                      <div>
                        <div className="h-10 w-10 bg-brand-sand border border-brand-border text-brand-brown flex items-center justify-center font-bold mb-4 font-mono text-sm">01</div>
                        <h3 className="font-serif font-bold text-lg text-brand-brown">Restaurant Menu</h3>
                        <p className="text-xs text-brand-brown/70 mt-2 leading-relaxed font-sans">Check out our signature Ethiopian raw beef (Tere Siga), rich Kitfo, local Nile Perch, and foreign specialties.</p>
                      </div>
                      <button
                        onClick={() => {
                          setActiveTab('menu');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="mt-6 text-[10px] font-bold text-brand-gold hover:text-brand-brown flex items-center space-x-1 cursor-pointer self-start uppercase tracking-widest"
                      >
                        <span>Open Food Menu</span>
                        <span>→</span>
                      </button>
                    </div>

                    {/* Rooms Card */}
                    <div className="bg-white border border-brand-border p-6 flex flex-col justify-between">
                      <div>
                        <div className="h-10 w-10 bg-brand-sand border border-brand-border text-brand-brown flex items-center justify-center font-bold mb-4 font-mono text-sm">02</div>
                        <h3 className="font-serif font-bold text-lg text-brand-brown">Cozy Lodgings</h3>
                        <p className="text-xs text-brand-brown/70 mt-2 leading-relaxed font-sans">View our cozy Single rooms, standard Doubles, and Deluxe Rift Valley Scenic Suites with garden views.</p>
                      </div>
                      <button
                        onClick={() => {
                          setActiveTab('rooms');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="mt-6 text-[10px] font-bold text-brand-gold hover:text-brand-brown flex items-center space-x-1 cursor-pointer self-start uppercase tracking-widest"
                      >
                        <span>Check Room Availability</span>
                        <span>→</span>
                      </button>
                    </div>

                    {/* Map & Directions */}
                    <div className="bg-white border border-brand-border p-6 flex flex-col justify-between">
                      <div>
                        <div className="h-10 w-10 bg-brand-sand border border-brand-border text-brand-brown flex items-center justify-center font-bold mb-4 font-mono text-sm">03</div>
                        <h3 className="font-serif font-bold text-lg text-brand-brown">Directions & Map</h3>
                        <p className="text-xs text-brand-brown/70 mt-2 leading-relaxed font-sans">Explore step-by-step directions from Arba Minch Airport (AMH), Sikela lower town, or the local Forty Springs nature park.</p>
                      </div>
                      <button
                        onClick={() => {
                          setActiveTab('directions');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="mt-6 text-[10px] font-bold text-brand-gold hover:text-brand-brown flex items-center space-x-1 cursor-pointer self-start uppercase tracking-widest"
                      >
                        <span>Get Route Guides</span>
                        <span>→</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <MenuSection />
            </motion.div>
          )}

          {activeTab === 'rooms' && (
            <motion.div
              key="rooms"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <RoomsSection />
            </motion.div>
          )}

          {activeTab === 'reviews' && (
            <motion.div
              key="reviews"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <ReviewsSection />
            </motion.div>
          )}

          {activeTab === 'directions' && (
            <motion.div
              key="directions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <DirectionsSection />
            </motion.div>
          )}

          {activeTab === 'staff' && (
            <motion.div
              key="staff"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <StaffDashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 3. Global Static Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* 4. Global Booking Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white max-w-md w-full overflow-hidden shadow-2xl border border-brand-border"
              id="global-booking-modal"
            >
              {/* Header */}
              <div className="bg-brand-brown text-white p-6 relative">
                <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase font-bold">Wubete Reservator</span>
                <h3 className="font-serif font-bold text-lg mt-1">Submit General Inquiry</h3>
                <button
                  onClick={closeGlobalModal}
                  className="absolute top-6 right-6 text-brand-cream/60 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* Content Body */}
              {inquirySubmitted ? (
                <div className="p-6 text-center" id="global-booking-success">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center border border-brand-gold bg-brand-cream text-brand-gold mb-4">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-brand-brown">Inquiry Logged!</h4>
                  <p className="text-xs text-brand-brown/70 mt-2 px-1 leading-relaxed">
                    Thank you, <span className="font-semibold text-brand-brown">{guestName}</span>. Your {modalType === 'room' ? 'Room stay' : 'Dining Table'} inquiry has been received.
                  </p>

                  <div className="bg-brand-sand border border-brand-border p-4 my-4 text-left space-y-1.5 text-xs">
                    <div className="flex justify-between font-mono text-brand-brown/70">
                      <span>Ref ID:</span>
                      <span className="font-bold text-brand-brown">{refId}</span>
                    </div>
                    <div className="flex justify-between font-mono text-brand-brown/70">
                      <span>Date Scheduled:</span>
                      <span className="font-bold text-brand-brown">{date}</span>
                    </div>
                    <div className="flex justify-between font-mono text-brand-brown/70">
                      <span>Type:</span>
                      <span className="font-bold text-brand-brown capitalize">{modalType} Inquiry</span>
                    </div>
                  </div>

                  <div className="bg-brand-cream border border-brand-border p-3 text-xs text-brand-brown text-left leading-relaxed">
                    📞 Our polite reception desk will dial your phone <strong className="text-brand-brown">{phone}</strong> within 15 minutes to confirm booking locks.
                  </div>

                  <button
                    onClick={closeGlobalModal}
                    className="mt-6 w-full bg-brand-brown text-white text-xs font-bold uppercase tracking-widest py-3.5 hover:bg-brand-brown/95 transition-all cursor-pointer"
                  >
                    Return to Portal
                  </button>
                </div>
              ) : (
                <form onSubmit={handleGlobalSubmit} className="p-6 space-y-4">
                  {/* Select Type Toggle */}
                  <div>
                    <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Inquiry Category</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setModalType('room')}
                        className={`py-2 text-xs font-bold border transition-colors cursor-pointer ${
                          modalType === 'room'
                            ? 'bg-brand-brown border-brand-brown text-white'
                            : 'border-brand-border text-brand-brown/50 hover:bg-brand-sand/10 bg-white'
                        }`}
                      >
                        Cozy Hotel Room
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalType('table')}
                        className={`py-2 text-xs font-bold border transition-colors cursor-pointer ${
                          modalType === 'table'
                            ? 'bg-brand-brown border-brand-brown text-white'
                            : 'border-brand-border text-brand-brown/50 hover:bg-brand-sand/10 bg-white'
                        }`}
                      >
                        Restaurant Table
                      </button>
                    </div>
                  </div>

                  {/* Inputs */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="e.g. Lukas B."
                        className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0930 571 111"
                        className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. client@gmail.com"
                      className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Target Date</label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Total Guests</label>
                      <input
                        type="number"
                        required
                        min="1"
                        max="10"
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(parseInt(e.target.value))}
                        className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Special instructions / stews pre-ordered</label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Reserve fresh raw beef, early room arrival..."
                      className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-brown text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-brand-brown/95 transition-all cursor-pointer mt-2"
                  >
                    Submit {modalType === 'room' ? 'Room stay' : 'Dining Table'} Inquiry
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
