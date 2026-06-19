import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INGREDIENTS, IMAGES } from '../data';
import { Milk, Sparkles, Smile, RefreshCw, ChefHat, Check } from 'lucide-react';

export default function IngredientsSection() {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [isChurning, setIsChurning] = useState(false);
  const [churnedResult, setChurnedResult] = useState<string | null>(null);

  const toggleIngredient = (id: string) => {
    if (churnedResult) {
      // Clear result on new pick
      setChurnedResult(null);
    }
    
    if (selectedIngredients.includes(id)) {
      setSelectedIngredients(prev => prev.filter(item => item !== id));
    } else {
      if (selectedIngredients.length >= 3) {
        // limit to max 3 ingredients for the perfect balance
        return;
      }
      setSelectedIngredients(prev => [...prev, id]);
    }
  };

  const handleChurn = () => {
    if (selectedIngredients.length === 0) return;
    setIsChurning(true);
    setChurnedResult(null);

    setTimeout(() => {
      setIsChurning(false);
      // Determine churned name based on combination
      if (selectedIngredients.includes('strawberry') && selectedIngredients.includes('milk')) {
        setChurnedResult('Velvet Strawberry Fields Cream! 🍓');
      } else if (selectedIngredients.includes('mango') && selectedIngredients.includes('honey')) {
        setChurnedResult('Golden Mango Forest Nectar! 🥭');
      } else if (selectedIngredients.includes('chocolate') && selectedIngredients.includes('pistachio')) {
        setChurnedResult('Nocciola Belgian Dark Pistachio Crack! 🍫');
      } else {
        setChurnedResult('Your Personal Artisanal Custom Sorbet! 🍨');
      }
    }, 2200);
  };

  const handleReset = () => {
    setSelectedIngredients([]);
    setChurnedResult(null);
  };

  return (
    <section
      id="ingredients"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#FFF8E8]"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/40 backdrop-blur-md border border-white/60 text-xs font-bold text-[#2E5A36] uppercase tracking-wider mb-4 shadow-sm">
            <ChefHat className="w-3.5 h-3.5 text-[#2E5A36]" />
            Zero Synthetic Pre-mixes
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#6D4C41] tracking-tight">
            Nothing Artificial. Everything Delicious.
          </h2>
          <p className="mt-4 text-base text-[#6D4C41]/85 max-w-xl mx-auto font-sans leading-relaxed">
            We list every single ingredient because we have absolutely nothing to hide. Select up to 3 farm items on the bench below to churn your own dreaming recipe!
          </p>
        </div>

        {/* Churner Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-20">
          
          {/* Left Column: Farm Bench Picker (Col 1 to 6) */}
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            <div className="bg-white/35 backdrop-blur-lg p-6 sm:p-8 rounded-3xl border border-white/60 shadow-lg">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#6D4C41]">
                    The Farm-bench Cabinet
                  </h3>
                  <p className="text-xs text-[#6D4C41]/80 font-sans">
                    Picked fresh. Pure raw minerals and sweet fruits.
                  </p>
                </div>

                <div className="text-[10px] font-bold tracking-widest uppercase text-[#A24D6F] bg-white/50 border border-white/60 px-3 py-1.5 rounded-full shadow-sm font-sans">
                  {selectedIngredients.length}/3 Custom Pick
                </div>
              </div>

              {/* Grid of raw ingredients */}
              <div className="grid grid-cols-2 gap-4">
                {INGREDIENTS.map((ing) => {
                  const isSelected = selectedIngredients.includes(ing.id);
                  return (
                    <button
                      key={ing.id}
                      onClick={() => toggleIngredient(ing.id)}
                      className={`p-4 rounded-2xl border text-left transition-all relative flex flex-col justify-between h-[110px] ${
                        isSelected
                          ? 'border-white bg-white/60 backdrop-blur-md shadow-md -translate-y-1'
                          : 'border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20 hover:border-white/60'
                      }`}
                      id={`picker-ing-${ing.id}`}
                    >
                      <div className="flex justify-between items-start w-full">
                        <span className="text-3xl">{ing.emoji}</span>
                        {isSelected && (
                          <span className="w-5 h-5 rounded-full bg-[#A24D6F] text-white flex items-center justify-center text-xs">
                            <Check className="w-3 h-3" strokeWidth={3} />
                          </span>
                        )}
                      </div>

                      <div>
                        <span className="block font-serif font-bold text-xs text-[#6D4C41]">
                          {ing.name}
                        </span>
                        <span className="block text-[9px] text-[#6D4C41]/80 mt-0.5 whitespace-nowrap overflow-hidden text-ellipsis font-sans">
                          {ing.description}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Action row */}
              {selectedIngredients.length > 0 && (
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/40">
                  <button
                    onClick={handleReset}
                    className="text-xs font-sans font-bold text-[#6D4C41] hover:text-[#A24D6F] flex items-center gap-1.5 transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reset Bench Selection
                  </button>
                  
                  <span className="text-[10px] text-[#6D4C41]/60 font-mono">
                    *Select at least 2 for rich combinations
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Copper Churn Vortex Bowl (Col 7 to 12) */}
          <div className="lg:col-span-6 bg-gradient-to-tr from-[#6D4C41]/95 to-[#4E342E]/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 text-[#FFF8E8] shadow-xl relative border border-white/20 overflow-hidden flex flex-col justify-between">
            
            {/* Swirl aesthetic rings */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />

            {/* Title / Status */}
            <div className="relative z-10 space-y-2">
              <span className="text-[10px] font-sans tracking-widest font-bold text-[#FFE3C9] uppercase">
                The Slow-Churn Copper Cauldron
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white leading-tight">
                Watch the elements emulsify!
              </h3>
            </div>

            {/* Active Churn Sphere Visual */}
            <div className="my-8 flex items-center justify-center relative min-h-[180px]">
              <AnimatePresence mode="popLayout">
                {isChurning ? (
                  // Whipping Cream Animation
                  <motion.div
                    key="churning"
                    initial={{ scale: 0.8, rotate: 0 }}
                    animate={{ scale: 1.05, rotate: 360 }}
                    exit={{ scale: 0.9 }}
                    transition={{
                      rotate: { repeat: Infinity, duration: 0.8, ease: 'linear' },
                      scale: { duration: 0.3 }
                    }}
                    className="w-32 h-32 rounded-full border-4 border-dashed border-[#FFE3C9]/95 flex items-center justify-center bg-white/10 backdrop-blur-md text-5xl shadow-inner border border-white/40"
                  >
                    🌀
                  </motion.div>
                ) : churnedResult ? (
                  // Success Result
                  <motion.div
                    key="result"
                    initial={{ scale: 0.7, y: 10, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    transition={{ type: 'spring', damping: 10 }}
                    className="text-center space-y-4"
                  >
                    <div className="inline-flex w-20 h-20 rounded-full bg-white/80 backdrop-blur-md items-center justify-center text-4xl shadow-lg border-2 border-white animate-bounce">
                      🍨
                    </div>
                    <div className="space-y-1">
                      <span className="block text-[10px] font-sans font-bold tracking-widest text-white/70 uppercase">
                        Recipe Complete!
                      </span>
                      <h4 className="text-lg sm:text-xl font-serif font-bold text-[#FFE3C9]">
                        {churnedResult}
                      </h4>
                    </div>

                    <button
                      onClick={handleReset}
                      className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-sans font-bold uppercase tracking-wider transition-colors"
                    >
                      Clear Churner
                    </button>
                  </motion.div>
                ) : (
                  // Empty state or show loaded active floating bubbles
                  <motion.div key="empty" className="flex flex-wrap gap-4 items-center justify-center max-w-sm">
                    {selectedIngredients.length === 0 ? (
                      <div className="text-center text-white/50 space-y-2 p-6 border border-dashed border-white/25 rounded-2xl bg-white/5 backdrop-blur-sm">
                        <Milk className="w-8 h-8 mx-auto stroke-1" />
                        <p className="text-xs font-sans">
                          Drag or tap ingredients from the cabinet to stage inside the cauldron!
                        </p>
                      </div>
                    ) : (
                      selectedIngredients.map((ingId) => {
                        const ing = INGREDIENTS.find(i => i.id === ingId);
                        return (
                          <motion.div
                            key={ingId}
                            initial={{ scale: 0.4, y: 30 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.5 }}
                            className="bg-white/25 backdrop-blur-md border border-white/40 px-4 py-2.5 rounded-full flex items-center gap-1.5 shadow-sm text-white font-sans font-bold text-xs"
                          >
                            <span>{ing?.emoji}</span>
                            <span>{ing?.name}</span>
                          </motion.div>
                        );
                      })
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Action triggering lever */}
            <div className="relative z-10 w-full pt-4 border-t border-white/10 flex items-center justify-between gap-4">
              <button
                disabled={selectedIngredients.length === 0 || isChurning}
                onClick={handleChurn}
                className={`flex-1 py-3.5 rounded-full font-bold text-center text-xs uppercase tracking-widest transition-all ${
                  selectedIngredients.length > 0 && !isChurning
                    ? 'bg-[#FFE3C9] hover:bg-white text-[#6D4C41] shadow-lg hover:-translate-y-0.5 cursor-pointer border border-white/20'
                    : 'bg-white/10 text-white/40 cursor-not-allowed border border-white/5'
                }`}
                id="ingredients-churn-trigger-btn"
              >
                {isChurning ? 'Churning Velvet...' : 'Slow-Churn Together'}
              </button>
            </div>

          </div>
        </div>

        {/* Flat-lay Photo Showcase Banner */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-white/60 bg-white/40 backdrop-blur-lg p-4 group">
          <div className="aspect-[21/9] rounded-2xl overflow-hidden relative">
            <img
              src={IMAGES.ingredientsShowcase}
              alt="Artisanal flat-lay of pure natural sweet strawberries, alphonso mango, dark cocoa, honey, and fresh mint leaves"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            {/* Aesthetic overlay mask */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#6D4C41]/30 to-transparent" />
          </div>

          <div className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12 max-w-sm text-white space-y-2">
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/50 backdrop-blur-md border border-white/60 text-[10px] font-bold text-[#A24D6F] font-sans tracking-widest uppercase shadow-sm">
              <Sparkles className="w-3 h-3" />
              100% Honest
            </span>
            <p className="text-xl sm:text-2xl font-bold font-serif tracking-tight drop-shadow">
              We gather directly at dawn.
            </p>
            <p className="text-xs text-white/90 font-sans leading-relaxed hidden sm:block">
              Sweet strawberry harvests, Coastal Ratnagiri mangoes, and rich organic dairy, carefully emulsified without refined chemicals.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
