import { motion } from 'motion/react';
import { Milk, Sparkles, ShieldCheck, Heart, Leaf, Star } from 'lucide-react';

export default function WhyChooseUs() {
  const points = [
    {
      icon: Milk,
      title: 'Fresh Farm A2 Milk',
      desc: 'Our dairy is premium quality, cold-filtered local farm milk. We avoid all cheap synthetic vegetable oils or milk solids.',
      badge: '100% Pure',
      hex: '#FFF8E8',
      span: 'lg:col-span-8'
    },
    {
      icon: Leaf,
      title: 'Zero Chemical Preservatives',
      desc: 'No artificial food dyes or structural emulsifiers. Pure natural shelf life preserves flavor honesty.',
      badge: 'Zero Syrups',
      hex: '#DDF5E1',
      span: 'lg:col-span-4'
    },
    {
      icon: Sparkles,
      title: '100% Sun-ripened Fruit Pulp',
      desc: 'We never cook artificial syrup gels. Real fruit is chopped and folded straight from trees into the cauldron to seal that juicy, authentic bite.',
      badge: 'True Farm Harvest',
      hex: '#FFD6E7',
      span: 'lg:col-span-4'
    },
    {
      icon: ShieldCheck,
      title: 'Copper Cauldron Slow Churn',
      desc: 'Slow churning prevents air pockets from inflating, raising density and creating a velvet, meltingly slow lick that traditional fast machinery can never replicate.',
      badge: 'Artisanal Craft',
      hex: '#E8E0FF',
      span: 'lg:col-span-8'
    }
  ];

  return (
    <section
      id="why-choose-us"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#A24D6F] uppercase font-sans flex items-center justify-center gap-1.5 mb-2">
            <Heart className="w-3.5 h-3.5 text-[#A24D6F] animate-pulse" />
            The Pastel Scoop Co Promise
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#6D4C41] tracking-tight">
            Why People Fall Deeply In Love
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#6D4C41]/85 max-w-xl mx-auto font-sans leading-relaxed">
            It takes painstaking dedication to do things standard-simple. We reject the industrial shortcuts because your loved ones deserve nothing but the finest scoop.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {points.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.1, duration: 0.7 }}
              className={`rounded-3xl p-6 sm:p-8 border border-white/60 bg-white/35 backdrop-blur-md shadow-[0_8px_32px_0_rgba(109,76,65,0.02)] hover:shadow-md transition-shadow relative overflow-hidden group ${p.span} flex flex-col justify-between`}
            >
              {/* Dynamic Frosted Color Ambient Highlight */}
              <div 
                className="absolute inset-0 opacity-12 group-hover:opacity-22 transition-opacity duration-300 pointer-events-none" 
                style={{ backgroundColor: p.hex }} 
              />
              
              {/* Card top */}
              <div className="relative z-10 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-2xl bg-white/65 backdrop-blur-sm border border-white/60 shadow-sm flex items-center justify-center text-[#6D4C41]">
                    <p.icon className="w-6 h-6 stroke-1.5" />
                  </div>
                  
                  {/* Category Pill */}
                  <span className="text-[9px] font-bold tracking-widest uppercase font-sans px-3 py-1.5 rounded-full bg-white/60 text-[#6D4C41] border border-white/50 shadow-sm">
                    {p.badge}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-xl text-[#6D4C41]">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#6D4C41]/85 font-sans leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>

              {/* Background ambient symbols for texture */}
              <div className="absolute right-4 bottom-4 text-[#6D4C41]/5 text-8xl font-sans leading-none pointer-events-none -z-10 group-hover:scale-110 duration-700">
                ⭐
              </div>

            </motion.div>
          ))}
        </div>

        {/* Quality Seal Banner below Bento Grid */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-white/40 backdrop-blur-md border border-white/60 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white/60 backdrop-blur-sm border border-white/60 flex items-center justify-center text-3xl shrink-0 shadow-sm">
              🇮🇳
            </div>
            <div>
              <h4 className="font-serif font-bold text-base text-[#6D4C41]">
                Locally Owned & Crafted Handcrafts
              </h4>
              <p className="text-xs sm:text-sm text-[#6D4C41]/80 mt-0.5 leading-relaxed font-sans">
                Every batch supports small local organic farmers, dairy owners, and cottage gatherers.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {[1, 2, 3, 4, 5].map((_, idx) => (
              <Star key={idx} className="w-4 h-4 fill-[#A24D6F] text-[#A24D6F]" />
            ))}
            <span className="text-xs font-bold font-sans text-[#6D4C41] ml-1">
              (5.0 Rated)
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
