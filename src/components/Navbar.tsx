import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Star } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Our Story', targetId: 'about' },
    { name: 'Flavors', targetId: 'flavors' },
    { name: 'Ingredients', targetId: 'ingredients' },
    { name: 'Seasonal Specials', targetId: 'seasonal' },
    { name: 'Gallery', targetId: 'gallery' },
    { name: 'Visit Us', targetId: 'visit' }
  ];

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <nav
      id="top-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/45 backdrop-blur-lg border-b border-white/40 shadow-[0_8px_32px_0_rgba(109,76,65,0.05)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo & Slogan */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-full bg-white/50 backdrop-blur-md border border-white/60 flex items-center justify-center shadow-inner relative overflow-hidden group">
              <span className="text-xl group-hover:scale-125 transition-transform duration-300">🍦</span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-[#6D4C41]">
                Scoopia<span className="italic font-normal text-[#A24D6F]">Naturals</span>
              </span>
              <p className="hidden xs:block text-[9px] tracking-[0.2em] text-[#6D4C41]/80 uppercase font-sans font-semibold mt-0.5">
                "Scooped with Love"
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {menuItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleScrollTo(item.targetId)}
                  className="font-sans text-sm font-semibold uppercase tracking-wider text-[#6D4C41] hover:text-[#A24D6F] transition-all relative group py-2"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FFD6E7] transition-all group-hover:w-full" />
                </button>
              ))}
            </div>

            {/* Visit Call to Action */}
            <button
              onClick={() => handleScrollTo('visit')}
              className="px-5 py-2.5 rounded-full bg-white/50 backdrop-blur-md hover:bg-white/80 text-[#6D4C41] font-bold text-xs tracking-widest uppercase shadow-sm hover:shadow-md hover:-translate-y-0.5 flex items-center gap-1.5 border border-white/60"
              id="visit-scoop-house-btn"
            >
              <Star className="w-3.5 h-3.5 animate-pulse text-[#A24D6F]" />
              Visit Scoop House
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full bg-[#FFE3C9]/40 hover:bg-[#FFE3C9]/70 text-[#6D4C41] transition-colors"
              aria-label="Toggle navigation menu"
              id="mobile-nav-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/70 backdrop-blur-2xl border-b border-white/45 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {menuItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleScrollTo(item.targetId)}
                  className="block w-full text-left font-sans text-lg font-medium text-[#6D4C41] hover:text-[#A24D6F] py-2 px-3 hover:bg-[#FFE3C9]/30 rounded-lg transition-colors"
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-4 border-t border-[#FFE3C9]/50">
                <button
                  onClick={() => handleScrollTo('visit')}
                  className="w-full text-center py-3 rounded-full bg-[#A24D6F] text-white font-bold text-xs tracking-widest uppercase shadow-md flex items-center justify-center gap-2"
                >
                  <Star className="w-4 h-4 animate-spin text-white" />
                  Visit Scoop House
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
