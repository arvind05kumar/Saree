import React from 'react';
import { Sparkles, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

export default function Footer({ onOpenStore }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-maroon-950 text-white pt-20 pb-12 px-4 sm:px-6 lg:px-8 border-t border-gold-500/40 overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-gold-500/20">
          
          {/* Brand Col (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-300 via-gold-500 to-gold-700 flex items-center justify-center text-maroon-950">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                </svg>
              </div>
              <span className="font-cinzel text-2xl font-bold tracking-[0.22em] text-white">
                NOOLAM
              </span>
            </div>
            <p className="font-serif italic text-sm text-ivory-200/80 leading-relaxed max-w-sm">
              Weaving eternity since 1924. Every drape is an unhurried communion between Tamil Nadu's master handlooms, pure mulberry silk, and sanctified temple gold.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenStore}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-400/50 text-gold-300 hover:text-maroon-950 hover:bg-gold-400 transition-all text-xs font-semibold uppercase tracking-wider"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Visit Showrooms</span>
              </button>
            </div>
          </div>

          {/* Quick Links (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-widest text-gold-400">
              The Archive
            </h4>
            <ul className="space-y-2 text-xs text-ivory-200/70 font-sans">
              <li><a href="#six-moods" className="hover:text-gold-300 transition-colors">Six Moods</a></li>
              <li><a href="#try-the-look" className="hover:text-gold-300 transition-colors">Try the Look</a></li>
              <li><a href="#pick-a-silk" className="hover:text-gold-300 transition-colors">Pick a Silk</a></li>
              <li><a href="#the-rack" className="hover:text-gold-300 transition-colors">The Rack</a></li>
              <li><a href="#bridal" className="hover:text-gold-300 transition-colors">Bridal Sanctum</a></li>
            </ul>
          </div>

          {/* Heritage Craft (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-widest text-gold-400">
              Heritage
            </h4>
            <ul className="space-y-2 text-xs text-ivory-200/70 font-sans">
              <li><a href="#the-muse-film" className="hover:text-gold-300 transition-colors">The Muse Film</a></li>
              <li><a href="#the-muse-reels" className="hover:text-gold-300 transition-colors">Muse Reels</a></li>
              <li><span className="hover:text-gold-300 cursor-pointer">Silk Mark Guild</span></li>
              <li><span className="hover:text-gold-300 cursor-pointer">24K Zari Standards</span></li>
              <li><span className="hover:text-gold-300 cursor-pointer">Korvai Shuttle Art</span></li>
            </ul>
          </div>

          {/* Flagship Showrooms (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-widest text-gold-400">
              Sanctum Salons
            </h4>
            <div className="space-y-2 text-xs text-ivory-200/80">
              <p><strong className="text-white">Kanchipuram:</strong> 48 Temple Weaver's Lane, Ekambareswarar</p>
              <p><strong className="text-white">Chennai:</strong> 14 Besant Avenue, The Heritage Pavilion, Adyar</p>
              <p><strong className="text-white">Bengaluru:</strong> 29 Lavelle Road, Shanthala Nagar</p>
              <p className="text-gold-400/90 pt-1 font-sans">Private Bridal Suites: concierge@noolamsilk.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory-200/50 gap-4">
          <p>© 1924–2026 NOOLAM · Kanchipuram Silk. Handwoven in Tamil Nadu, India.</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-gold-300 transition-colors"
          >
            <span>Back to sanctum top</span>
            <ArrowUp className="w-3.5 h-3.5 text-gold-400" />
          </button>
        </div>
      </div>
    </footer>
  );
}
