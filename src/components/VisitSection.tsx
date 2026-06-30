import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Clock, Phone, Navigation, Check, CornerDownRight, Sparkles } from 'lucide-react';

export default function VisitSection() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [smsSent, setSmsSent] = useState(false);
  const [activeHopPin, setActiveHopPin] = useState<string>('flagship');

  const handleSmsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) return;
    setSmsSent(true);
    setTimeout(() => {
      setSmsSent(false);
      setPhoneNumber('');
    }, 4000);
  };

  const hotspots = [
    { id: 'flagship', label: 'Pastel Scoop Co Flagship House', x: 50, y: 55, color: '#A24D6F', text: 'Our main parlor. Churning cauldron on live display.' },
    { id: 'farm', label: 'Orchard Sourcing Hub', x: 20, y: 30, color: '#2E5A36', text: 'Where fruit baskets are brought from local orchards.' },
    { id: 'kitchen', label: 'The Secret Craft Lab', x: 80, y: 25, color: '#6D4C41', text: 'Where our chef cooks standard gulkand & roasted nuts.' }
  ];

  return (
    <section
      id="visit"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#A24D6F] uppercase font-sans flex items-center justify-center gap-1.5 mb-2">
            <MapPin className="w-4 h-4 text-[#A24D6F]" />
            Flagship Store Finder
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#6D4C41] tracking-tight">
            Visit Our Scoop House
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#6D4C41]/85 max-w-xl mx-auto font-sans leading-relaxed">
            Step into a world smelling of fresh vanilla pods and baking waffle cones. No reservations needed — bring your friends, kids, and pets along!
          </p>
        </div>

        {/* Double Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Address, Hours, SMS Form (Col 1 to 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Location & Hours Card */}
            <div className="bg-white/35 backdrop-blur-lg rounded-3xl p-6 sm:p-8 border border-white/60 shadow-lg space-y-6">
              
              {/* Address details */}
              <div className="flex gap-4 items-start pb-6 border-b border-white/40">
                <div className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm border border-white/60 flex items-center justify-center text-[#A24D6F] shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-[#6D4C41] text-base sm:text-lg">
                    The Pastel Scoop Mansion
                  </h3>
                  <p className="text-sm text-[#6D4C41]/85 mt-1 leading-relaxed font-sans">
                    Ground Floor, pastel villa, Boulevard Orchard Ave,<br />
                    Pune City, MH, 411001, India
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#A24D6F] font-sans uppercase mt-2">
                    <Navigation className="w-3 h-3" />
                    Opposite Rose Valley Garden
                  </span>
                </div>
              </div>

              {/* Hours Card */}
              <div className="flex gap-4 items-start pb-6 border-b border-white/40">
                <div className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm border border-white/60 flex items-center justify-center text-[#6D4C41] shrink-0 shadow-sm">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-[#6D4C41] text-base sm:text-lg">
                    Chamber Hours
                  </h3>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-[#6D4C41]/85 font-sans">
                    <span className="font-medium">Monday — Friday:</span>
                    <span className="font-bold">11:00 AM — 11:00 PM</span>
                    
                    <span className="font-medium">Saturday — Sunday:</span>
                    <span className="font-bold">11:00 AM — Midnight</span>
                  </div>
                </div>
              </div>

              {/* Phone Details */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm border border-white/60 flex items-center justify-center text-[#5A4DB8] shrink-0 shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-[#6D4C41] text-base sm:text-lg">
                    Direct Scoop Line
                  </h3>
                  <p className="text-sm font-bold text-[#6D4C41] mt-0.5 font-sans">
                    +91 (020) 245-7766
                  </p>
                  <p className="text-xs text-[#6D4C41]/80 leading-relaxed font-sans">
                    Call for bulk garden events or home catering.
                  </p>
                </div>
              </div>

            </div>

            {/* Directions on SMS Form */}
            <div className="bg-white/35 backdrop-blur-lg rounded-3xl p-6 sm:p-8 border border-white/60 shadow-lg space-y-4">
              <div>
                <h4 className="font-serif font-bold text-sm text-[#6D4C41] flex items-center gap-1.5">
                  <CornerDownRight className="w-4 h-4 text-[#A24D6F]" />
                  Get Coordinates via SMS
                </h4>
                <p className="text-xs text-[#6D4C41]/82 mt-1 leading-relaxed font-sans">
                  Enter your mobile number to instantly receive a Google Map navigation link standard.
                </p>
              </div>

              <form onSubmit={handleSmsSubmit} className="flex gap-2">
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-full border border-white/50 bg-white/20 backdrop-blur-sm focus:outline-none focus:border-[#A24D6F] focus:bg-white/40 text-xs font-sans font-medium text-[#6D4C41] transition-all"
                  id="sms-tel-input"
                />
                
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#6D4C41] hover:bg-[#A24D6F] text-white font-bold text-xs uppercase tracking-widest transition-colors shrink-0 cursor-pointer"
                  id="sms-submit-btn"
                >
                  Send Link
                </button>
              </form>

              <AnimatePresence>
                {smsSent && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3.5 rounded-2xl bg-emerald-550/10 backdrop-blur-md border border-emerald-500/30 text-emerald-800 text-[11px] font-sans font-bold flex items-center gap-2 shadow-sm"
                  >
                    <Check className="w-4 h-4 stroke-2 text-emerald-600" />
                    Coordinates dispatched! Check your phone messages soon.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Right Column: Custom Illustrated SVG Map (Col 6 to 12) */}
          <div className="lg:col-span-7 bg-white/35 backdrop-blur-lg rounded-3xl p-6 border border-white/60 shadow-xl flex flex-col justify-between relative overflow-hidden">
            
            {/* Background Map Contours */}
            <div className="absolute inset-0 bg-[#E8F0FE]/35 z-0 pointer-events-none" />

            {/* Custom SVG Illustration of Map Roads, Parks, Rivers */}
            <div className="absolute inset-0 z-10 opacity-70 pointer-events-none">
              <svg className="w-full h-full text-[#CBD5E1]/30 stroke-current stroke-[4px]" fill="none" viewBox="0 0 400 400" preserveAspectRatio="none">
                {/* Roads */}
                <path d="M 0,100 L 400,100" />
                <path d="M 0,300 L 400,300" />
                <path d="M 150,0 L 150,400" />
                <path d="M 300,0 L 300,400" />
                <path d="M 0,200 Q 100,200 150,150 T 400,100" />
                {/* Parks */}
                <rect x="20" y="120" width="100" height="150" fill="#E8F5E9" rx="10" />
                <rect x="250" y="150" width="120" height="120" fill="#E8F5E9" rx="10" />
                {/* River */}
                <path d="M 200,0 Q 180,100 220,200 T 180,400" stroke="#E0F7FA" strokeWidth="20" />
              </svg>
            </div>

            {/* Title / Description */}
            <div className="relative z-20 space-y-1 mb-4">
              <span className="text-[10px] uppercase font-sans font-bold tracking-widest text-[#A24D6F] flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#A24D6F]" />
                Interactive Coordinates
              </span>
              <p className="text-xs text-[#6D4C41]/85 font-sans">
                Click any hotspot marker on the custom schematic map below to inspect that landmark.
              </p>
            </div>

            {/* Interactive map zone */}
            <div className="relative flex-1 min-h-[300px] border border-white/60 rounded-2xl bg-white/40 backdrop-blur-sm shadow-inner overflow-hidden z-20">
              
              {/* Compass icon decoration */}
              <div className="absolute top-4 left-4 w-12 h-12 rounded-full border border-white/60 bg-white/30 backdrop-blur-sm flex items-center justify-center text-xs font-sans font-bold text-[#6D4C41] shadow-sm">
                N 🧭
              </div>

              {/* Hotspot Location Pins */}
              {hotspots.map((pin) => {
                const isActive = activeHopPin === pin.id;
                return (
                  <button
                    key={pin.id}
                    onClick={() => setActiveHopPin(pin.id)}
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
                    id={`map-pin-${pin.id}`}
                  >
                    {/* Ring ping animation */}
                    {isActive && (
                      <span className="absolute w-8 h-8 rounded-full bg-red-400 opacity-30 animate-ping" />
                    )}

                    {/* Pin blob circle */}
                    <div
                      style={{ backgroundColor: pin.color }}
                      className={`w-6 h-6 rounded-full border-2 border-white shadow-md flex items-center justify-center text-[10px] text-white transition-transform ${
                        isActive ? 'scale-125' : 'hover:scale-110'
                      }`}
                    >
                      📍
                    </div>

                    {/* Short hover bubble label */}
                    <span className="mt-1 px-2.5 py-1.5 rounded-xl bg-[#6D4C41]/90 backdrop-blur-sm text-[9px] text-white font-sans font-bold uppercase whitespace-nowrap shadow-sm border border-white/20">
                      {pin.label.split(' ')[1] || pin.label}
                    </span>
                  </button>
                );
              })}

              {/* Bottom detail inspector box */}
              {activeHopPin && (
                <div className="absolute bottom-4 left-4 right-4 bg-[#6D4C41]/85 backdrop-blur-md text-white p-4 rounded-xl shadow-lg border border-white/25 space-y-1">
                  <h4 className="font-serif font-bold text-xs uppercase tracking-widest text-[#FFE3C9]">
                    {hotspots.find(h => h.id === activeHopPin)?.label}
                  </h4>
                  <p className="text-[11px] text-[#FFF8E8]/95 font-sans leading-relaxed">
                    {hotspots.find(h => h.id === activeHopPin)?.text}
                  </p>
                </div>
              )}

            </div>

            {/* Reset / Standard link */}
            <div className="relative z-20 flex justify-between items-center mt-4">
              <span className="text-[10px] text-[#6D4C41]/60 font-sans font-medium">
                *Illustrated vicinity map. Not to physical scale.
              </span>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-sans font-bold text-[#A24D6F] hover:underline flex items-center gap-1"
              >
                Open Google Maps Website
                <Navigation className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
