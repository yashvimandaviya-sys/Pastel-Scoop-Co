import React, { useState } from 'react';
import { Mail, ArrowRight, Instagram, Facebook, Star, Clock, Sparkles } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  const footerLinks = [
    { title: 'Brand', items: ['Our Process', 'Founders Story', 'Ingredients Promise', 'Farming Cooperatives'] },
    { title: 'The Scoops', items: ['Tender Coconut', 'Alphonso Mango', 'Rose Pistachio', 'Belgian Chocolate'] },
    { title: 'Gatherings', items: ['Bulk Catering', 'Scoop Socials', 'Gift Cards', 'Careers'] }
  ];

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#6D4C41] text-[#FFF8E8] pt-20 pb-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Decorative background visual orbs */}
      <div className="absolute bottom-[-100px] left-[-50px] w-84 h-84 rounded-full bg-[#FFE3C9]/5 blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-10 w-64 h-64 bg-[#FFD6E7]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Top Segment: Brand details + Newsletter Signup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Brand block (Col 1 to 5) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-10 h-10 rounded-full bg-[#FFD6E7] flex items-center justify-center text-xl cursor-pointer hover:scale-105 transition-transform">
                🍦
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white cursor-pointer hover:opacity-90 transition-opacity">
                Pastel<span className="text-[#FFD6E7] font-serif"> Scoop Co</span>
              </span>
            </div>

            <p className="font-sans text-sm text-[#FFF8E8]/80 leading-relaxed max-w-sm">
              "Scooped From Nature, Crafted With Love"<br />
              At Pastel Scoop Co, every scoop begins with real fruits, fresh dairy, and a passion for creating flavors that feel like childhood memories.
            </p>

            {/* Quick stats / hours */}
            <div className="flex gap-4 items-center text-xs text-[#FFF8E8]/70 pt-2 font-sans font-medium">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 hover:text-[#FFD6E7] transition-colors" /> Open Daily 11 AM - 11 PM
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-[#FFD6E7] text-[#FFD6E7]" /> 4.9 Star Rating
              </span>
            </div>
          </div>

          {/* Newsletter block (Col 6 to 12) */}
          <div className="lg:col-span-7 bg-white/10 border border-white/15 backdrop-blur-md p-6 sm:p-8 rounded-3xl space-y-4 shadow-lg">
            <div>
              <h4 className="font-serif font-bold text-lg text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FFD6E7]" />
                Join The Churn Lovers Association
              </h4>
              <p className="text-xs sm:text-sm text-[#FFF8E8]/85 leading-relaxed font-sans">
                Subscribe to receive seasonal catalog drops, limited-churn availability notifications, and scoop house event invites. Zero spam, purely creamy excitement.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm focus:outline-none focus:border-[#FFD6E7] focus:bg-white/15 text-xs font-sans text-white placeholder-white/50 transition-all"
                id="newsletter-email-input"
              />
              
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-[#FFD6E7] hover:bg-white text-[#6D4C41] font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-1.5 shrink-0 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
                id="newsletter-submit-btn"
              >
                Subscribe
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            {subscribed && (
              <p className="text-xs font-semibold text-[#DDF5E1] flex items-center gap-1.5 animate-pulse">
                <span>✦</span> Yay! Welcome to the Pastel Scoop Co Family Circle. Check your inbox soon.
              </p>
            )}
          </div>

        </div>

        {/* Middle Segment: Nav Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/10">
          
          {/* Quick links loops */}
          {footerLinks.map((col, idx) => (
            <div key={idx} className="space-y-4">
              <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#FFD6E7]">
                {col.title}
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#FFF8E8]/80 font-sans">
                {col.items.map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => handleScrollToSection('flavors')}
                      className="hover:text-white transition-colors hover:underline text-left"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social connections Column */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#FFD6E7]">
              Connect
            </h4>
            
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-[#FFD6E7] flex items-center justify-center transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-[#FFD6E7] flex items-center justify-center transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>

            <p className="text-xs text-[#FFF8E8]/70 leading-relaxed font-sans">
              Tag <span className="font-bold text-white">#PastelScoopCo</span> to get featured on our store’s live digital blackboard.
            </p>
          </div>

        </div>

        {/* Bottom Segment: Copyright & SEO links */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#FFF8E8]/65 font-mono">
          <p>© 2026 Pastel Scoop Co private ltd. Crafted with ultimate love & pure ingredients.</p>
          
          <div className="flex gap-4">
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => handleScrollToSection('about')}>History</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => handleScrollToSection('ingredients')}>Lab Promise</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => handleScrollToSection('visit')}>Licensing Policy</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
