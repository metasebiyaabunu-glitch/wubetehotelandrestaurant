import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Wifi, Tv, Coffee, Shield, CheckCircle, Flame, Sparkles, AlertCircle, Phone, ArrowRight } from 'lucide-react';
import { ROOMS } from '../data';
import { RoomType, Booking } from '../types';

export default function RoomsSection() {
  const [checkIn, setCheckIn] = useState<string>('2026-08-02'); // Default to Sun, Aug 2 based on prompt
  const [checkOut, setCheckOut] = useState<string>('2026-08-03'); // Default to Mon, Aug 3 based on prompt
  const [guests, setGuests] = useState<number>(2);
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  const [bookingInquiry, setBookingInquiry] = useState<Booking | null>(null);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');
  const [nightsCount, setNightsCount] = useState<number>(1);

  // Calculate nights count automatically when dates change
  useEffect(() => {
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    if (!isNaN(inDate.getTime()) && !isNaN(outDate.getTime())) {
      const diffTime = outDate.getTime() - inDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setNightsCount(diffDays > 0 ? diffDays : 1);
    }
  }, [checkIn, checkOut]);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoom) return;

    const bookingId = 'WUB-RM-' + Math.floor(1000 + Math.random() * 9000);
    const totalEst = selectedRoom.pricePerNight * nightsCount;

    const newBooking: Booking = {
      id: bookingId,
      type: 'room',
      guestName: name,
      email: email,
      phone: phone,
      date: checkIn,
      checkOutDate: checkOut,
      guestsCount: guests,
      specialRequests: specialRequests,
      status: 'confirmed',
      totalPrice: totalEst,
      roomName: selectedRoom.name
    };

    setBookingInquiry(newBooking);
  };

  const closeSuccessModal = () => {
    setBookingInquiry(null);
    setSelectedRoom(null);
    setName('');
    setEmail('');
    setPhone('');
    setSpecialRequests('');
  };

  return (
    <div className="bg-white py-12 sm:py-16 border-b border-brand-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] mb-3 text-brand-gold block">Elegant Accommodations</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-brown">
            Cozy Rooms & Accommodations
          </h2>
          <p className="mt-4 text-sm text-brand-brown/80 leading-relaxed max-w-2xl mx-auto">
            Each of our rooms is styled with natural timber elements, comfortable mattresses, and warm furnishings. Enjoy the gentle breezes of Arba Minch’s greenest neighborhood in complete comfort.
          </p>
        </div>

        {/* Global Date & Availability Bar */}
        <div className="bg-brand-cream border border-brand-border p-6 max-w-4xl mx-auto mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Check In</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3.5 h-4 w-4 text-brand-gold pointer-events-none" />
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full text-xs font-bold pl-9 pr-3 py-3 border border-brand-border bg-white outline-none focus:border-brand-gold"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Check Out</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3.5 h-4 w-4 text-brand-gold pointer-events-none" />
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full text-xs font-bold pl-9 pr-3 py-3 border border-brand-border bg-white outline-none focus:border-brand-gold"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Guests Quantity</label>
              <div className="relative">
                <Users className="absolute left-3 top-3.5 h-4 w-4 text-brand-gold pointer-events-none" />
                <select
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value))}
                  className="w-full text-xs font-bold pl-9 pr-3 py-3 border border-brand-border bg-white outline-none focus:border-brand-gold appearance-none"
                >
                  <option value={1}>1 Guest</option>
                  <option value={2}>2 Guests</option>
                  <option value={3}>3 Guests</option>
                  <option value={4}>4 Guests</option>
                </select>
              </div>
            </div>

            <div className="h-full flex items-center justify-center">
              <span className="text-xs font-bold text-brand-brown bg-brand-sand border border-brand-border py-3 px-4 text-center w-full block uppercase tracking-wider">
                Stay Length: <strong>{nightsCount}</strong> {nightsCount === 1 ? 'Night' : 'Nights'}
              </span>
            </div>
          </div>
        </div>

        {/* Rooms Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {ROOMS.map((room) => {
            const isSelectableForGuests = room.capacity >= guests;
            return (
              <motion.div
                layout
                whileHover={{ y: -4 }}
                key={room.id}
                className={`bg-white border flex flex-col justify-between hover:shadow-xs transition-all ${
                  isSelectableForGuests ? 'border-brand-border' : 'border-brand-border opacity-50'
                }`}
                id={`room-card-${room.id}`}
              >
                <div>
                  {/* Room Thumbnail */}
                  <div className="aspect-[4/3] relative overflow-hidden bg-brand-sand">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/50 to-transparent pointer-events-none" />
                    
                    {/* Price Tag badge */}
                    <div className="absolute bottom-4 left-4 bg-white px-3.5 py-2 border border-brand-border">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-brand-brown/40 block leading-none">Per Night</span>
                      <div className="flex items-baseline space-x-1 mt-1">
                        <span className="font-serif font-bold text-base text-brand-brown">{room.pricePerNight}</span>
                        <span className="text-[10px] font-bold text-brand-gold uppercase">ETB</span>
                      </div>
                    </div>

                    {/* Capacity badge */}
                    <div className="absolute top-4 right-4 bg-brand-brown text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 flex items-center space-x-1.5">
                      <Users className="h-3.5 w-3.5 text-brand-gold" />
                      <span>Max {room.capacity}</span>
                    </div>
                  </div>

                  {/* Room Info */}
                  <div className="p-6">
                    <h3 className="font-serif font-bold text-lg text-brand-brown leading-tight">
                      {room.name}
                    </h3>
                    
                    <p className="text-xs text-brand-brown/70 mt-3 leading-relaxed font-sans">
                      {room.description}
                    </p>

                    {/* Amenities Checklist */}
                    <div className="mt-5 pt-4 border-t border-brand-border/60">
                      <span className="text-[10px] font-bold text-brand-brown/40 uppercase tracking-widest block mb-2">Room Perks</span>
                      <div className="grid grid-cols-2 gap-2">
                        {room.amenities.map((amenity, idx) => (
                          <div key={idx} className="flex items-center space-x-2 text-xs text-brand-brown/80">
                            <span className="h-1.5 w-1.5 bg-brand-gold" />
                            <span className="truncate">{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Action footer */}
                <div className="px-6 pb-6 pt-3 border-t border-brand-border/40 bg-brand-cream/10">
                  {!isSelectableForGuests && (
                    <div className="flex items-center space-x-1.5 text-xs text-red-700 mb-3 bg-red-50 p-2 border border-red-100">
                      <AlertCircle className="h-3.5 w-3.5 text-red-500" />
                      <span>Capacity is below {guests} requested guests</span>
                    </div>
                  )}

                  <button
                    disabled={!isSelectableForGuests}
                    onClick={() => setSelectedRoom(room)}
                    className={`w-full py-3 text-xs font-bold uppercase tracking-[0.15em] transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                      isSelectableForGuests
                        ? 'bg-brand-brown text-white hover:bg-brand-brown/90'
                        : 'bg-brand-sand text-brand-brown/30 cursor-not-allowed border border-brand-border'
                    }`}
                    id={`book-room-btn-${room.id}`}
                  >
                    <span>Check Price / Inquiry</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Modal Booking Form Sheet */}
        <AnimatePresence>
          {selectedRoom && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-brand-brown/60 backdrop-blur-xs flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 10 }}
                className="bg-white max-w-lg w-full overflow-hidden border border-brand-border shadow-xl"
                id="booking-inquiry-modal"
              >
                {/* Modal Title */}
                <div className="bg-brand-brown text-white p-6 relative">
                  <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase">Accommodation Inquiry</span>
                  <h3 className="font-serif font-bold text-xl mt-1">{selectedRoom.name}</h3>
                  <button
                    onClick={() => setSelectedRoom(null)}
                    className="absolute top-6 right-6 text-brand-gold hover:text-white text-sm"
                  >
                    ✕
                  </button>
                </div>

                {/* Form Sheet */}
                <form onSubmit={handleInquirySubmit} className="p-6 space-y-4">
                  {/* Selected Stay summary banner */}
                  <div className="bg-brand-sand border border-brand-border p-4 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <span className="text-[9px] font-bold text-brand-brown/50 uppercase block">Check In</span>
                      <span className="text-xs font-bold text-brand-brown">{checkIn}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-brand-brown/50 uppercase block">Check Out</span>
                      <span className="text-xs font-bold text-brand-brown">{checkOut}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-brand-brown/50 uppercase block">Total Nights</span>
                      <span className="text-xs font-bold text-brand-gold">{nightsCount} {nightsCount === 1 ? 'Night' : 'Nights'}</span>
                    </div>
                  </div>

                  {/* Pricing estimation */}
                  <div className="flex justify-between items-center bg-brand-cream border border-brand-border px-4 py-3">
                    <span className="text-xs font-bold text-brand-brown/70 uppercase tracking-wider">Estimated Rate</span>
                    <div className="text-right">
                      <div className="flex items-baseline space-x-1">
                        <span className="font-serif font-bold text-lg text-brand-brown">
                          {selectedRoom.pricePerNight * nightsCount}
                        </span>
                        <span className="text-[10px] font-bold text-brand-gold uppercase">ETB</span>
                      </div>
                      <span className="text-[10px] text-brand-brown/50 block leading-none">{selectedRoom.pricePerNight} ETB × {nightsCount} nights</span>
                    </div>
                  </div>

                  {/* User credentials input */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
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
                      placeholder="your.email@gmail.com"
                      className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Special Requests (Optional)</label>
                    <textarea
                      rows={2}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="e.g. Quiet garden room, airport pickup requested, extra bed..."
                      className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10 resize-none"
                    />
                  </div>

                  <div className="pt-2 flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setSelectedRoom(null)}
                      className="w-1/3 border border-brand-border text-brand-brown py-3 text-xs font-bold uppercase tracking-widest hover:bg-brand-sand/30 transition-all cursor-pointer text-center"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 bg-brand-gold text-white py-3 text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-gold/90 transition-all cursor-pointer text-center"
                    >
                      Submit Inquiry
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Success Confirmation Modal */}
        <AnimatePresence>
          {bookingInquiry && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-brand-brown/70 backdrop-blur-xs flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-white max-w-md w-full p-6 text-center border border-brand-border shadow-xl"
                id="booking-success-modal"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center border border-brand-gold bg-brand-cream text-brand-gold mb-4">
                  <CheckCircle className="h-6 w-6" />
                </div>
                
                <h3 className="font-serif font-bold text-xl text-brand-brown">Inquiry Received!</h3>
                <p className="text-xs text-brand-brown/70 mt-3 px-1 leading-relaxed">
                  Thank you, <span className="font-semibold text-brand-brown">{bookingInquiry.guestName}</span>. Your reservation inquiry for the <strong>{bookingInquiry.roomName}</strong> has been logged.
                </p>

                {/* Booking summary box */}
                <div className="bg-brand-sand border border-brand-border p-4 my-5 text-left space-y-2">
                  <div className="flex justify-between text-xs text-brand-brown/70 font-mono">
                    <span>Reference Code:</span>
                    <span className="font-bold text-brand-brown">{bookingInquiry.id}</span>
                  </div>
                  <div className="flex justify-between text-xs text-brand-brown/70 font-mono">
                    <span>Check-in Date:</span>
                    <span className="font-semibold text-brand-brown">{bookingInquiry.date}</span>
                  </div>
                  <div className="flex justify-between text-xs text-brand-brown/70 font-mono">
                    <span>Nights Count:</span>
                    <span className="font-semibold text-brand-brown">{nightsCount} {nightsCount === 1 ? 'Night' : 'Nights'}</span>
                  </div>
                  <div className="flex justify-between text-xs text-brand-brown/70 font-mono">
                    <span>Est. Total Cost:</span>
                    <span className="font-bold text-brand-gold">{bookingInquiry.totalPrice} ETB</span>
                  </div>
                </div>

                <div className="bg-brand-cream border border-brand-border p-3 text-xs text-brand-brown text-left leading-normal">
                  💡 <strong>Staff Dispatch:</strong> Our polite, well-trained frontdesk team will call you at <strong className="text-brand-brown">{bookingInquiry.phone}</strong> or email <strong className="text-brand-brown">{bookingInquiry.email}</strong> shortly to lock in your booking and verify credentials.
                </div>

                <button
                  onClick={closeSuccessModal}
                  className="mt-6 w-full bg-brand-brown text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-brand-brown/90 transition-all cursor-pointer"
                >
                  Close & Browse
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
