import { motion } from 'motion/react';
import { IMAGES } from '../data';
import { Heart, Sparkles, Smile, Shield } from 'lucide-react';

export default function AboutSection() {
  const values = [
    {
      icon: Smile,
      title: 'Childhood Nostalgia',
      description: 'Flavors crafted precisely to recall sunny vacation afternoons and simple honest goodness.',
      color: 'bg-[#FFD6E7] text-[#A24D6F]'
    },
    {
      icon: Heart,
      title: '100% Honest Ingredients',
      description: 'Zero food coloring, industrial stabilizers, or vegetable fats. If it is not in nature, it is not in our churner.',
      color: 'bg-[#FFE3C9] text-[#6D4C41]'
    },
    {
      icon: Shield,
      title: 'Small Batch Care',
      description: 'Churned slowly in micro-quantities to preserve the rich, velvety density and delicious fruity aroma.',
      color: 'bg-[#DDF5E1] text-[#2E5A36]'
    }
  ];

  return (
    <section
      id="about"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#FFF8E8]"
    >
      {/* Decorative vectors in corners */}
      <div className="absolute top-12 right-[5%] w-24 h-24 bg-[#E8E0FF]/30 rounded-full blur-xl pointer-events-none" />
      <div className="absolute bottom-16 left-[5%] w-32 h-32 bg-[#FFD6E7]/25 rounded-full blur-xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Dreamy Interior Photo Showcase */}
          <div className="lg:col-span-6 relative">
            {/* Soft decorative background panel mimicking a polaroid frame */}
            <div className="absolute -inset-4 bg-white/20 backdrop-blur-md rounded-3xl -rotate-2 scale-[1.02] -z-10 border border-white/30 shadow-sm" />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="bg-white/50 backdrop-blur-lg p-4 rounded-3xl shadow-xl border border-white/60 relative overflow-hidden group"
            >
              {/* Parlor Interior Image */}
              <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                <img
                  src={IMAGES.parlorInterior}
                  alt="Cozy interior of Scoopia Naturals flagship ice cream parlor"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#6D4C41]/30 via-transparent to-transparent opacity-80" />
              </div>

              {/* Float Badge overlay */}
              <div className="absolute bottom-8 left-8 bg-white/60 backdrop-blur-md text-[#6D4C41] px-4 py-2 rounded-2xl shadow-lg flex items-center gap-1.5 border border-white/70">
                <Sparkles className="w-3.5 h-3.5 text-[#A24D6F] animate-spin" style={{ animationDuration: '6s' }} />
                <span className="text-[11px] font-bold tracking-wider uppercase font-sans">Our Flagship Parlor</span>
              </div>
            </motion.div>

            {/* Little overlapping sticker detail */}
            <div className="absolute -bottom-6 -right-4 bg-white/45 backdrop-blur-md hover:rotate-3 transition-transform p-3.5 rounded-2xl shadow-lg border border-white/60 text-center max-w-[150px] hidden sm:block">
              <span className="text-2xl">🍨</span>
              <p className="text-[10px] uppercase tracking-widest font-bold text-[#6D4C41] mt-1 font-sans">Stamping Love</p>
              <p className="text-[9px] text-[#6D4C41]/75 leading-tight font-sans">Est. 2026</p>
            </div>
          </div>

          {/* Right Column: Narrative & Values */}
          <div className="lg:col-span-6 space-y-8 flex flex-col justify-center">
            <div className="space-y-4">
              <span className="text-xs font-bold tracking-widest text-[#A24D6F] uppercase font-sans flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A24D6F]" />
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#6D4C41] tracking-tight leading-tight">
                Crafted in Chilled Pots, <br />
                Served with a <span className="text-[#A24D6F] italic">Warm Heart</span>
              </h2>
              <div className="space-y-4 text-base text-[#6D4C41]/85 font-sans leading-relaxed">
                <p>
                  At Scoopia Naturals, every scoop begins with farm fresh cream, thick dairy milk, and organic fruit pulps extracted by hand. We believe ice cream isn’t just dessert — it is a sweet, frozen trip down memory lane.
                </p>
                <p>
                  We are deeply committed to avoiding pre-mix powders, vegetable oil fats, or artificial food flavors. Every bite is simple, honest, and absolutely real.
                </p>
              </div>
            </div>

            {/* Quick Values Stack */}
            <div className="space-y-4 pt-2">
              {values.map((v, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15, duration: 0.6 }}
                  className="flex gap-4 items-start p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/40 transition-all shadow-[0_4px_24px_rgba(109,76,65,0.02)]"
                >
                  <div className={`p-3 rounded-xl flex-shrink-0 ${v.color}`}>
                    <v.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-[#6D4C41] text-sm sm:text-base">
                      {v.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#6D4C41]/75 mt-0.5 leading-relaxed font-sans">
                      {v.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
