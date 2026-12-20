import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Flame, Compass } from 'lucide-react';
import Navbar from './Navbar';
import Ticker from './Ticker';

export default function Hero({ onOpenStore, onTryLook, onBrowseRack, onOpenWishlist, onOpenBag }) {
  // Rich Indian heritage showroom imagery with mannequins, stacked silks, and palatial architectural luxury
  const heroBackgroundUrl = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=2600&q=90";
  const showroomInteriorOverlay = "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=2000&q=80";

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-maroon-950 text-white">
      {/* 1. Full-Bleed Background of Grand Saree Showroom */}
      <div className="absolute inset-0 z-0">
        {/* Primary Heritage Showroom Silk Image */}
        <img
          src={heroBackgroundUrl}
          alt="NOOLAM Kanchipuram Silk Saree Heritage Showroom"
          className="w-full h-full object-cover object-center scale-105 animate-[pulse_14s_ease-in-out_infinite] brightness-[0.7] contrast-[1.15]"
        />

        {/* Cinematic Multi-layer Overlay for Divine Ambiance */}
        {/* Deep maroon and black royal gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-950/85 via-maroon-950/45 to-maroon-950/95" />

        {/* Warm Temple Gold Radial Glow from Center */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold-500/20 via-transparent to-maroon-950/80 pointer-events-none" />

        {/* Subtle Architectural Grid / Loom Warp texture effect */}
        <div 
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#D4AF37 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />

        {/* Visual Showroom Cue Elements: Subtle showroom vignettes at bottom left & right */}
        <div className="absolute bottom-16 left-6 hidden xl:flex items-center gap-4 p-3 rounded-2xl bg-black/40 backdrop-blur-md border border-gold-500/25 max-w-xs text-left animate-fadeIn">
          <div className="w-12 h-14 rounded-lg overflow-hidden border border-gold-400/30 shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=300&q=80" 
              alt="Bridal Mannequin Drape" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-[10px] font-cinzel text-gold-400 uppercase tracking-widest block">Showroom Mannequin #01</span>
            <p className="text-xs text-ivory-100 font-medium">Mayilkan Korvai Silk</p>
            <p className="text-[10px] text-ivory-200/60">Temple Sanctum Collection</p>
          </div>
        </div>

        <div className="absolute bottom-16 right-6 hidden xl:flex items-center gap-4 p-3 rounded-2xl bg-black/40 backdrop-blur-md border border-gold-500/25 max-w-xs text-left animate-fadeIn">
          <div className="w-12 h-14 rounded-lg overflow-hidden border border-gold-400/30 shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=300&q=80" 
              alt="Silk-stacked Shelves" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-[10px] font-cinzel text-gold-400 uppercase tracking-widest block">Silk Rack Aisle IV</span>
            <p className="text-xs text-ivory-100 font-medium">Pure Zari Brocades</p>
            <p className="text-[10px] text-ivory-200/60">Four-ply Mulberry Silk</p>
          </div>
        </div>
      </div>

      {/* 2. Glass Pill Navbar */}
      <Navbar
        onOpenStore={onOpenStore}
        onOpenWishlist={onOpenWishlist}
        onOpenBag={onOpenBag}
        wishlistCount={2}
        bagCount={1}
      />

      {/* 3. Hero Main Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 pt-32 sm:pt-36 pb-14 text-center max-w-5xl mx-auto">
        {/* Top Divine Badge / Crest */}
        <div className="inline-flex items-center gap-2 sm:gap-3 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-gold-500/40 text-gold-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] mb-6 sm:mb-8 animate-fadeIn">
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
          <span className="font-cinzel text-[11px] sm:text-xs tracking-[0.25em] uppercase font-semibold">
            ESTD. 1924 · KANCHIPURAM
          </span>
          <span className="text-gold-500/60">✦</span>
          <span className="text-[10px] sm:text-[11px] font-sans text-ivory-100/90 tracking-wider uppercase">
            SACRED TEMPLE WEAVES
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-cinzel text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-white leading-[1.02] drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] max-w-4xl">
          Woven for the Divine.
        </h1>

        {/* Short Line About Temple Looms */}
        <p className="mt-6 sm:mt-8 font-serif italic text-lg sm:text-xl md:text-2xl text-ivory-100/90 max-w-2xl font-normal leading-relaxed text-shadow drop-shadow-md">
          Handcrafted on historic temple looms of Kanchipuram, where four plies of pure mulberry silk meet the immortal grace of sanctified gold and silver zari.
        </p>

        {/* Two Primary Action Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-md sm:max-w-none">
          {/* 1. "Try the Look" (Maroon) */}
          <button
            onClick={onTryLook}
            className="w-full sm:w-auto px-8 sm:px-9 py-4 rounded-full bg-maroon-900 hover:bg-maroon-800 text-gold-200 border border-gold-500/60 font-sans font-semibold tracking-wide text-sm sm:text-base shadow-[0_12px_35px_rgba(74,12,20,0.7)] hover:shadow-[0_15px_40px_rgba(212,175,55,0.35)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] group flex items-center justify-center gap-3"
          >
            <Sparkles className="w-4 h-4 text-gold-400 group-hover:rotate-12 transition-transform duration-300" />
            <span>Try the Look</span>
            <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>

          {/* 2. "Browse the Rack" (White) */}
          <button
            onClick={onBrowseRack}
            className="w-full sm:w-auto px-8 sm:px-9 py-4 rounded-full bg-white hover:bg-ivory-100 text-maroon-950 font-sans font-semibold tracking-wide text-sm sm:text-base border border-white/80 shadow-[0_12px_35px_rgba(255,255,255,0.2)] hover:shadow-[0_15px_40px_rgba(255,255,255,0.35)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] group flex items-center justify-center gap-3"
          >
            <span>Browse the Rack</span>
            <ArrowRight className="w-4 h-4 text-maroon-950 group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
        </div>

        {/* Heritage Trust Marks */}
        <div className="mt-12 sm:mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-ivory-200/80">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-gold-400" />
            <span className="tracking-wide">Silk Mark Certified 100% Pure Silk</span>
          </div>
          <span className="hidden sm:inline text-gold-500/40">•</span>
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-gold-400" />
            <span className="tracking-wide">Authentic Korvai Interlock Weave</span>
          </div>
          <span className="hidden sm:inline text-gold-500/40">•</span>
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-gold-400" />
            <span className="tracking-wide">Direct from Kanchi Master Weavers</span>
          </div>
        </div>
      </div>

      {/* 4. Maroon Ticker Strip Scrolling Gold Section Names */}
      <Ticker />
    </section>
  );
}
