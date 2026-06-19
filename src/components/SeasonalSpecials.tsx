import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SEASONAL_SPECIALS } from '../data';
import { Sparkles, Calendar, ArrowLeft, ArrowRight, Sun, CloudRain, Snowflake, Award } from 'lucide-react';

export default function SeasonalSpecials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + SEASONAL_SPECIALS.length) % SEASONAL_SPECIALS.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % SEASONAL_SPECIALS.length);
  };

  const currentSpecial = SEASONAL_SPECIALS[currentIndex];

  // Map seasons to icons for playful visuals
  const getSeasonIcon = (id: string) => {
    switch (id) {
      case 'spec-1': return <Sun className="w-5 h-5 text-amber-500" />;
      case 'spec-2': return <CloudRain className="w-5 h-5 text-indigo-500" />;
      case 'spec-3': return <Snowflake className="w-5 h-5 text-blue-500" />;
      case 'spec-4': return <Award className="w-5 h-5 text-purple-500" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="seasonal"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#FFFBF0] overflow-hidden"
    >
      {/* Visual background ripple rings */}
      <div className="absolute top-1/4 left-[-150px] w-80 h-80 rounded-full bg-[#FFE3C9]/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-[-150px] w-96 h-96 rounded-full bg-[#FFD6E7]/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#A24D6F] uppercase font-sans flex items-center justify-center gap-1.5 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#A24D6F] animate-spin" style={{ animationDuration: '6s' }} />
            Limited Churn Releases
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#6D4C41] tracking-tight">
            The Seasonal Chronicles
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#6D4C41]/85 font-sans leading-relaxed">
            Just like the natural cycles of nature’s harvest, these exclusive flavors disappear when the season ends. Churned strictly in single-barrel copper jars.
          </p>
        </div>

        {/* Carousel Visual Frame */}
        <div className="relative max-w-4xl mx-auto">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl p-6 sm:p-10 border border-white/60 bg-white/35 backdrop-blur-md shadow-lg relative min-h-[340px] sm:min-h-[280px] flex flex-col justify-between overflow-hidden"
            >
              
              {/* Dynamic Frosted Color Ambient Highlight Layer */}
              <div 
                className={`absolute inset-0 bg-gradient-to-br ${currentSpecial.color} opacity-15 pointer-events-none`} 
              />

              {/* Corner Ribbon Badge */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-white/60 backdrop-blur-sm text-[#6D4C41] font-bold text-[10px] tracking-widest uppercase font-sans px-3.5 py-1.5 rounded-2xl shadow-sm border border-white/60 flex items-center gap-1.5 relative z-10 shadow-sm">
                <Calendar className="w-3.5 h-3.5 text-[#A24D6F]" />
                {currentSpecial.badge}
              </div>

              {/* Main Content Layout */}
              <div className="space-y-6 relative z-10 max-w-lg md:max-w-xl">
                
                {/* Season Label */}
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-white/65 backdrop-blur-sm border border-white/60 flex items-center justify-center shadow-sm">
                    {getSeasonIcon(currentSpecial.id)}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#6D4C41]/90 font-sans">
                    {currentSpecial.season}
                  </span>
                </div>

                {/* Name */}
                <h3 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight text-[#6D4C41]">
                  {currentSpecial.name}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-[#6D4C41]/85 font-sans leading-relaxed">
                  {currentSpecial.description}
                </p>

              </div>

              {/* Big decorative emoji backdrop layout */}
              <div className="absolute right-6 bottom-4 text-7xl sm:text-9xl opacity-30 select-none pointer-events-none z-0 transform group-hover:scale-110 duration-500">
                {currentSpecial.image}
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Carousel Trigger Paddel Overlays */}
          <div className="absolute inset-y-1/2 -translate-y-1/2 -left-4 sm:-left-6 z-20">
            <button
              onClick={prevSlide}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/60 backdrop-blur-sm hover:bg-white text-[#6D4C41] border border-white/60 shadow-md flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
              aria-label="Previous special item"
              id="seasonal-prev-arrow"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          <div className="absolute inset-y-1/2 -translate-y-1/2 -right-4 sm:-right-6 z-20">
            <button
              onClick={nextSlide}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/60 backdrop-blur-sm hover:bg-white text-[#6D4C41] border border-white/60 shadow-md flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
              aria-label="Next special item"
              id="seasonal-next-arrow"
            >
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

        </div>

        {/* Bullet Step Indicator */}
        <div className="flex gap-2.5 items-center justify-center mt-10">
          {SEASONAL_SPECIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-8 bg-[#6D4C41] border border-white/30' : 'w-2.5 bg-[#6D4C41]/20'
              }`}
              aria-label={`Go to seasonal itemSlide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
