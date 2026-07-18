import React, { useState } from 'react';
import { Menu, X, Utensils, BedDouble, Navigation, Star, Phone, CalendarCheck } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openBookingModal: () => void;
}

export default function Navbar({ activeTab, setActiveTab, openBookingModal }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'overview', name: 'Overview', icon: Star },
    { id: 'menu', name: 'Dining', icon: Utensils },
    { id: 'rooms', name: 'Rooms', icon: BedDouble },
    { id: 'reviews', name: 'Reviews', icon: Star },
    { id: 'directions', name: 'Location', icon: Navigation },
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-[#E5E1D8] bg-[#FCFAF7] transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 justify-between items-center">
          {/* Logo / Brand */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleTabClick('overview')}>
            <h1 className="text-2xl font-serif font-bold tracking-tight text-brand-brown">
              WUBETE<span className="font-light">HOTEL</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`px-3 py-2 text-xs font-bold uppercase tracking-[0.15em] transition-all relative ${
                    isActive
                      ? 'text-brand-gold border-b-2 border-brand-gold font-bold'
                      : 'text-brand-brown/70 hover:text-brand-brown'
                  }`}
                  id={`nav-item-${item.id}`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Call Action */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => handleTabClick('staff')}
              className={`text-[10px] font-bold uppercase tracking-widest px-3 py-2 border border-dashed transition-all ${
                activeTab === 'staff'
                  ? 'border-brand-gold text-brand-gold bg-brand-sand'
                  : 'border-brand-brown/30 text-brand-brown/70 hover:text-brand-brown hover:border-brand-brown'
              }`}
              title="Staff Portal Login"
            >
              🔐 Staff Portal
            </button>
            <a
              href="tel:0930571111"
              className="text-xs font-bold uppercase tracking-widest px-3 py-2 border border-brand-brown text-brand-brown hover:bg-brand-brown/5 transition-all"
            >
              093 057 1111
            </a>
            <button
              onClick={openBookingModal}
              className="bg-brand-brown text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-brand-brown/90 transition-colors active:scale-98 cursor-pointer"
              id="desktop-book-btn"
            >
              Book Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-2">
            <a
              href="tel:0930571111"
              className="p-2 text-brand-brown hover:text-brand-gold transition-colors"
              title="Call Hotel"
            >
              <Phone className="h-5 w-5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 text-brand-brown hover:text-brand-gold transition-all"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-[#E5E1D8] bg-[#FCFAF7] px-4 pt-2 pb-6 space-y-1 shadow-lg animate-fade-in">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`flex w-full items-center px-4 py-3 text-sm font-bold uppercase tracking-widest transition-all ${
                  isActive
                    ? 'bg-brand-sand text-brand-gold border-l-4 border-brand-gold font-bold'
                    : 'text-brand-brown/80 hover:bg-brand-sand/50'
                }`}
                id={`mobile-nav-${item.id}`}
              >
                <span>{item.name}</span>
              </button>
            );
          })}
          <div className="pt-4 pb-2 border-t border-[#E5E1D8] flex flex-col space-y-3">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-brand-brown/70">
              <span>Reservations:</span>
              <a href="tel:0930571111" className="text-brand-brown font-bold border-b border-brand-brown">
                093 057 1111
              </a>
            </div>
            <button
              onClick={() => {
                setIsOpen(false);
                openBookingModal();
              }}
              className="w-full bg-brand-gold text-white py-3 text-xs font-bold uppercase tracking-widest text-center shadow-xs hover:bg-brand-gold/90"
              id="mobile-book-btn"
            >
              Book Room or Table
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                handleTabClick('staff');
              }}
              className="w-full border border-[#E5E1D8] text-brand-brown py-3 text-xs font-bold uppercase tracking-widest text-center hover:bg-brand-sand bg-white"
            >
              🔐 Staff Portal Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
