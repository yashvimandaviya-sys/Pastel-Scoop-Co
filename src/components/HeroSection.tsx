import { motion } from 'motion/react';
import { IMAGES } from '../data';
import { ArrowDown, Sun, Heart, Sparkles } from 'lucide-react';

export default function HeroSection() {
  const handleScrollToFlavors = () => {
    const element = document.getElementById('flavors');
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const floatingFruits = [
    { emoji: '🍓', style: 'top-16 left-[10%] text-4xl sm:text-5xl', delay: 0 },
    { emoji: '🥭', style: 'top-1/3 right-[12%] text-5xl sm:text-6xl', delay: 1.5 },
    { emoji: '🥥', style: 'bottom-24 left-[15%] text-4xl sm:text-5xl', delay: 0.8 },
    { emoji: '🍒', style: 'bottom-16 right-[20%] text-3xl sm:text-4xl', delay: 2.1 },
    { emoji: '🍃', style: 'top-24 right-[25%] text-2xl sm:text-3xl', delay: 1.2 },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-gradient-to-b from-[#FFF8E8] via-[#FFE3C9]/40 to-[#FFF8E8] flex items-center justify-center overflow-hidden pt-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Dynamic Melting Abstract Pastel Orbs in Background */}
      <div className="absolute top-[-100px] left-[-100px] w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-[#FFD6E7]/30 blur-3xl animate-pulse -z-10" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-[#D9F0FF]/40 blur-3xl animate-pulse -z-10" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full bg-[#FFE3C9]/30 blur-2xl -z-10" />

      {/* Grid Pattern overlay for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(#6D4C41_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />

      {/* Floating Interactive Fruits */}
      {floatingFruits.map((fruit, idx) => (
        <motion.div
          key={idx}
          className={`absolute pointer-events-none select-none z-10 ${fruit.style}`}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 8, -8, 0],
            scale: [1, 1.05, 0.95, 1],
          }}
          transition={{
            duration: 6 + idx,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
            delay: fruit.delay,
          }}
        >
          {fruit.emoji}
        </motion.div>
      ))}

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-12">
        {/* Left Copy Column */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          
          {/* Slogan Pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/30 backdrop-blur-md border border-white/60 shadow-[0_4px_24px_rgba(109,76,65,0.04)] text-xs font-bold text-[#6D4C41] uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#A24D6F] animate-spin" style={{ animationDuration: '6s' }} />
            <span>Scooped From Nature, Crafted With Love</span>
            <span className="w-2 h-2 rounded-full bg-[#A24D6F]" />
          </motion.div>

          {/* Heading */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl font-serif font-bold tracking-tight text-[#6D4C41] leading-[1.05]"
            >
              Scooped From <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A24D6F] to-[#E27D86] relative italic">
                Nature
                <span className="absolute bottom-1.5 left-0 w-full h-[6px] bg-[#FFD6E7]/50 rounded-full -z-10" />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl font-medium text-[#6D4C41]/85 max-w-lg mx-auto lg:mx-0 font-sans leading-relaxed"
            >
              Real fruits. Pure dairy milk. Zero preservatives or artificial blends. Experience pure creamy nostalgia churned in small, loving batches.
            </motion.p>
          </div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={handleScrollToFlavors}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#6D4C41] hover:bg-[#A24D6F] text-[#FFF8E8] font-bold text-sm tracking-wider uppercase shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
              id="hero-explore-flavors-btn"
            >
              Explore Flavours
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                const element = document.getElementById('story');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-white/35 backdrop-blur-md hover:bg-white/75 text-[#6D4C41] font-bold text-sm tracking-widest uppercase border border-white/60 shadow-sm transition-all hover:shadow flex items-center justify-center gap-2"
              id="hero-our-story-btn"
            >
              Our Process Story
            </button>
          </motion.div>

          {/* Quick Badges inside Hero */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="pt-6 grid grid-cols-3 gap-6 border-t border-white/50 w-full max-w-md"
          >
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold font-sans text-[#A24D6F]">100%</span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#6D4C41]/70 mt-1">Natural Ingredients</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold font-sans text-[#A24D6F]">10+</span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#6D4C41]/70 mt-1">Luxury Flavors</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold font-sans text-[#A24D6F]">0%</span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#6D4C41]/70 mt-1">Artificial Blends</span>
            </div>
          </motion.div>
        </div>

        {/* Right 3D Rotating Scoop Column */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          
          {/* Rotating ambient decorative rings */}
          <div className="absolute w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] rounded-full border-2 border-dashed border-white/40 animate-[spin_50s_linear_infinite]" />
          <div className="absolute w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] rounded-full border border-dotted border-[#FFD6E7]/50 animate-[spin_80s_reverse_linear_infinite]" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="relative w-[280px] sm:w-[380px] h-[280px] sm:h-[380px] z-20 group"
          >
            {/* The actual premium generated 3D scoop */}
            <div className="w-full h-full rounded-full p-4 bg-gradient-to-tr from-[#FFD6E7]/35 via-white/20 to-white/45 backdrop-blur-md shadow-2xl flex items-center justify-center overflow-hidden border-4 border-white select-none relative">
              <motion.img
                src={IMAGES.heroScoop}
                alt="3D floating gourmet strawberry-coconut ice cream scoop by Scoopia Naturals"
                className="w-full h-full object-cover rounded-full pointer-events-none filter saturate-[1.1] hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
                animate={{
                  y: [-8, 8, -8],
                  rotate: [0, 4, -4, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
              />
              {/* Soft overlay highlights */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#6D4C41]/10 via-transparent to-transparent pointer-events-none rounded-full" />
            </div>

            {/* Little popups pointing out qualities */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-2 bg-white/45 backdrop-blur-md px-3.5 py-1.5 rounded-2xl shadow-md border border-white/60 flex items-center gap-1.5"
            >
              <span className="text-sm">🍓</span>
              <span className="text-[10px] font-bold text-[#6D4C41] tracking-wider uppercase font-sans">Real Berries</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-2 -left-4 bg-white/45 backdrop-blur-md px-3.5 py-1.5 rounded-2xl shadow-md border border-white/60 flex items-center gap-1.5"
            >
              <span className="text-sm">🥥</span>
              <span className="text-[10px] font-bold text-[#6D4C41] tracking-wider uppercase font-sans">Tender Coconut Base</span>
            </motion.div>
          </motion.div>

          {/* Splattered background cream drips using SVG */}
          <div className="absolute inset-x-0 bottom-[-60px] h-[70px] pointer-events-none opacity-40 z-0">
            <svg viewBox="0 0 1440 320" className="w-[150%] h-full text-[#FFF8E8] fill-current">
              <path d="M0,192L48,208C96,224,192,256,288,245.3C384,235,480,181,576,176C672,171,768,213,864,224C960,235,1056,213,1152,192C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
