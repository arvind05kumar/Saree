import React, { useState, useRef } from 'react';
import { Heart, Plus, Sparkles, ShoppingBag } from 'lucide-react';

export default function PickASilk({ onAddToBag, onToggleWishlist }) {
  const [wishlist, setWishlist] = useState({});
  const [tiltState, setTiltState] = useState({});
  const [pressedCard, setPressedCard] = useState(null);

  const silks = [
    {
      id: "palace-check",
      title: "Palace Check",
      colorName: "Imperial Crimson",
      bgColor: "bg-[#520C17]",
      price: 78000,
      baseRotation: -12,
      translateY: 24,
      modelImg: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=85",
      weave: "Muthu Kattam Grid"
    },
    {
      id: "bengal-garden",
      title: "Bengal Garden",
      colorName: "Sanctum Emerald",
      bgColor: "bg-[#0E3522]",
      price: 84500,
      baseRotation: -6,
      translateY: 8,
      modelImg: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=85",
      weave: "Vana Singaram Jaal"
    },
    {
      id: "kanchi-rani",
      title: "Kanchi Rani",
      colorName: "Regal Magenta",
      bgColor: "bg-[#7A0F3D]",
      price: 92000,
      baseRotation: 0,
      translateY: 0,
      modelImg: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=85",
      weave: "Korvai Temple Border"
    },
    {
      id: "temple-gold",
      title: "Temple Gold",
      colorName: "Auspicious Mustard",
      bgColor: "bg-[#875F0E]",
      price: 88000,
      baseRotation: 6,
      translateY: 8,
      modelImg: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=85",
      weave: "Swarnachari Brocade"
    },
    {
      id: "royal-indigo",
      title: "Royal Indigo",
      colorName: "Midnight Peacock",
      bgColor: "bg-[#0D243F]",
      price: 76000,
      baseRotation: 12,
      translateY: 24,
      modelImg: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=85",
      weave: "Silver-Gilt Zari Chevron"
    }
  ];

  // Mouse tilt tracking toward cursor
  const handleMouseMove = (e, id, baseRotation) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 14;

    setTiltState(prev => ({
      ...prev,
      [id]: { rotateX, rotateY: rotateY + baseRotation, scale: 1.05 }
    }));
  };

  const handleMouseLeave = (id, baseRotation) => {
    setTiltState(prev => ({
      ...prev,
      [id]: { rotateX: 0, rotateY: baseRotation, scale: 1 }
    }));
  };

  const handleHeartClick = (e, silk) => {
    e.stopPropagation();
    setWishlist(prev => {
      const next = !prev[silk.id];
      if (onToggleWishlist) onToggleWishlist(silk.title, next);
      return { ...prev, [silk.id]: next };
    });
  };

  const handlePlusClick = (e, silk) => {
    e.stopPropagation();
    if (onAddToBag) {
      onAddToBag(`${silk.title} Silk Saree (${silk.colorName})`, silk.price);
    }
  };

  return (
    <section id="pick-a-silk" className="relative w-full bg-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-maroon-900/5 border border-maroon-900/15 text-maroon-900 text-xs uppercase tracking-[0.25em] font-cinzel font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Interactive Fabric Pavilion</span>
        </div>

        <h2 className="font-cinzel text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900 mb-2">
          Pick a Silk
        </h2>

        {/* Hint Line */}
        <p className="font-serif italic text-base sm:text-lg text-stone-500 max-w-xl mx-auto mb-16 sm:mb-20">
          "Tilt a card, press it, poke the silk."
        </p>

        {/* Fanned Arc of Tall Saree Cards */}
        <div className="relative w-full min-h-[580px] sm:min-h-[660px] flex items-center justify-center perspective-1500 overflow-x-auto pb-10 pt-4">
          <div className="flex items-center justify-center -space-x-12 sm:-space-x-14 md:-space-x-16 px-4">
            {silks.map((silk, idx) => {
              const tilt = tiltState[silk.id] || { rotateX: 0, rotateY: silk.baseRotation, scale: 1 };
              const isWishlisted = !!wishlist[silk.id];
              const isPressed = pressedCard === silk.id;

              return (
                <div
                  key={silk.id}
                  onMouseMove={(e) => handleMouseMove(e, silk.id, silk.baseRotation)}
                  onMouseLeave={() => handleMouseLeave(silk.id, silk.baseRotation)}
                  onMouseDown={() => setPressedCard(silk.id)}
                  onMouseUp={() => setPressedCard(null)}
                  style={{
                    transform: `translateY(${silk.translateY}px) rotateY(${tilt.rotateY}deg) rotateX(${tilt.rotateX}deg) scale(${isPressed ? 0.94 : tilt.scale})`,
                    transformStyle: 'preserve-3d',
                    zIndex: idx === 2 ? 30 : idx === 1 || idx === 3 ? 20 : 10
                  }}
                  className={`relative w-[230px] sm:w-[260px] md:w-[280px] h-[480px] sm:h-[530px] rounded-3xl p-5 ${silk.bgColor} text-white shadow-[0_20px_50px_rgba(0,0,0,0.35)] cursor-pointer select-none transition-transform duration-200 ease-out flex flex-col justify-between overflow-hidden border border-white/20 hover:border-gold-400/70`}
                >
                  {/* Top Row: Color Note & Heart at Top Right */}
                  <div className="relative z-30 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-sans font-semibold text-white/80 bg-black/30 px-2.5 py-1 rounded-full backdrop-blur-sm">
                      {silk.colorName}
                    </span>

                    {/* Heart at Top Right */}
                    <button
                      onClick={(e) => handleHeartClick(e, silk)}
                      aria-label="Save to Wishlist"
                      className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                        isWishlisted
                          ? 'bg-white text-maroon-900 shadow-lg'
                          : 'bg-black/30 text-white/90 hover:bg-white hover:text-maroon-950'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* HUGE Condensed Title BEHIND Model */}
                  <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden px-2">
                    <span className="font-cinzel text-5xl sm:text-6xl font-black uppercase text-white/20 tracking-tighter leading-none text-center transform -rotate-90 sm:rotate-0 whitespace-nowrap">
                      {silk.title}
                    </span>
                  </div>

                  {/* Model Standing IN FRONT of Title with Soft Shadow */}
                  <div className="absolute inset-x-4 top-14 bottom-16 z-10 flex items-center justify-center pointer-events-none">
                    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.55)] border border-white/15">
                      <img
                        src={silk.modelImg}
                        alt={silk.title}
                        className="w-full h-full object-cover object-top filter contrast-[1.08] transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80" />
                      <div className="absolute bottom-3 left-3 right-3 text-left">
                        <span className="text-[9px] uppercase tracking-wider text-gold-300 font-bold block">
                          {silk.weave}
                        </span>
                        <p className="font-cinzel text-sm font-bold text-white drop-shadow">
                          {silk.title}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Row: Price at bottom left & Round Black Plus Button */}
                  <div className="relative z-30 flex items-center justify-between pt-2">
                    {/* Price at Bottom Left */}
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-white/60 block">Pure Silk</span>
                      <span className="font-cinzel text-lg sm:text-xl font-bold text-white tracking-wide">
                        ₹{silk.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {/* Round Black Plus Button (Drops into bag) */}
                    <button
                      onClick={(e) => handlePlusClick(e, silk)}
                      aria-label={`Add ${silk.title} to bag`}
                      title="Drop into Bag"
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black text-white hover:bg-gold-500 hover:text-maroon-950 flex items-center justify-center shadow-xl transition-all duration-300 active:scale-90 group/btn"
                    >
                      <Plus className="w-5 h-5 group-hover/btn:rotate-90 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
