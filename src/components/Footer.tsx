import React from 'react';
import { Phone, MapPin, Globe, Clock, MessageCircle, Heart, Star } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-brown text-brand-cream border-t border-brand-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: App Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex h-9 w-9 items-center justify-center bg-brand-gold text-brand-brown font-serif font-bold text-base border border-brand-border">
                W
              </div>
              <div>
                <span className="font-serif font-bold text-base tracking-tight text-white block leading-none">
                  Wubete Hotel
                </span>
                <span className="text-[9px] font-mono tracking-widest text-brand-gold font-bold uppercase block mt-1.5">
                  Arba Minch, Ethiopia
                </span>
              </div>
            </div>
            
            <p className="text-xs text-brand-cream/80 leading-relaxed font-sans">
              One of Arba Minch’s most comfortable, highly-rated hospitality destinations. Situated in Shecha, providing cozy accommodation, excellent guest care, and delicious Ethiopian raw beef and fresh Rift Valley stews.
            </p>

            <div className="flex items-center space-x-1 text-xs text-brand-cream/70">
              <span>Overall Rating:</span>
              <div className="flex items-center text-brand-gold">
                <Star className="h-3.5 w-3.5 fill-brand-gold text-brand-gold" />
                <span className="font-bold text-white ml-1">4.3</span>
              </div>
              <span>(138 Reviews)</span>
            </div>
          </div>

          {/* Column 2: Hours of Operation */}
          <div>
            <h4 className="font-serif font-bold text-xs text-white uppercase tracking-widest mb-4 flex items-center space-x-2">
              <Clock className="h-4 w-4 text-brand-gold" />
              <span>Service Hours</span>
            </h4>
            
            <ul className="space-y-2 text-xs text-brand-cream/80">
              <li className="flex justify-between border-b border-brand-cream/10 pb-1.5">
                <span className="text-brand-cream/60">Hotel Frontdesk:</span>
                <span className="font-bold text-white">24 Hours / 7 Days</span>
              </li>
              <li className="flex justify-between border-b border-brand-cream/10 pb-1.5">
                <span className="text-brand-cream/60">Restaurant Dining:</span>
                <span className="font-bold text-white">6:30 AM – 11:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-brand-cream/10 pb-1.5">
                <span className="text-brand-cream/60">Fresh Raw Beef cuts:</span>
                <span className="font-bold text-brand-gold font-mono">11:30 AM onward</span>
              </li>
              <li className="flex justify-between">
                <span className="text-brand-cream/60">Room Service:</span>
                <span className="font-bold text-white">7:00 AM – 10:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Coordinates */}
          <div>
            <h4 className="font-serif font-bold text-xs text-white uppercase tracking-widest mb-4 flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-brand-gold" />
              <span>Reach Us</span>
            </h4>
            
            <ul className="space-y-3 text-xs text-brand-cream/80">
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
                <span>
                  Shecha neighborhood, <br />
                  <strong className="text-white">2G6Q+RQ Arba Minch</strong>, Ethiopia
                </span>
              </li>

              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-brand-gold" />
                <a href="tel:0930571111" className="text-brand-gold font-bold hover:underline">
                  093 057 1111
                </a>
              </li>

              <li className="flex items-center space-x-2.5">
                <Globe className="h-4 w-4 text-brand-gold" />
                <a
                  href="http://wubetehotel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-gold transition-colors text-brand-cream/80 font-mono"
                >
                  wubetehotel.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Navigation Links */}
          <div>
            <h4 className="font-serif font-bold text-xs text-white uppercase tracking-widest mb-4">
              Explore Portal
            </h4>
            
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNavClick('overview')}
                  className="hover:text-brand-gold transition-colors text-brand-cream/70 cursor-pointer uppercase tracking-wider text-[11px]"
                >
                  Overview & Ratings
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('menu')}
                  className="hover:text-brand-gold transition-colors text-brand-cream/70 cursor-pointer uppercase tracking-wider text-[11px]"
                >
                  Restaurant & Fresh Meat Menu
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('rooms')}
                  className="hover:text-brand-gold transition-colors text-brand-cream/70 cursor-pointer uppercase tracking-wider text-[11px]"
                >
                  Browse Cozy Rooms
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('reviews')}
                  className="hover:text-brand-gold transition-colors text-brand-cream/70 cursor-pointer uppercase tracking-wider text-[11px]"
                >
                  Read & Write Guest Reviews
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('directions')}
                  className="hover:text-brand-gold transition-colors text-brand-cream/70 cursor-pointer uppercase tracking-wider text-[11px]"
                >
                  Directions Guide
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('staff')}
                  className="hover:text-brand-gold transition-colors text-brand-cream/70 cursor-pointer uppercase tracking-wider text-[11px] font-bold border-t border-brand-cream/10 pt-1 mt-1 block"
                >
                  🔐 Staff Portal Login
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom copyright bar */}
        <div className="mt-12 pt-8 border-t border-brand-cream/10 text-center flex flex-col sm:flex-row justify-between items-center text-[10px] text-brand-cream/55 font-mono">
          <p>© 2026 Wubete Hotel & Restaurant. All rights reserved.</p>
          <p className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Crafted with pride in Arba Minch, Rift Valley</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
