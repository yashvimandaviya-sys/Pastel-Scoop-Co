import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STORY_STEPS } from '../data';
import { Sparkles, ArrowRight, ArrowLeft, RotateCw } from 'lucide-react';

export default function StorySection() {
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    setActiveStep((prev) => (prev + 1) % STORY_STEPS.length);
  };

  const handlePrev = () => {
    setActiveStep((prev) => (prev - 1 + STORY_STEPS.length) % STORY_STEPS.length);
  };

  const currentStepData = STORY_STEPS[activeStep];

  // Colors for each story step to set a dynamic soft mood
  const stepColors = [
    'bg-gradient-to-br from-[#FFF8E8] via-[#FFD6E7]/20 to-[#FFE3C9]/30', // Pick fruits
    'bg-gradient-to-br from-[#FFF8E8] via-[#D9F0FF]/25 to-[#FFF2E0]/30', // Swirl milk
    'bg-gradient-to-br from-[#FFF8E8] via-[#E8E0FF]/20 to-[#ECF8F0]/30', // Blending
    'bg-gradient-to-br from-[#FFF8E8] via-[#FFD6E7]/30 to-[#D9F0FF]/30', // Ready scoop
  ];

  return (
    <section
      id="story"
      className={`relative py-24 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${stepColors[activeStep]} overflow-hidden`}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/40 backdrop-blur-md border border-white/60 text-xs font-bold text-[#6D4C41] uppercase tracking-wider mb-4 shadow-sm">
            <RotateCw className="w-3.5 h-3.5 animate-spin text-[#A24D6F]" style={{ animationDuration: '8s' }} />
            The Magic Alchemy
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#6D4C41] tracking-tight">
            How Our Magic Whisks
          </h2>
          <p className="mt-4 text-base text-[#6D4C41]/85 max-w-xl mx-auto font-sans leading-relaxed">
            From the sunny orchard branch right down to your premium scoop cup. Tap or scroll to explore our honest, real-fruit transformation story.
          </p>
        </div>

        {/* Storyboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Detail Card (Steps) - Column 1 to 5 */}
          <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
            <div className="space-y-4">
              {STORY_STEPS.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all duration-500 flex gap-4 ${
                      isActive
                        ? 'bg-white/60 backdrop-blur-md shadow-lg border-white/70 translate-x-2'
                        : 'bg-white/15 border-transparent hover:bg-white/35 hover:translate-x-1'
                    }`}
                  >
                    {/* Index Badge */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        isActive ? 'bg-[#A24D6F] text-white shadow-sm' : 'bg-white/40 text-[#6D4C41] border border-white/50'
                      }`}
                    >
                      {idx + 1}
                    </div>

                    <div className="flex-1 space-y-1">
                      <h3
                        className={`font-serif font-bold text-base md:text-lg transition-colors ${
                          isActive ? 'text-[#A24D6F]' : 'text-[#6D4C41]'
                        }`}
                      >
                        {step.title}
                      </h3>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="text-xs sm:text-sm text-[#6D4C41]/85 leading-relaxed pt-1 font-sans"
                        >
                          {step.description}
                        </motion.p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Step Navigation Controls */}
            <div className="flex items-center justify-between bg-white/40 backdrop-blur-md p-4 rounded-full border border-white/50 max-w-sm shadow-sm">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-white/50 hover:bg-white text-[#6D4C41] border border-white/60 flex items-center justify-center transition-colors hover:scale-105"
                aria-label="Previous story step"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <div className="flex gap-2">
                {STORY_STEPS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === activeStep ? 'w-8 bg-[#A24D6F]' : 'w-2.5 bg-white/60 border border-white/20'
                    }`}
                    aria-label={`Go to step ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-[#6D4C41] hover:bg-[#A24D6F] text-white flex items-center justify-center transition-colors hover:scale-105"
                aria-label="Next story step"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Alchemy Visual Canvas - Column 6 to 12 */}
          <div className="lg:col-span-7 h-[360px] sm:h-[480px] bg-white/35 backdrop-blur-lg rounded-3xl border border-white/60 shadow-xl relative overflow-hidden order-1 lg:order-2 flex items-center justify-center p-6">
            
            {/* Visual Grid Backdrop */}
            <div className="absolute inset-0 bg-[radial-gradient(#FFE3C9_1.5px,transparent_1.5px)] [background-size:20px_20px] opacity-40" />

            {/* Interactive Whirlpool Churn container */}
            <div className="absolute w-[240px] sm:w-[350px] h-[240px] sm:h-[350px] rounded-full border border-white/50 bg-[#FFF8E8]/20 flex items-center justify-center shadow-inner">
              <div className="absolute w-[180px] sm:w-[260px] h-[180px] sm:h-[260px] rounded-full bg-white/30 border border-white/55 flex items-center justify-center">
                {/* Simulated mechanical vortex lines */}
                <div className="absolute inset-0 rounded-full border border-dashed border-[#A24D6F]/10 animate-[spin_40s_linear_infinite]" />
                <div className="absolute inset-2 rounded-full border border-dotted border-[#FFE3C9] animate-[spin_20s_reverse_linear_infinite]" />
              </div>
            </div>

            {/* Animations for Current Step */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 flex items-center justify-center p-4"
              >
                {/* Render the floating interactive ingredients inside the churning kettle */}
                {currentStepData.illustratedElements.map((el, itemIdx) => (
                  <motion.div
                    key={itemIdx}
                    initial={{ y: -80, opacity: 0, scale: 0 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 100,
                      damping: 10,
                      delay: itemIdx * 0.15,
                    }}
                    className={`absolute flex flex-col items-center select-none ${el.style}`}
                  >
                    {/* Icon/Emoji */}
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/55 backdrop-blur-md shadow-md border border-white/70 flex items-center justify-center text-3xl hover:scale-125 transition-transform duration-300 cursor-grab active:cursor-grabbing">
                      {el.emoji}
                    </div>
                    {/* Title tooltip label */}
                    <span className="mt-1.5 px-2 py-0.5 rounded bg-[#6D4C41]/90 text-[9px] font-bold text-[#FFF8E8] tracking-widest uppercase whitespace-nowrap shadow-sm font-sans">
                      {el.label}
                    </span>
                  </motion.div>
                ))}

                {/* Micro center stage display based on state */}
                <div className="z-10 flex flex-col items-center justify-center">
                  {currentStepData.visualState === 'fruit_drop' && (
                    <div className="text-center px-4">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
                        className="text-5xl"
                      >
                        🍓
                      </motion.div>
                      <span className="mt-3 block text-xs font-bold text-[#A24D6F] tracking-widest uppercase font-mono">
                        Stage 1: Harvest Fruit
                      </span>
                    </div>
                  )}

                  {currentStepData.visualState === 'milk_swirl' && (
                    <div className="text-center px-4 flex flex-col items-center">
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                        className="w-16 h-16 rounded-full border-4 border-t-[#D9F0FF] border-r-white/0 border-b-[#E8E0FF] border-l-white/0 flex items-center justify-center text-4xl shadow"
                      >
                        🥛
                      </motion.div>
                      <span className="mt-4 block text-xs font-bold text-[#6D4C41] tracking-widest uppercase font-mono">
                        Stage 2: Continuous Swirl
                      </span>
                    </div>
                  )}

                  {currentStepData.visualState === 'cream_forming' && (
                    <div className="text-center px-4">
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                        className="text-5xl"
                      >
                        🌸
                      </motion.div>
                      <span className="mt-3 block text-xs font-bold text-[#6D4C41] tracking-widest uppercase font-mono">
                        Stage 3: Vanilla Churn
                      </span>
                    </div>
                  )}

                  {currentStepData.visualState === 'scoop_ready' && (
                    <div className="text-center px-4">
                      <motion.div
                        animate={{ y: [-4, 4, -4] }}
                        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                        className="text-6xl"
                      >
                        🍨
                      </motion.div>
                      <span className="mt-3 block text-xs font-bold text-[#A24D6F] tracking-widest uppercase font-mono flex items-center justify-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#A24D6F]" /> Scoop Complete!
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Churn Handle Hint */}
            <div className="absolute bottom-4 right-6 flex items-center gap-1.5 bg-white/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/60 text-[10px] font-bold text-[#6D4C41]/80 font-sans tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
              Interactive Cauldron Active
            </div>
          </div>
        </div>

        {/* Scroll Process Tip */}
        <div className="mt-16 text-center text-xs text-[#6D4C41]/60 font-mono max-w-sm mx-auto flex items-center justify-center gap-2">
          <span>🍨 Touch the items above to watch ingredients spin inside the copper cauldron</span>
        </div>

      </div>
    </section>
  );
}
