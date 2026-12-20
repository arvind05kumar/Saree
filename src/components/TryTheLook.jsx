import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Heart, Plus, Check, ShoppingBag, Sparkles, ArrowRight, MoveHorizontal } from 'lucide-react';

export default function TryTheLook({ onAddToBag, onToggleWishlist }) {
  // 8 Styled Full-Length Saree Looks
  const looks = [
    {
      id: 1,
      title: "Temple Crimson",
      sub: "Sacred Muhurtham Drape",
      modelImg: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
      pieces: [
        { id: "tc-saree", type: "saree", name: "Mayilkan Crimson Korvai Silk Saree", price: 78500, img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=300&q=80" },
        { id: "tc-blouse", type: "blouse", name: "Aari Zardozi Velvet Sleeve Blouse", price: 14200, img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=300&q=80" },
        { id: "tc-choker", type: "choker", name: "22K Nagas Temple Kemp Choker", price: 46000, img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=300&q=80" },
        { id: "tc-jhumkas", type: "jhumkas", name: "Heritage Bell Jhumkas with Seed Pearls", price: 18500, img: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=300&q=80" },
        { id: "tc-ottiyanam", type: "ottiyanam", name: "Carved Gajalakshmi Gold Ottiyanam", price: 58000, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80" },
        { id: "tc-bangles", type: "bangles", name: "Temple Ruby Kangan Bangle Pair", price: 24500, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=80" }
      ]
    },
    {
      id: 2,
      title: "Peacock Royal",
      sub: "Mayil Blue & Mustard Contrast",
      modelImg: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
      pieces: [
        { id: "pr-saree", type: "saree", name: "Royal Peacock Blue Kanchipuram Pattu", price: 82000, img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=300&q=80" },
        { id: "pr-blouse", type: "blouse", name: "Raw Silk Mustard Embroidered Blouse", price: 12800, img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=300&q=80" },
        { id: "pr-choker", type: "choker", name: "Guttapusalu Pearl Tiered Choker", price: 39500, img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=300&q=80" },
        { id: "pr-jhumkas", type: "jhumkas", name: "Double Dome Peacock Chandbali Jhumkas", price: 16800, img: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=300&q=80" },
        { id: "pr-ottiyanam", type: "ottiyanam", name: "Antique Peacock Motif Gold Ottiyanam", price: 52000, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80" },
        { id: "pr-bangles", type: "bangles", name: "Carved Filigree Gold Valayal Set", price: 21000, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=80" }
      ]
    },
    {
      id: 3,
      title: "Sacred Haldi",
      sub: "Sunlit Turmeric & Kumkum",
      modelImg: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85",
      pieces: [
        { id: "sh-saree", type: "saree", name: "Gopuram Saffron Haldi Silk Saree", price: 68500, img: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=300&q=80" },
        { id: "sh-blouse", type: "blouse", name: "Handwoven Brocade Contrast Blouse", price: 11500, img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=300&q=80" },
        { id: "sh-choker", type: "choker", name: "Heritage Kasu Mala Temple Choker", price: 42000, img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=300&q=80" },
        { id: "sh-jhumkas", type: "jhumkas", name: "Temple Bell Jhumkas with Coral Beads", price: 15400, img: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=300&q=80" },
        { id: "sh-ottiyanam", type: "ottiyanam", name: "Traditional Coin Kasu Gold Ottiyanam", price: 48500, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80" },
        { id: "sh-bangles", type: "bangles", name: "Nakshi Matte Gold Bangle Stack", price: 19800, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=80" }
      ]
    },
    {
      id: 4,
      title: "Rani Pink Grandeur",
      sub: "Silver Zari Floral Brocade",
      modelImg: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85",
      pieces: [
        { id: "rp-saree", type: "saree", name: "Arakku Rani Pink Silver Brocade Saree", price: 89000, img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=300&q=80" },
        { id: "rp-blouse", type: "blouse", name: "Silver Mukaish Embroidered Blouse", price: 15000, img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=300&q=80" },
        { id: "rp-choker", type: "choker", name: "Uncut Polki & Emerald Temple Choker", price: 54000, img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=300&q=80" },
        { id: "rp-jhumkas", type: "jhumkas", name: "Floral Tiered Polki Jhumkas", price: 21500, img: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=300&q=80" },
        { id: "rp-ottiyanam", type: "ottiyanam", name: "Floral Filigree Silver-Gilt Ottiyanam", price: 56000, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80" },
        { id: "rp-bangles", type: "bangles", name: "Jadau Openable Kada Bangles", price: 26000, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=80" }
      ]
    },
    {
      id: 5,
      title: "Forest Emerald",
      sub: "Maragadha Green & Ruby Red",
      modelImg: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=85",
      pieces: [
        { id: "fe-saree", type: "saree", name: "Forest Emerald Petni Korvai Silk", price: 79000, img: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=300&q=80" },
        { id: "fe-blouse", type: "blouse", name: "Ruby Red Zari Buttalu Blouse", price: 13500, img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=300&q=80" },
        { id: "fe-choker", type: "choker", name: "Pachala Emerald Cabochon Choker", price: 47500, img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=300&q=80" },
        { id: "fe-jhumkas", type: "jhumkas", name: "Temple Emerald Cluster Jhumkas", price: 17900, img: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=300&q=80" },
        { id: "fe-ottiyanam", type: "ottiyanam", name: "Antique Nagas Emerald Ottiyanam", price: 53500, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80" },
        { id: "fe-bangles", type: "bangles", name: "Temple Ruby-Emerald Dual Bangles", price: 23000, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=80" }
      ]
    },
    {
      id: 6,
      title: "Sunset Copper",
      sub: "Semparuthi Rust & Antique Zari",
      modelImg: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1000&q=85",
      pieces: [
        { id: "sc-saree", type: "saree", name: "Sunset Copper Tissue Jacquard Saree", price: 84000, img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=300&q=80" },
        { id: "sc-blouse", type: "blouse", name: "Copper Zari Brocade Sweetheart Blouse", price: 12500, img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=300&q=80" },
        { id: "sc-choker", type: "choker", name: "Antique Copper-Gold Nakshi Choker", price: 44000, img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=300&q=80" },
        { id: "sc-jhumkas", type: "jhumkas", name: "Granulated Antique Gold Jhumkas", price: 16500, img: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=300&q=80" },
        { id: "sc-ottiyanam", type: "ottiyanam", name: "Floral Vine Antique Ottiyanam", price: 51000, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80" },
        { id: "sc-bangles", type: "bangles", name: "Textured Antique Gold Bangles (4 pcs)", price: 22500, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=80" }
      ]
    },
    {
      id: 7,
      title: "Ivory Elephant",
      sub: "Vellai Aanai Heritage Silk",
      modelImg: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85",
      pieces: [
        { id: "ie-saree", type: "saree", name: "Ivory Elephant Gaja-Vanam Silk Saree", price: 92000, img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=300&q=80" },
        { id: "ie-blouse", type: "blouse", name: "Pearl Embroidered Ivory Silk Blouse", price: 16500, img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=300&q=80" },
        { id: "ie-choker", type: "choker", name: "South Sea Pearl & Ruby Temple Choker", price: 51000, img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=300&q=80" },
        { id: "ie-jhumkas", type: "jhumkas", name: "Ivory Enamel Pearl Drop Jhumkas", price: 19500, img: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=300&q=80" },
        { id: "ie-ottiyanam", type: "ottiyanam", name: "Gaja (Elephant) Carved Gold Ottiyanam", price: 59500, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80" },
        { id: "ie-bangles", type: "bangles", name: "Elephant Head Royal Kada Bangles", price: 27500, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=80" }
      ]
    },
    {
      id: 8,
      title: "Twilight Aubergine",
      sub: "Kurinji Purple & Zari Checks",
      modelImg: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=85",
      pieces: [
        { id: "ta-saree", type: "saree", name: "Twilight Aubergine Muthu Kattam Silk", price: 86500, img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=300&q=80" },
        { id: "ta-blouse", type: "blouse", name: "Zardozi Violet Elbow-Sleeve Blouse", price: 13800, img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=300&q=80" },
        { id: "ta-choker", type: "choker", name: "Navaratna Temple Heritage Choker", price: 49000, img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=300&q=80" },
        { id: "ta-jhumkas", type: "jhumkas", name: "Multi-stone Lotus Temple Jhumkas", price: 18200, img: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=300&q=80" },
        { id: "ta-ottiyanam", type: "ottiyanam", name: "Royal Kamalam Bloom Gold Ottiyanam", price: 54000, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80" },
        { id: "ta-bangles", type: "bangles", name: "Navaratna Gold Bangle Duo", price: 25000, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=80" }
      ]
    }
  ];

  // Start with Look 7 (Ivory Elephant) to match prompt example "7 of 8 · Ivory Elephant"
  const [activeIndex, setActiveIndex] = useState(6);
  const [wishlistItems, setWishlistItems] = useState({});
  const [selectedPieces, setSelectedPieces] = useState({});
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);

  const currentLook = looks[activeIndex];

  // Calculate pricing for current look
  const originalTotal = currentLook.pieces.reduce((sum, p) => sum + p.price, 0);
  const discountAmount = Math.round(originalTotal * 0.10);
  const bundlePrice = originalTotal - discountAmount;

  // Toggle wishlist for specific piece
  const handleToggleWishlist = (pieceId, pieceName) => {
    setWishlistItems(prev => {
      const nextState = !prev[pieceId];
      if (onToggleWishlist) {
        onToggleWishlist(pieceName, nextState);
      }
      return { ...prev, [pieceId]: nextState };
    });
  };

  // Toggle piece selection for the bundle
  const handleTogglePiece = (pieceId, pieceName, price) => {
    setSelectedPieces(prev => {
      const nextState = !prev[pieceId];
      if (onAddToBag && nextState) {
        onAddToBag(pieceName, price);
      }
      return { ...prev, [pieceId]: nextState };
    });
  };

  const handlePrev = () => {
    setActiveIndex(prev => (prev === 0 ? looks.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex(prev => (prev === looks.length - 1 ? 0 : prev + 1));
  };

  // Drag handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleMouseUp = (e) => {
    if (!isDragging) return;
    setIsDragging(false);
    const diff = e.clientX - startX;
    if (diff > 50) {
      handlePrev();
    } else if (diff < -50) {
      handleNext();
    }
  };

  const handleTouchStart = (e) => {
    setStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    const diff = e.changedTouches[0].clientX - startX;
    if (diff > 40) {
      handlePrev();
    } else if (diff < -40) {
      handleNext();
    }
  };

  return (
    <section id="try-the-look" className="relative w-full bg-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-maroon-900/5 border border-maroon-900/15 text-maroon-900 text-xs uppercase tracking-[0.25em] font-cinzel font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold-600" />
              <span>Full Ensemble Styling</span>
            </div>
            <h2 className="font-cinzel text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900">
              Try the Look.
            </h2>
          </div>

          {/* Counter and Drag Hint */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
            {/* Scroll or drag hint */}
            <div className="inline-flex items-center gap-2 text-stone-400 text-xs font-sans uppercase tracking-widest">
              <MoveHorizontal className="w-4 h-4 animate-pulse text-gold-600" />
              <span>Scroll or drag</span>
            </div>

            {/* Counter: e.g. "7 of 8 · Ivory Elephant" */}
            <div className="flex items-center gap-3">
              <span className="font-cinzel text-base sm:text-lg font-bold text-maroon-950 tracking-wider">
                {activeIndex + 1} of {looks.length} · <span className="text-gold-700">{currentLook.title}</span>
              </span>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-1.5 ml-2">
                <button
                  onClick={handlePrev}
                  aria-label="Previous Look"
                  className="w-9 h-9 rounded-full border border-stone-200 bg-white hover:bg-stone-50 hover:border-gold-500 text-stone-700 flex items-center justify-center transition-all shadow-sm active:scale-95"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next Look"
                  className="w-9 h-9 rounded-full border border-stone-200 bg-white hover:bg-stone-50 hover:border-gold-500 text-stone-700 flex items-center justify-center transition-all shadow-sm active:scale-95"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Stage Grid: Left Carousel (White Stage) + Right "In this look" Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT: White Stage Drag/Scroll Carousel (lg:col-span-7) */}
          <div 
            className="lg:col-span-7 relative w-full flex flex-col items-center select-none"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* White Stage Pedestal Spotlight Effect */}
            <div className="relative w-full h-[580px] sm:h-[640px] flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-stone-50 via-white to-stone-100/60 border border-stone-200/80 shadow-[inset_0_2px_15px_rgba(0,0,0,0.03)] cursor-grab active:cursor-grabbing">
              {/* Elliptical Stage Shadow on Ground */}
              <div className="absolute bottom-6 w-3/4 h-16 rounded-[100%] bg-stone-900/10 blur-xl pointer-events-none" />
              <div className="absolute bottom-8 w-1/2 h-10 rounded-[100%] bg-stone-900/15 blur-md pointer-events-none" />

              {/* Models Track: Centre is Sharp, Sides are Blurred & Faded */}
              <div className="relative w-full h-full flex items-center justify-center">
                {looks.map((look, idx) => {
                  const offset = idx - activeIndex;
                  const isCenter = offset === 0;
                  const isAdjacentLeft = offset === -1 || (activeIndex === 0 && idx === looks.length - 1);
                  const isAdjacentRight = offset === 1 || (activeIndex === looks.length - 1 && idx === 0);

                  // Calculate position styling
                  let transformClass = "translate-x-0 scale-100 opacity-0 pointer-events-none";
                  let filterClass = "blur-md";
                  let zIndex = 0;

                  if (isCenter) {
                    transformClass = "translate-x-0 scale-100 sm:scale-105 opacity-100 pointer-events-auto";
                    filterClass = "blur-none";
                    zIndex = 30;
                  } else if (isAdjacentLeft) {
                    transformClass = "-translate-x-44 sm:-translate-x-56 scale-90 opacity-45 pointer-events-auto cursor-pointer";
                    filterClass = "blur-[2.5px]";
                    zIndex = 10;
                  } else if (isAdjacentRight) {
                    transformClass = "translate-x-44 sm:translate-x-56 scale-90 opacity-45 pointer-events-auto cursor-pointer";
                    filterClass = "blur-[2.5px]";
                    zIndex = 10;
                  }

                  return (
                    <div
                      key={look.id}
                      onClick={() => !isCenter && setActiveIndex(idx)}
                      className={`absolute top-4 bottom-8 w-[280px] sm:w-[320px] transition-all duration-700 ease-out flex flex-col items-center justify-end ${transformClass} ${filterClass}`}
                      style={{ zIndex }}
                    >
                      {/* Full-Length Model Card */}
                      <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-2 border-stone-200/80 bg-white">
                        <img
                          src={look.modelImg}
                          alt={look.title}
                          className="w-full h-full object-cover object-top"
                          draggable={false}
                        />

                        {/* Subtle bottom gradient on model */}
                        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent opacity-60" />

                        {/* Center Model Label Badge */}
                        {isCenter && (
                          <div className="absolute bottom-4 left-4 right-4 text-left p-3 rounded-xl bg-black/40 backdrop-blur-md border border-white/20 text-white animate-fadeIn">
                            <span className="text-[10px] font-sans uppercase tracking-widest text-gold-300 font-bold block">
                              NOOLAM Curated Ensemble
                            </span>
                            <p className="font-cinzel text-base font-bold text-white leading-tight">
                              {look.title}
                            </p>
                            <p className="text-[11px] text-ivory-100/80 font-serif italic">
                              {look.sub}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Floating Quick Navigation Pills */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-stone-200 shadow-sm z-40">
                {looks.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Go to look ${i + 1}`}
                    className={`transition-all duration-300 rounded-full ${
                      activeIndex === i
                        ? 'w-6 h-1.5 bg-maroon-900'
                        : 'w-1.5 h-1.5 bg-stone-300 hover:bg-stone-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: "In this look" Panel (lg:col-span-5) */}
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-3xl p-6 sm:p-7 shadow-lg flex flex-col justify-between">
            {/* Panel Title */}
            <div className="pb-4 border-b border-stone-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-gold-700 font-bold block">
                  Complete Draping Set
                </span>
                <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-stone-900">
                  In this look
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-xs font-semibold">
                6 Items
              </span>
            </div>

            {/* List of 6 pieces: saree, blouse, choker, jhumkas, ottiyanam, bangles */}
            <div className="space-y-3.5 my-5 max-h-[360px] overflow-y-auto pr-1">
              {currentLook.pieces.map((piece) => {
                const isWishlisted = !!wishlistItems[piece.id];
                const isSelected = !!selectedPieces[piece.id];

                return (
                  <div
                    key={piece.id}
                    className="flex items-center justify-between p-2.5 rounded-2xl border border-stone-100 hover:border-gold-300 hover:bg-stone-50/60 transition-all duration-200 group"
                  >
                    {/* Item Thumbnail & Details */}
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 shrink-0">
                        <img
                          src={piece.img}
                          alt={piece.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="truncate">
                        <span className="text-[9px] uppercase tracking-wider font-semibold text-gold-700 block">
                          {piece.type}
                        </span>
                        <h4 className="text-xs sm:text-sm font-semibold text-stone-900 truncate">
                          {piece.name}
                        </h4>
                        <span className="font-cinzel text-xs font-bold text-maroon-950">
                          ₹{piece.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons: Heart + Plus Button */}
                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      {/* Heart Button */}
                      <button
                        onClick={() => handleToggleWishlist(piece.id, piece.name)}
                        aria-label={`Wishlist ${piece.name}`}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          isWishlisted
                            ? 'bg-maroon-900 text-gold-300 border border-maroon-900'
                            : 'bg-stone-50 hover:bg-stone-100 text-stone-400 hover:text-maroon-900 border border-stone-200'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
                      </button>

                      {/* Plus Button */}
                      <button
                        onClick={() => handleTogglePiece(piece.id, piece.name, piece.price)}
                        aria-label={`Add ${piece.name} to bag`}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          isSelected
                            ? 'bg-gold-500 text-maroon-950 font-bold border border-gold-500'
                            : 'bg-stone-50 hover:bg-stone-100 text-stone-700 hover:text-maroon-900 border border-stone-200'
                        }`}
                      >
                        {isSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Bundle Price & 10% Off CTA */}
            <div className="pt-4 border-t border-stone-100">
              {/* Bundle Pricing Breakdown */}
              <div className="flex items-end justify-between mb-4">
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-sans font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full mb-1">
                    <span>10% Ensemble Savings</span>
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs text-stone-400 line-through">
                      ₹{originalTotal.toLocaleString('en-IN')}
                    </span>
                    <span className="font-cinzel text-2xl font-bold text-maroon-950">
                      ₹{bundlePrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-stone-500 block">Complete Set</span>
                  <span className="text-[11px] font-semibold text-gold-700">You Save ₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* "Add full look to bag" Button */}
              <button
                onClick={() => {
                  if (onAddToBag) {
                    onAddToBag(`Complete ${currentLook.title} Look (6 Items)`, bundlePrice);
                  }
                }}
                className="w-full py-3.5 rounded-full bg-maroon-900 hover:bg-maroon-800 text-gold-200 font-sans font-semibold tracking-wide text-xs sm:text-sm shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group active:scale-[0.99]"
              >
                <ShoppingBag className="w-4 h-4 text-gold-400 group-hover:scale-110 transition-transform" />
                <span>Add full look to bag</span>
                <span className="text-gold-400/60 font-light">•</span>
                <span className="font-cinzel font-bold">₹{bundlePrice.toLocaleString('en-IN')}</span>
              </button>

              <p className="text-[11px] text-stone-400 text-center mt-2.5">
                Includes complimentary blouse stitching & certified Silk Mark seal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
