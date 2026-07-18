import React from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, Compass, Clock, ShieldCheck, Heart, ArrowRight } from 'lucide-react';
import { heroImage } from '../data';

interface HeroProps {
  setActiveTab: (tab: string) => void;
  openBookingModal: () => void;
}

export default function Hero({ setActiveTab, openBookingModal }: HeroProps) {
  return (
    <div className="relative bg-brand-cream border-b border-brand-border pt-8 pb-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          
          {/* Text Content Block */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left"
          >
            {/* Neighborhood badge */}
            <div className="inline-flex items-center space-x-1.5 border border-brand-gold bg-brand-sand/30 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.15em] text-brand-brown uppercase mb-6">
              <MapPin className="h-3.5 w-3.5 text-brand-gold" />
              <span>Shecha Neighborhood, Arba Minch</span>
            </div>

            {/* Main Title */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-brown leading-tight">
              Refined Comfort & <br className="hidden sm:block" />
              <span className="font-light italic text-brand-gold">Genuine Hospitality</span>
            </h1>

            {/* Sub-description */}
            <p className="mt-6 text-sm sm:text-base text-brand-brown/80 leading-relaxed font-sans font-normal max-w-xl">
              Welcome to Wubete Hotel, a highly rated, cozy escape located in the scenic and breezy hills of Shecha. Famous among locals and travelers for the most comfortable lodgings, top-tier service, and legendary culinary delights—especially our fresh raw beef, traditional Kitfo, and fresh-caught Rift Valley fish.
            </p>

            {/* Social Proof & Badges */}
            <div className="mt-8 flex flex-wrap gap-4 items-center sm:justify-center lg:justify-start">
              {/* Google Reviews */}
              <div className="flex items-center space-x-3 bg-brand-sand/40 border border-brand-border p-3">
                <div className="text-brand-gold">
                  <Star className="h-4 w-4 fill-brand-gold text-brand-gold" />
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className="font-serif font-bold text-brand-brown text-sm">4.3 Rating</span>
                    <span className="text-[10px] text-brand-brown/50 font-mono">(138 reviews)</span>
                  </div>
                  <span className="text-[10px] text-brand-brown/60 uppercase tracking-wider font-bold block leading-none">Google Verified</span>
                </div>
              </div>

              {/* Tripadvisor */}
              <div className="flex items-center space-x-3 bg-brand-sand/40 border border-brand-border p-3">
                <div className="text-[#00B286]">
                  <Heart className="h-4 w-4 fill-current text-current" />
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className="font-serif font-bold text-brand-brown text-sm">4.6 / 5.0</span>
                    <span className="text-[10px] text-brand-brown/50 font-mono">(22 reviews)</span>
                  </div>
                  <span className="text-[10px] text-brand-brown/60 uppercase tracking-wider font-bold block leading-none">Tripadvisor Elite</span>
                </div>
              </div>
            </div>

            {/* Quick CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4">
              <button
                onClick={() => setActiveTab('menu')}
                className="flex items-center justify-center space-x-2 bg-brand-gold text-white px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-gold/90 transition-all cursor-pointer shadow-xs"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={openBookingModal}
                className="flex items-center justify-center space-x-2 border-2 border-brand-brown text-brand-brown bg-transparent px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-brown hover:text-white transition-all cursor-pointer"
              >
                <span>Check Availability</span>
              </button>
            </div>
          </motion.div>

          {/* Visual Presentation Block */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-12 lg:mt-0 lg:col-span-6 relative flex justify-center"
          >
            <div className="relative w-full max-w-lg lg:max-w-none border border-brand-border bg-brand-sand p-2 aspect-[4/3] sm:aspect-[16/9] lg:aspect-[4/3]">
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={heroImage}
                  alt="Wubete Hotel & Restaurant Cozy Atmosphere"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/40 to-transparent pointer-events-none" />
                
                {/* Overlapping Info Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-brand-cream border border-brand-border p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-sm text-brand-brown">Shecha Neighborhood</h3>
                      <p className="text-xs text-brand-brown/60 mt-0.5">Quiet, scenic & extremely tourist-friendly</p>
                    </div>
                    <div className="flex items-center space-x-1 border border-brand-gold px-2.5 py-1 text-[10px] font-bold text-brand-gold uppercase tracking-wider">
                      <Compass className="h-3 w-3" />
                      <span>2.9 Score</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Feature Grid Banner */}
        <div className="mt-16 border-t border-brand-border pt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-px bg-brand-border">
            <div className="bg-brand-cream p-6 flex flex-col space-y-3">
              <div className="text-brand-gold">
                <Clock className="h-5 w-5" />
              </div>
              <h4 className="font-serif font-bold text-base text-brand-brown">Raw Beef Special</h4>
              <p className="text-xs text-brand-brown/70 leading-relaxed">Fresh daily, served with traditional homemade Awaze & spicy Mitmita.</p>
            </div>

            <div className="bg-brand-cream p-6 flex flex-col space-y-3">
              <div className="text-brand-gold">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h4 className="font-serif font-bold text-base text-brand-brown">Highly Rated</h4>
              <p className="text-xs text-brand-brown/70 leading-relaxed">A top choice in Arba Minch with exceptional guest reviews.</p>
            </div>

            <div className="bg-brand-cream p-6 flex flex-col space-y-3">
              <div className="text-brand-gold">
                <MapPin className="h-5 w-5" />
              </div>
              <h4 className="font-serif font-bold text-base text-brand-brown">Prime Location</h4>
              <p className="text-xs text-brand-brown/70 leading-relaxed">Situated in Shecha town centre, nearby airport, springs & national park.</p>
            </div>

            <div className="bg-brand-cream p-6 flex flex-col space-y-3">
              <div className="text-brand-gold">
                <Heart className="h-5 w-5" />
              </div>
              <h4 className="font-serif font-bold text-base text-brand-brown">Well-Trained Staff</h4>
              <p className="text-xs text-brand-brown/70 leading-relaxed">Renowned for professional, hospitable, and friendly customer care.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
