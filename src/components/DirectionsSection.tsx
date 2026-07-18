import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Navigation, MapPin, Plane, HelpCircle, ArrowRight, Map, Milestone, Footprints, Info } from 'lucide-react';
import { LANDMARKS } from '../data';

interface RouteGuide {
  title: string;
  distance: string;
  duration: string;
  steps: string[];
  tips: string;
}

export default function DirectionsSection() {
  const [startingPoint, setStartingPoint] = useState<string>('airport');

  const routeGuides: Record<string, RouteGuide> = {
    airport: {
      title: 'Arba Minch Airport (AMH) to Wubete Hotel',
      distance: '4.5 km',
      duration: '12 mins drive',
      steps: [
        'Exit the Airport gate and turn right onto the main asphalt highway toward Arba Minch city.',
        'Drive straight for 2.2 km, bypassing the scenic Nechisar National Park visual overlook point.',
        'At the grand Shecha-Sikela roundabout, take the 3rd exit heading uphill into the Shecha neighborhood (Upper Town).',
        'Continue uphill past the Arba Minch University administration blocks.',
        'Turn right at the Wubete Hotel signboard (approx. 100 meters before Saro Hotel). The cozy hotel gate will be on your left.'
      ],
      tips: '🛺 A local Bajaj (three-wheeler taxi) should cost approximately 100–150 ETB. You can also contact our hotel reception to arrange a private airport shuttle.'
    },
    sikela: {
      title: 'Sikela (Lower Town / Main Bus Terminal) to Wubete Hotel',
      distance: '2.5 km',
      duration: '7 mins drive',
      steps: [
        'Head north from the Bus Terminal toward the Sikela market square.',
        'Take the main tarmac road ascending into Shecha (Upper Town).',
        'Enjoy the cooling altitude breeze as you climb. Bypassing the local governmental office hubs.',
        'At the Shecha high-street market block, locate the left turn signposted for Wubete Hotel.',
        'Turn left and proceed 80 meters to arrive at the spacious hotel parking yard.'
      ],
      tips: '🤝 Bajajs are highly available outside the Bus Terminal. Make sure to agree on the rate (normally 40–60 ETB for shared rides, or 120 ETB for private contract).'
    },
    springs: {
      title: 'Forty Springs (Limat Nature Preserve) to Wubete Hotel',
      distance: '1.2 km',
      duration: '4 mins drive / 15 mins forest walk',
      steps: [
        'From the Forty Springs botanical springs escape, walk or drive upward on the nature road.',
        'Merge onto the Shecha high-street road heading towards town.',
        'Turn right at the crossroads next to Zebib Pension.',
        'Proceed straight. Wubete Hotel is located directly opposite Arba Minch Hotel’s south perimeter.'
      ],
      tips: '👟 This is a gorgeous, breezy, safe walk in daylight! High density of bird species can be spotted along this specific tree-canopied Shecha route.'
    }
  };

  const activeRoute = routeGuides[startingPoint];

  // Nearby hotels from user prompt
  const nearbyHotels = [
    { name: 'Arba Minch Hotel', distance: '0.6 km', rating: '3.6 (45 reviews)' },
    { name: 'Saro Hotel', distance: '0.6 km', rating: '4.4 (46 reviews)' },
    { name: 'AnjoNus Hotel', distance: '0.7 km', rating: '4.3 (6 reviews)' },
    { name: 'Forty Spring Hotel', distance: '1.0 km', rating: '3.8 (47 reviews)' },
    { name: 'Zebib Pension', distance: '1.2 km', rating: '3.5 (25 reviews)' },
    { name: 'Bekele Mola Hotel', distance: '1.4 km', rating: '3.7 (79 reviews)' },
    { name: 'Elim Lodge', distance: '1.8 km', rating: '4.2 (14 reviews)' },
  ];

  return (
    <div className="bg-white py-12 sm:py-16 border-b border-brand-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] mb-3 text-brand-gold block">Location & Access</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-brown">
            Interactive Map & Directions
          </h2>
          <p className="mt-4 text-sm text-brand-brown/80 leading-relaxed max-w-2xl mx-auto">
            Conveniently situated in Shecha—rated 2.9 (Good for visitors) based on sightseeing access, forest recreation, and ease of transit in Arba Minch.
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          
          {/* Styled Vector Map (Left 7 Columns) */}
          <div className="lg:col-span-7">
            <div className="bg-brand-cream border border-brand-border p-6 relative overflow-hidden flex flex-col items-center">
              <div className="w-full flex justify-between items-center mb-4">
                <div className="flex items-center space-x-2">
                  <Map className="h-5 w-5 text-brand-gold" />
                  <span className="font-serif font-bold text-sm text-brand-brown">Shecha Neighborhood Layout</span>
                </div>
                <span className="bg-brand-sand text-brand-brown border border-brand-border text-[10px] font-mono font-bold px-3 py-1 uppercase tracking-wider">
                  2G6Q+RQ Arba Minch
                </span>
              </div>

              {/* Vector Map SVG Graphic */}
              <div className="w-full aspect-[4/3] bg-brand-sand/30 relative overflow-hidden border border-brand-border flex items-center justify-center">
                
                {/* Visual grid, roads & parks pattern */}
                <svg className="absolute inset-0 w-full h-full text-brand-brown/5" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  
                  {/* Lakes outline indicator */}
                  <path d="M 380,40 Q 420,100 480,120 L 520,30 Z" fill="#dbeafe" opacity="0.6" stroke="#93c5fd" strokeWidth="1" />
                  <text x="410" y="60" className="text-[10px] fill-blue-500 font-bold font-sans">Lake Abaya</text>

                  {/* Main Roads */}
                  <path d="M -20,200 L 550,200" stroke="#fef08a" strokeWidth="18" strokeLinecap="round" fill="none" />
                  <path d="M -20,200 L 550,200" stroke="#C5A059" strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.4" />
                  
                  {/* Uphill Road into Shecha */}
                  <path d="M 120,200 L 120,-30" stroke="#fef08a" strokeWidth="16" strokeLinecap="round" fill="none" />
                  <path d="M 120,200 L 120,-30" stroke="#C5A059" strokeWidth="12" strokeLinecap="round" fill="none" opacity="0.5" />

                  {/* Connector Streets */}
                  <path d="M 120,100 L 300,100" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" />
                  <path d="M 300,100 L 300,320" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" />
                  <path d="M 120,280 L 300,280" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" />
                </svg>

                {/* Nechisar Forest visual indicator */}
                <div className="absolute top-4 left-4 text-brand-brown flex items-center space-x-1 bg-brand-sand border border-brand-border px-2.5 py-1">
                  <Compass className="h-3.5 w-3.5 text-brand-gold" />
                  <span className="text-[9px] font-bold uppercase tracking-widest">Nechisar Reserves</span>
                </div>

                {/* Arba Minch Airport indicator */}
                <div className="absolute bottom-6 left-6 text-brand-brown flex items-center space-x-1.5 bg-white border border-brand-border px-3 py-1.5 shadow-xs">
                  <Plane className="h-3.5 w-3.5 text-brand-gold" />
                  <span className="text-[9px] font-bold">Airport (4.5km)</span>
                </div>

                {/* Saro Hotel Marker */}
                <div className="absolute top-[75px] left-[260px] flex flex-col items-center">
                  <div className="w-2.5 h-2.5 bg-brand-brown border border-white" />
                  <span className="text-[8px] font-bold text-brand-brown/60 mt-1 bg-white/90 border border-brand-border px-1">Saro Hotel</span>
                </div>

                {/* Arba Minch Hotel Marker */}
                <div className="absolute top-[125px] left-[150px] flex flex-col items-center">
                  <div className="w-2.5 h-2.5 bg-brand-brown border border-white" />
                  <span className="text-[8px] font-bold text-brand-brown/60 mt-1 bg-white/90 border border-brand-border px-1">Arba Minch Hotel</span>
                </div>

                {/* Forty Springs marker */}
                <div className="absolute top-[230px] right-[40px] flex flex-col items-center">
                  <div className="w-3 h-3 bg-blue-500 animate-ping absolute" />
                  <div className="w-2.5 h-2.5 bg-blue-600 border border-white" />
                  <span className="text-[8px] font-bold text-blue-600 mt-1 bg-blue-50 border border-blue-100 px-1">Forty Springs</span>
                </div>

                {/* Main WUBETE HOTEL GLOWING PIN */}
                <div className="absolute top-[90px] left-[200px] flex flex-col items-center z-10 cursor-pointer">
                  {/* Pulsing ring */}
                  <span className="absolute -top-1.5 w-6 h-6 bg-brand-gold/30 animate-ping" />
                  <MapPin className="h-8 w-8 text-brand-gold fill-brand-cream" />
                  <div className="bg-brand-brown text-white font-serif font-bold text-[9px] tracking-wider px-2 py-1 border border-brand-brown -mt-1 leading-none text-center">
                    WUBETE HOTEL
                  </div>
                </div>

                {/* Map Note overlay */}
                <div className="absolute bottom-3 right-3 bg-white/95 border border-brand-border p-3 max-w-[190px]">
                  <p className="text-[9px] text-brand-brown/70 leading-normal font-sans">
                    📌 <strong>Location Tip:</strong> We are nestled right in the breezy <strong>Shecha heights</strong>, adjacent to Arba Minch town square.
                  </p>
                </div>
              </div>

              {/* Distances Landmark Grid */}
              <div className="w-full mt-5 border-t border-brand-border pt-4">
                <span className="text-[10px] font-bold text-brand-brown/40 uppercase tracking-widest block mb-3">Travel Distances to Hotel</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {LANDMARKS.map((land, idx) => (
                    <div key={idx} className="bg-white border border-brand-border p-2.5 text-left">
                      <h4 className="text-[10px] font-bold text-brand-brown truncate">{land.name}</h4>
                      <div className="flex justify-between text-[9px] text-brand-gold font-bold mt-1 uppercase">
                        <span>{land.distance}</span>
                        <span>{land.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Directions guide (Right 5 Columns) */}
          <div className="lg:col-span-5 mt-8 lg:mt-0">
            {/* Directions selector */}
            <div className="bg-white border border-brand-border p-6">
              <h3 className="font-serif font-bold text-base text-brand-brown flex items-center space-x-1.5 pb-4 border-b border-brand-border">
                <Milestone className="h-5 w-5 text-brand-gold" />
                <span>Directions Assistant</span>
              </h3>

              {/* Tabs list */}
              <div className="flex border-b border-brand-border/60 mt-4 pb-2">
                <button
                  onClick={() => setStartingPoint('airport')}
                  className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest transition-all border-b-2 text-center cursor-pointer ${
                    startingPoint === 'airport'
                      ? 'border-brand-brown text-brand-brown'
                      : 'border-transparent text-brand-brown/40 hover:text-brand-brown/75'
                  }`}
                >
                  Airport
                </button>
                <button
                  onClick={() => setStartingPoint('sikela')}
                  className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest transition-all border-b-2 text-center cursor-pointer ${
                    startingPoint === 'sikela'
                      ? 'border-brand-brown text-brand-brown'
                      : 'border-transparent text-brand-brown/40 hover:text-brand-brown/75'
                  }`}
                >
                  Sikela / Bus
                </button>
                <button
                  onClick={() => setStartingPoint('springs')}
                  className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest transition-all border-b-2 text-center cursor-pointer ${
                    startingPoint === 'springs'
                      ? 'border-brand-brown text-brand-brown'
                      : 'border-transparent text-brand-brown/40 hover:text-brand-brown/75'
                  }`}
                >
                  Springs
                </button>
              </div>

              {/* Animated steps */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={startingPoint}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 space-y-4"
                >
                  <div className="flex justify-between items-baseline bg-brand-sand px-3 py-2 text-[11px] font-bold text-brand-brown border border-brand-border">
                    <span>Distance: {activeRoute.distance}</span>
                    <span>Travel Time: {activeRoute.duration}</span>
                  </div>

                  {/* Steps list */}
                  <div className="space-y-3.5 pl-1">
                    {activeRoute.steps.map((step, idx) => (
                      <div key={idx} className="flex items-start space-x-3 text-xs text-brand-brown/80 leading-relaxed font-sans">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-brand-sand font-mono text-[9px] font-bold text-brand-brown border border-brand-border">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>

                  {/* Local tips callout */}
                  <div className="bg-brand-cream border border-brand-border p-4 text-xs text-brand-brown/70 leading-relaxed font-sans">
                    {activeRoute.tips}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Nearby hotel comparative widget */}
            <div className="bg-white border border-brand-border p-6 mt-6">
              <h4 className="font-serif font-bold text-sm text-brand-brown flex items-center space-x-1.5 mb-3">
                <Compass className="h-4 w-4 text-brand-gold" />
                <span>Alternative Hotels Nearby</span>
              </h4>
              <p className="text-[11px] text-brand-brown/60 leading-normal mb-4 font-sans">
                For comparison, Wubete Hotel is ideally situated within short walking or Bajaj distance of other lodging properties in town:
              </p>

              <div className="max-h-48 overflow-y-auto pr-1 space-y-2.5">
                {nearbyHotels.map((hot, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs border-b border-brand-border/40 pb-2.5 last:border-b-0 last:pb-0">
                    <div>
                      <span className="font-bold text-brand-brown block">{hot.name}</span>
                      <span className="text-[10px] text-brand-brown/50">Rating: {hot.rating}</span>
                    </div>
                    <span className="bg-brand-sand border border-brand-border text-brand-brown text-[10px] font-bold px-2.5 py-0.5">
                      {hot.distance}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
