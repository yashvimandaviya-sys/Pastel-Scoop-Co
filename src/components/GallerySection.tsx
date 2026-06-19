import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { Camera, Image as ImageIcon, Heart, ArrowUpRight } from 'lucide-react';

export default function GallerySection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Ice Cream', 'Ingredients', 'Vibe', 'Craft'];

  const filteredItems = filter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <section
      id="gallery"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#A24D6F] uppercase font-sans flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-[#A24D6F]" />
              Visual Album
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#6D4C41] tracking-tight">
              Snapshots of Pure Joy
            </h2>
            <p className="text-sm sm:text-base text-[#6D4C41]/85 font-sans leading-relaxed">
              Take a virtual tour inside our flagship parlor cream houses. Simple behind-the-scenes moments churned with ultimate love.
            </p>
          </div>

          {/* Gallery Category filter */}
          <div className="flex flex-wrap gap-2 self-start md:self-end bg-white/35 p-1.5 rounded-full border border-white/50 backdrop-blur-md shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold font-sans tracking-wide transition-all uppercase cursor-pointer ${
                  filter === cat
                    ? 'bg-[#A24D6F] text-white shadow scale-105'
                    : 'text-[#6D4C41] hover:bg-white/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Pinboard layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map((item) => {
              const hexColor = item.bgColor.match(/#([a-fA-F0-9]{6})/)?.[0] || '#FFF8E8';
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`relative rounded-3xl p-6 border border-white/60 overflow-hidden shadow-[0_8px_32px_0_rgba(109,76,65,0.02)] hover:shadow-md transition-shadow group cursor-pointer flex flex-col justify-between bg-white/35 backdrop-blur-md ${item.aspect}`}
                  id={`gallery-item-${item.id}`}
                >
                  {/* Dynamic Frosted Color Ambient Highlight */}
                  <div 
                    className="absolute inset-0 opacity-12 group-hover:opacity-22 transition-opacity duration-300 pointer-events-none" 
                    style={{ backgroundColor: hexColor }} 
                  />
                  
                  {/* Visual Background Pattern Overlay */}
                  <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:16px_16px] opacity-40 group-hover:scale-105 transition-transform duration-500" />

                  {/* Card Top */}
                  <div className="relative z-10 flex justify-between items-start">
                    <span className="text-[9px] font-bold tracking-widest uppercase font-sans text-[#A24D6F] bg-white/60 backdrop-blur-sm border border-white/50 px-3 py-1.5 rounded-full shadow-sm">
                      {item.category}
                    </span>

                    <button className="w-8 h-8 rounded-full bg-white/60 backdrop-blur-sm border border-white/50 text-[#6D4C41] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Huge Emoji Centerpoint placeholder */}
                  <div className="relative z-0 text-7xl sm:text-8xl flex items-center justify-center my-6 transform group-hover:scale-125 group-hover:rotate-6 transition-all duration-500 ease-out select-none">
                    {item.image}
                  </div>

                  {/* Card Bottom / Description revealed */}
                  <div className="relative z-10 bg-white/60 backdrop-blur-md p-4 rounded-2xl border border-white/60 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-sm">
                    <h4 className="font-serif font-bold text-sm text-[#6D4C41]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#6D4C41]/85 mt-1 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Gallery Quote block */}
        <div className="mt-16 text-center max-w-xl mx-auto space-y-4">
          <p className="text-sm font-sans font-medium text-[#6D4C41]/80 leading-relaxed italic">
            "We believe that a photo can capture the sweet childhood delight of a melting waffle cone. Come click your own memories in our scoop houses!"
          </p>
          <span className="block text-xs font-bold uppercase tracking-widest text-[#A24D6F] font-sans">
            — The Scoopia Family
          </span>
        </div>

      </div>
    </section>
  );
}
