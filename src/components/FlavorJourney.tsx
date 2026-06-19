import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FLAVORS } from '../data';
import { Flavor } from '../types';
import { Heart, Sparkles, Star, Tag, X, ChevronRight } from 'lucide-react';

export default function FlavorJourney() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'exotics' | 'classics' | 'bestsellers'>('all');
  const [activeModalFlavor, setActiveModalFlavor] = useState<Flavor | null>(null);

  const filters = [
    { key: 'all' as const, label: 'All Scoops' },
    { key: 'exotics' as const, label: 'Tropical Exotics' },
    { key: 'classics' as const, label: 'House Classics' },
    { key: 'bestsellers' as const, label: 'Best Sellers' }
  ];

  const filteredFlavors = FLAVORS.filter((f) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'exotics') return f.tags.some(t => t.includes('Exotic') || t.includes('Mango') || t.includes('Coconut'));
    if (selectedFilter === 'classics') return f.tags.some(t => t.includes('Classic') || t.includes('Royal') || t.includes('Heritage'));
    if (selectedFilter === 'bestsellers') return f.rating >= 4.9 || f.tags.some(t => t.includes('Best Seller'));
    return true;
  });

  return (
    <section
      id="flavors"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#A24D6F] uppercase font-sans flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A24D6F]" />
              The Flavor Journey
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#6D4C41] tracking-tight">
              A Symphony of Artisanal Scoops
            </h2>
            <p className="text-sm sm:text-base text-[#6D4C41]/85 font-sans leading-relaxed">
              No artificial food dye. No starch fillers. Hover on any card to reveal its sensory palette, or tap to open the recipe summary card.
            </p>
          </div>

          {/* Interactive Filter Pill Selector */}
          <div className="flex flex-wrap gap-2 bg-white/35 p-1.5 rounded-full border border-white/50 backdrop-blur-md self-start md:self-end shadow-sm">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setSelectedFilter(filter.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold font-sans tracking-widest uppercase transition-all ${
                  selectedFilter === filter.key
                    ? 'bg-[#6D4C41] text-white shadow-md scale-105'
                    : 'text-[#6D4C41] hover:bg-white/40'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Flavors Grid with Hover transition */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredFlavors.map((flavor) => {
              const hexColor = flavor.color.match(/#([a-fA-F0-9]{6})/)?.[0] || '#FFF8E8';
              return (
                <motion.div
                  key={flavor.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -6 }}
                  onClick={() => setActiveModalFlavor(flavor)}
                  className="relative rounded-3xl p-6 bg-white/30 backdrop-blur-md border border-white/60 shadow-[0_8px_32px_0_rgba(109,76,65,0.02)] hover:shadow-md cursor-pointer transition-all flex flex-col justify-between group overflow-hidden h-[260px]"
                  id={`flavor-card-${flavor.id}`}
                >
                  {/* Dynamic Frosted Color Ambient Highlight */}
                  <div 
                    className="absolute inset-0 opacity-15 group-hover:opacity-25 transition-opacity duration-300 pointer-events-none" 
                    style={{ backgroundColor: hexColor }} 
                  />
                  
                  {/* Visual Background Ripple Accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/30 rounded-full blur-2xl -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-500" />
                  
                  {/* Card Top */}
                  <div className="space-y-4 relative z-10">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center text-2xl shadow-sm border border-white/60 group-hover:rotate-12 transition-transform duration-300">
                        {flavor.emoji}
                      </div>
                      {/* Rating star block */}
                      <div className="flex items-center gap-1 bg-white/60 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-bold text-[#6D4C41] font-sans shadow-sm border border-white/50">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        {flavor.rating.toFixed(1)}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-serif font-bold text-lg md:text-xl text-[#6D4C41]">
                        {flavor.name}
                      </h3>
                      <p className="text-xs font-mono font-medium opacity-85 text-[#6D4C41]">
                        {flavor.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom / Reveal info on Hover */}
                  <div className="relative z-10 pt-4 flex items-center justify-between mt-auto">
                    <div className="flex flex-wrap gap-1">
                      {flavor.tags.slice(0, 1).map((t) => (
                        <span
                          key={t}
                          className="text-[9px] font-bold tracking-widest uppercase font-sans px-2.5 py-0.5 rounded-full bg-white/60 text-[#6D4C41] border border-white/50"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    
                    {/* Explore small link */}
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#6D4C41] flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Inspect <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Recipe / Flavor Modal zoom Overlay */}
        <AnimatePresence>
          {activeModalFlavor && (() => {
            const hexColor = activeModalFlavor.color.match(/#([a-fA-F0-9]{6})/)?.[0] || '#FFF8E8';
            return (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-[#6D4C41]/25 backdrop-blur-md z-50 flex items-center justify-center p-4 shadow-2xl"
                id="flavor-detail-modal-backdrop"
                onClick={() => setActiveModalFlavor(null)}
              >
                <motion.div
                  initial={{ scale: 0.9, y: 15 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9, y: 20 }}
                  className="w-full max-w-lg rounded-3xl p-6 sm:p-8 bg-white/50 backdrop-blur-2xl border border-white/60 shadow-2xl relative overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Dynamic Frosted Color Accent for Modal */}
                  <div 
                    className="absolute inset-0 opacity-15 pointer-events-none" 
                    style={{ backgroundColor: hexColor }} 
                  />
                  
                  {/* Decorative floating shapes in Modal */}
                  <div className="absolute top-[-50px] right-[-50px] w-40 h-40 bg-white/40 rounded-full blur-xl pointer-events-none" />

                  {/* Close Button */}
                  <button
                    onClick={() => setActiveModalFlavor(null)}
                    className="absolute top-4 right-4 p-2.5 bg-white/40 hover:bg-white/80 text-[#6D4C41] hover:text-[#A24D6F] rounded-full border border-white/60 transition-colors shadow-sm relative z-40"
                    aria-label="Close modal dialog"
                    id="close-flavor-modal-btn"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  {/* Modal Layout */}
                  <div className="space-y-6 relative z-10">
                    
                    {/* Top Header */}
                    <div className="flex gap-4 items-center">
                      <div className="w-16 h-16 rounded-full bg-white/60 backdrop-blur-md flex items-center justify-center text-4xl shadow border border-white/60">
                        {activeModalFlavor.emoji}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#6D4C41]">
                            {activeModalFlavor.name}
                          </h3>
                          <div className="flex items-center gap-0.5 bg-white/60 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-xs font-sans font-bold text-[#6D4C41] shadow-sm border border-white/50">
                            <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                            {activeModalFlavor.rating}
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm font-sans font-semibold text-[#6D4C41]/85 mt-0.5">
                          {activeModalFlavor.tagline}
                        </p>
                      </div>
                    </div>

                    {/* Badges Stack */}
                    <div className="flex flex-wrap gap-2">
                      {activeModalFlavor.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 text-[10px] font-bold font-sans tracking-widest uppercase bg-white/60 text-[#6D4C41] px-3 py-1 rounded-full border border-white/50 shadow-sm"
                        >
                          <Tag className="w-3 h-3 text-[#A24D6F]" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Flavor Description content */}
                    <div className="space-y-3 p-4 rounded-2xl bg-white/35 backdrop-blur-md border border-white/50">
                      <h4 className="font-sans font-bold text-[#6D4C41] text-xs uppercase tracking-widest">
                        Sensory Flavor Profile:
                      </h4>
                      <p className="text-sm font-sans text-[#6D4C41]/85 leading-relaxed">
                        {activeModalFlavor.description}
                      </p>
                    </div>

                    {/* Standard Garnish recommendation notes */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-white/20 border border-white/30 rounded-xl">
                        <span className="block text-[10px] font-sans font-bold text-[#6D4C41]/60 uppercase tracking-widest">
                          Dairy Base
                        </span>
                        <span className="text-xs font-sans font-bold text-[#6D4C41]">
                          100% Organic A2 Milk
                        </span>
                      </div>

                      <div className="p-3 bg-white/20 border border-white/30 rounded-xl">
                        <span className="block text-[10px] font-sans font-bold text-[#6D4C41]/60 uppercase tracking-widest">
                          Sugar Level
                        </span>
                        <span className="text-xs font-sans font-bold text-[#6D4C41]">
                          Wild Honey Sweetened
                        </span>
                      </div>
                    </div>

                    {/* Visit Promo Line */}
                    <div className="text-center pt-2">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#6D4C41]/70">
                        ✨ Churned fresh today. Order in-person at our premium Scoop Houses.
                      </span>
                    </div>

                  </div>
                </motion.div>
              </motion.div>
            );
          })()}
        </AnimatePresence>

      </div>
    </section>
  );
}
