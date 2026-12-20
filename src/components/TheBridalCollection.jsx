import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Sparkles, Check, ArrowRight } from 'lucide-react';

export default function TheBridalCollection({ onAddToCart, onToggleWishlist }) {
  const [activeIndex, setActiveIndex] = useState(2);
  const [wishlist, setWishlist] = useState({});

  const bridalSarees = [
    {
      id: "bridal-1",
      name: "Mangalya Red Korvai Pattu",
      tag: "15% Off Muhurtham Bundle",
      fabricNote: "Heavyweight 4-ply mulberry silk field with authentic Petni joint.",
      palluNote: "24-inch pure gold zari Annapakshi and temple gopuram motifs.",
      originalPrice: 125000,
      price: 106250,
      img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
    },
    {
      id: "bridal-2",
      name: "Rani Swarnachari Brocade",
      tag: "Pure 24K Zari Edition",
      fabricNote: "Double-warp Kanchipuram silk interlaced with real silver-gilt thread.",
      palluNote: "Intricate mythological Vana Singaram hunting forest narrative pallu.",
      originalPrice: 140000,
      price: 132000,
      img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85"
    },
    {
      id: "bridal-3",
      name: "Kalyana Mayilkan Muhurtham Pattu",
      tag: "Inaugural -10%",
      fabricNote: "Four-ply hand-reeled mulberry silk in sacred Sindoor crimson.",
      palluNote: "Monumental 26-inch Kamalam lotus and twin peacock temple pallu.",
      originalPrice: 132000,
      price: 118800,
      img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85"
    },
    {
      id: "bridal-4",
      name: "Gajendra Ivory Temple Pattu",
      tag: "Complimentary Blouse Tailoring",
      fabricNote: "Pristine natural ivory kora silk with gold zari micro-kattam.",
      palluNote: "Carved Gajalakshmi and sacred elephant procession grand pallu.",
      originalPrice: 115000,
      price: 108000,
      img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85"
    },
    {
      id: "bridal-5",
      name: "Semparuthi Copper Jacquard",
      tag: "Master Weaver's Guild Edition",
      fabricNote: "Lustrous copper-dipped zari woven into twilight aubergine silk.",
      palluNote: "Heirloom paisley floral jaal with handcrafted zari tassels.",
      originalPrice: 128000,
      price: 121600,
      img: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85"
    }
  ];

  const currentSaree = bridalSarees[activeIndex];

  const handlePrev = () => {
    setActiveIndex(prev => (prev === 0 ? bridalSarees.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex(prev => (prev === bridalSarees.length - 1 ? 0 : prev + 1));
  };

  const handleToggleHeart = (saree) => {
    setWishlist(prev => {
      const next = !prev[saree.id];
      if (onToggleWishlist) onToggleWishlist(saree.name, next);
      return { ...prev, [saree.id]: next };
    });
  };

  return (
    <section id="bridal" className="relative w-full bg-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-maroon-900/5 border border-maroon-900/15 text-maroon-900 text-xs uppercase tracking-[0.25em] font-cinzel font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>The Sanctum Pavilion</span>
        </div>

        <h2 className="font-cinzel text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900">
          The Bridal Collection
        </h2>

        {/* Small Required Line */}
        <p className="font-serif italic text-base sm:text-xl text-stone-600 mt-2 mb-14">
          "For the muhurtham and every vow after"
        </p>

        {/* Curved Carousel of Tall Arch-Topped Cards */}
        <div className="relative w-full min-h-[520px] sm:min-h-[580px] flex items-center justify-center overflow-hidden pb-8 select-none">
          <div className="relative w-full max-w-4xl flex items-center justify-center">
            {bridalSarees.map((saree, idx) => {
              const offset = idx - activeIndex;
              const isCenter = offset === 0;

              // Curved arc transform math
              let rotateZ = offset * 8;
              let translateX = offset * 230;
              let translateY = Math.abs(offset) * 20;
              let scale = isCenter ? 1.05 : 0.88;
              let opacity = isCenter ? 1 : 0.45;
              let zIndex = isCenter ? 30 : 10;

              return (
                <div
                  key={saree.id}
                  onClick={() => !isCenter && setActiveIndex(idx)}
                  style={{
                    transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotateZ}deg) scale(${scale})`,
                    zIndex,
                    opacity
                  }}
                  className={`absolute w-[240px] sm:w-[280px] h-[430px] sm:h-[490px] rounded-t-[120px] rounded-b-2xl overflow-hidden cursor-pointer shadow-2xl transition-all duration-700 ease-out ${
                    isCenter
                      ? 'border-2 border-gold-400 shadow-[0_20px_50px_rgba(212,175,55,0.35)]'
                      : 'border border-stone-200 shadow-md'
                  }`}
                >
                  {/* Bridal Saree Photo */}
                  <img
                    src={saree.img}
                    alt={saree.name}
                    className="w-full h-full object-cover object-top"
                  />

                  {/* Gradient Mask */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                  {/* Discount / Special Tag on Card */}
                  {saree.tag && (
                    <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap">
                      <span className="px-3 py-1 rounded-full bg-maroon-900/90 text-gold-300 border border-gold-400/50 text-[10px] font-sans font-bold uppercase tracking-wider backdrop-blur-md shadow-md">
                        {saree.tag}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Details Below the Centre Card */}
        <div className="mt-6 max-w-xl mx-auto flex flex-col items-center">
          {/* Saree Name */}
          <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-stone-900 tracking-wide">
            {currentSaree.name}
          </h3>

          {/* Fabric and Pallu Note */}
          <p className="font-serif italic text-stone-600 text-sm sm:text-base mt-2 leading-relaxed">
            {currentSaree.fabricNote} {currentSaree.palluNote}
          </p>

          {/* Price in Gold */}
          <div className="mt-4 flex items-baseline gap-3">
            {currentSaree.originalPrice && (
              <span className="text-sm text-stone-400 line-through">
                ₹{currentSaree.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
            <span className="font-cinzel text-3xl sm:text-4xl font-bold text-gold-600">
              ₹{currentSaree.price.toLocaleString('en-IN')}
            </span>
            <span className="text-xs uppercase tracking-widest text-stone-400 font-sans font-semibold">
              Certified Pure Zari
            </span>
          </div>

          {/* Controls: Prev/Next Arrows, "Add to cart" Button, and Heart */}
          <div className="mt-8 flex items-center justify-center gap-4 w-full max-w-md">
            {/* Prev Arrow */}
            <button
              onClick={handlePrev}
              aria-label="Previous Bridal Saree"
              className="w-12 h-12 rounded-full border border-stone-200 bg-white hover:bg-stone-50 hover:border-gold-500 text-stone-700 flex items-center justify-center transition-all shadow-sm active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* "Add to Cart" Button */}
            <button
              onClick={() => {
                if (onAddToCart) {
                  onAddToCart(currentSaree.name, currentSaree.price);
                }
              }}
              className="flex-1 py-4 px-6 rounded-full bg-maroon-900 hover:bg-maroon-800 text-gold-200 font-sans font-bold text-xs sm:text-sm uppercase tracking-wider shadow-xl hover:shadow-[0_15px_30px_rgba(74,12,20,0.4)] transition-all duration-300 flex items-center justify-center gap-2.5 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 text-gold-400" />
              <span>Add to cart</span>
            </button>

            {/* Heart Button */}
            <button
              onClick={() => handleToggleHeart(currentSaree)}
              aria-label="Save to Wishlist"
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all shadow-sm active:scale-95 ${
                wishlist[currentSaree.id]
                  ? 'bg-maroon-900 text-gold-300 border-maroon-900'
                  : 'bg-white border-stone-200 text-stone-500 hover:text-maroon-900 hover:border-gold-400'
              }`}
            >
              <Heart className={`w-5 h-5 ${wishlist[currentSaree.id] ? 'fill-current' : ''}`} />
            </button>

            {/* Next Arrow */}
            <button
              onClick={handleNext}
              aria-label="Next Bridal Saree"
              className="w-12 h-12 rounded-full border border-stone-200 bg-white hover:bg-stone-50 hover:border-gold-500 text-stone-700 flex items-center justify-center transition-all shadow-sm active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
