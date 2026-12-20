import React, { useState } from 'react';
import { Volume2, VolumeX, Sparkles, ArrowRight, Play, Pause } from 'lucide-react';

export default function TheMuseFilm({ onPurchaseCollection }) {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  // Lifestyle photo stream for the vertical side columns
  const lifestyleLeft = [
    { id: 'l1', img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80', caption: 'Kanchipuram Morning Light' },
    { id: 'l2', img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80', caption: 'The Muhurtham Drape' },
    { id: 'l3', img: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80', caption: 'Temple Sanctum Gold' },
    { id: 'l4', img: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=600&q=80', caption: 'Haldi Sacred Veil' },
    { id: 'l5', img: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80', caption: 'Heirloom Brocade Folds' },
  ];

  const lifestyleRight = [
    { id: 'r1', img: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80', caption: 'Emerald Petni Weave' },
    { id: 'r2', img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80', caption: 'Sunset Copper Glow' },
    { id: 'r3', img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80', caption: 'Ivory Gaja Elegance' },
    { id: 'r4', img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80', caption: 'Pure Mulberry Silk' },
    { id: 'r5', img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80', caption: 'Royal Conjeevaram' },
  ];

  return (
    <section id="the-muse-film" className="relative w-full bg-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-maroon-900/5 border border-maroon-900/15 text-maroon-900 text-xs uppercase tracking-[0.25em] font-cinzel font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            <span>The Muse Film · Chapter I</span>
          </div>

          <h2 className="font-cinzel text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-stone-900">
            <span className="bg-gradient-to-r from-maroon-900 via-maroon-700 to-gold-600 bg-clip-text text-transparent">
              Feel the drape
            </span>
          </h2>

          <p className="font-serif italic text-base sm:text-xl text-stone-600 mt-3">
            An ode to the rhythmic motion of silk, gold threads catching the morning sanctum light.
          </p>
        </div>

        {/* 3-Column Layout: Left Vertical Stream + Center 16:9 Brand Film + Right Vertical Stream */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[520px]">
          
          {/* LEFT: Lifestyle Photos Scrolling Vertically Up (Hidden on small screens) */}
          <div className="hidden lg:block lg:col-span-3 h-[520px] overflow-hidden relative">
            {/* Top & Bottom Fade Overlays */}
            <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-white via-white/80 to-transparent z-20 pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent z-20 pointer-events-none" />

            {/* Vertical Scroll Track (Up) */}
            <div className="animate-scroll-up flex flex-col gap-4">
              {[...lifestyleLeft, ...lifestyleLeft].map((item, idx) => (
                <div key={`left-${idx}`} className="relative rounded-2xl overflow-hidden aspect-[4/5] border border-stone-200/80 shadow-md">
                  <img src={item.img} alt={item.caption} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] uppercase font-sans tracking-widest text-gold-300 font-semibold">
                    {item.caption}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CENTER: 16:9 Brand Film with Thin Gold Frame & Corner Brackets (lg:col-span-6) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {/* Golden Frame with Ornate Corner Brackets */}
            <div className="relative w-full aspect-video rounded-3xl p-2.5 bg-stone-950 border border-gold-500/50 shadow-[0_20px_60px_rgba(42,6,11,0.25)] overflow-hidden group">
              {/* Four Ornate Temple Corner Brackets */}
              {/* Top-Left */}
              <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-gold-400 z-30 pointer-events-none" />
              {/* Top-Right */}
              <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-gold-400 z-30 pointer-events-none" />
              {/* Bottom-Left */}
              <div className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-gold-400 z-30 pointer-events-none" />
              {/* Bottom-Right */}
              <div className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-gold-400 z-30 pointer-events-none" />

              {/* Video Player Container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-stone-900">
                <img
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=85"
                  alt="NOOLAM Brand Film - Feel the Drape"
                  className={`w-full h-full object-cover brightness-[0.8] contrast-[1.1] transition-transform duration-1000 ${
                    isPlaying ? 'scale-105' : 'scale-100'
                  }`}
                />

                {/* Subtle Cinematic Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/70 via-transparent to-black/30 pointer-events-none" />

                {/* Center Play/Pause Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-maroon-950/70 backdrop-blur-md border border-gold-400/50 flex items-center justify-center text-gold-300 shadow-2xl group-hover:scale-110 transition-transform">
                    {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
                  </div>
                </div>

                {/* "Sound off" / "Sound on" Pill on Video */}
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="absolute bottom-4 right-4 z-30 px-3.5 py-1.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white text-xs font-sans font-semibold tracking-wider flex items-center gap-2 transition-all shadow-lg active:scale-95"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-stone-300" />
                      <span>Sound off</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
                      <span>Sound on</span>
                    </>
                  )}
                </button>

                {/* Live Cinema Status Pill at Top Left */}
                <div className="absolute top-4 left-4 z-30 px-3 py-1 rounded-full bg-maroon-950/80 backdrop-blur-md border border-gold-400/40 text-gold-300 text-[10px] font-cinzel font-semibold tracking-widest uppercase flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  <span>4K CINEMA ARCHIVE</span>
                </div>
              </div>
            </div>

            {/* Below the Film: "Purchase the Collection" Maroon Button */}
            <div className="mt-8 text-center">
              <button
                onClick={() => {
                  if (onPurchaseCollection) onPurchaseCollection();
                }}
                className="px-8 sm:px-10 py-4 rounded-full bg-maroon-900 hover:bg-maroon-800 text-gold-200 border border-gold-500/50 font-sans font-semibold tracking-wider text-xs sm:text-sm uppercase shadow-xl hover:shadow-[0_15px_35px_rgba(74,12,20,0.4)] transition-all duration-300 hover:scale-[1.03] active:scale-95 group inline-flex items-center gap-3"
              >
                <span>Purchase the Collection</span>
                <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* RIGHT: Lifestyle Photos Scrolling Vertically Down (Hidden on small screens) */}
          <div className="hidden lg:block lg:col-span-3 h-[520px] overflow-hidden relative">
            {/* Top & Bottom Fade Overlays */}
            <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-white via-white/80 to-transparent z-20 pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent z-20 pointer-events-none" />

            {/* Vertical Scroll Track (Down) */}
            <div className="animate-scroll-down flex flex-col gap-4">
              {[...lifestyleRight, ...lifestyleRight].map((item, idx) => (
                <div key={`right-${idx}`} className="relative rounded-2xl overflow-hidden aspect-[4/5] border border-stone-200/80 shadow-md">
                  <img src={item.img} alt={item.caption} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] uppercase font-sans tracking-widest text-gold-300 font-semibold">
                    {item.caption}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
