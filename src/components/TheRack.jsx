import React, { useState } from 'react';
import { Sparkles, Heart, ChevronLeft, ChevronRight, X, Eye, Check, MapPin } from 'lucide-react';

export default function TheRack({ onAddToBag, onToggleWishlist }) {
  const [activeFilter, setActiveFilter] = useState('All pieces');
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [selectedProductIndex, setSelectedProductIndex] = useState(null);
  const [viewAngle, setViewAngle] = useState('front'); // 'front' | 'back'
  const [selectedSize, setSelectedSize] = useState('38');
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  const [wishlist, setWishlist] = useState({});

  const products = [
    {
      id: "rack-1",
      name: "Kanchipuram Temple Korvai",
      spacedName: "K A N C H I P U R A M   T E M P L E   K O R V A I",
      category: "Silk Sarees",
      price: 84000,
      frontImg: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=85",
      backImg: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=85",
      description: "Four-ply pure mulberry silk with traditional temple spires and hand-interlocked Korvai borders."
    },
    {
      id: "rack-2",
      name: "Rani Pink Zari Brocade",
      spacedName: "R A N I   P I N K   Z A R I   B R O C A D E",
      category: "Zari & Brocade",
      price: 96000,
      frontImg: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=85",
      backImg: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=85",
      description: "Dense silver and gold floral jaal woven with double-warp durability and heavy ornate pallu."
    },
    {
      id: "rack-3",
      name: "Muthu Kattam Royal Check",
      spacedName: "M U T H U   K A T T A M   R O Y A L   C H E C K",
      category: "Checked Sarees",
      price: 72000,
      frontImg: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=85",
      backImg: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=85",
      description: "Historic micro-checks representing pearl formations, flanked by contrast rudraksham zari."
    },
    {
      id: "rack-4",
      name: "Haldi Saffron Half Saree",
      spacedName: "H A L D I   S A F F R O N   H A L F   S A R E E",
      category: "Half Sarees",
      price: 64000,
      frontImg: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=85",
      backImg: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=85",
      description: "Three-piece Langa Voni ensemble crafted with pure Kanchi pattu lehenga and pleated silk dhavani."
    },
    {
      id: "rack-5",
      name: "Aari Velvet Contrast Blouse",
      spacedName: "A A R I   V E L V E T   C O N T R A S T   B L O U S E",
      category: "Blouses",
      price: 14500,
      frontImg: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=85",
      backImg: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=85",
      description: "Hand-stitched temple zardozi embroidery with delicate cut-work cuffs and auspicious motifs."
    },
    {
      id: "rack-6",
      name: "Peacock Green Korvai Saree",
      spacedName: "P E A C O C K   G R E E N   K O R V A I",
      category: "Silk Sarees",
      price: 79000,
      frontImg: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=85",
      backImg: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=85",
      description: "Deep maragadha emerald body accented with deep crimson border and 24K gold peacock medallions."
    },
    {
      id: "rack-7",
      name: "Kalyana Pavadai Half Saree",
      spacedName: "K A L Y A N A   P A V A D A I",
      category: "Half Sarees",
      price: 68500,
      frontImg: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=85",
      backImg: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=85",
      description: "Bridal adolescent heirloom pleated skirt with authentic antique zari borders and silk voni."
    },
    {
      id: "rack-8",
      name: "Raw Silk Maggam Work Blouse",
      spacedName: "R A W   S I L K   M A G G A M   B L O U S E",
      category: "Blouses",
      price: 12800,
      frontImg: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=85",
      backImg: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=85",
      description: "Pure Kanchi raw silk back-hook blouse with Kasu coin embroidery and beadwork piping."
    },
    {
      id: "rack-9",
      name: "Swarnachari Golden Pattu",
      spacedName: "S W A R N A C H A R I   G O L D E N   P A T T U",
      category: "Silk Sarees",
      price: 110000,
      frontImg: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=85",
      backImg: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=85",
      description: "Pure unadulterated gold-tissue weave with mythological Ramayana vignettes carved across the pallu."
    }
  ];

  const filterChips = [
    { label: "All pieces", count: 9 },
    { label: "Silk Sarees", count: 3 },
    { label: "Half Sarees", count: 2 },
    { label: "Blouses", count: 2 },
    { label: "Checked Sarees", count: 1 },
    { label: "Zari & Brocade", count: 1 },
  ];

  const filteredProducts = activeFilter === 'All pieces'
    ? products
    : products.filter(p => p.category === activeFilter);

  const selectedProduct = selectedProductIndex !== null ? products[selectedProductIndex] : null;

  const handlePrevProduct = () => {
    setSelectedProductIndex(prev => (prev === 0 ? products.length - 1 : prev - 1));
    setViewAngle('front');
  };

  const handleNextProduct = () => {
    setSelectedProductIndex(prev => (prev === products.length - 1 ? 0 : prev + 1));
    setViewAngle('front');
  };

  const handleToggleWishlist = (product) => {
    setWishlist(prev => {
      const next = !prev[product.id];
      if (onToggleWishlist) onToggleWishlist(product.name, next);
      return { ...prev, [product.id]: next };
    });
  };

  return (
    <section id="the-rack" className="relative w-full bg-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header & Captions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-maroon-900/5 border border-maroon-900/15 text-maroon-900 text-xs uppercase tracking-[0.25em] font-cinzel font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold-600" />
              <span>Showroom Rail Experience</span>
            </div>
            <h2 className="font-cinzel text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900">
              Every silk, on the rail.
            </h2>
          </div>

          <div className="md:text-right space-y-1">
            <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-gold-700 block">
              Explore the collection · 9 pieces
            </span>
            <span className="text-[11px] text-stone-400 font-sans tracking-wider block">
              AI-generated studio imagery
            </span>
          </div>
        </div>

        {/* Filter Chips with Counts */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-6 scrollbar-none">
          {filterChips.map(chip => (
            <button
              key={chip.label}
              onClick={() => setActiveFilter(chip.label)}
              className={`px-4 py-2 rounded-full text-xs font-sans font-semibold tracking-wider whitespace-nowrap transition-all duration-300 flex items-center gap-2 border ${
                activeFilter === chip.label
                  ? 'bg-maroon-900 text-gold-300 border-maroon-900 shadow-md'
                  : 'bg-stone-50 hover:bg-stone-100 text-stone-600 border-stone-200'
              }`}
            >
              <span>{chip.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                activeFilter === chip.label ? 'bg-gold-500 text-maroon-950 font-bold' : 'bg-stone-200 text-stone-700'
              }`}>
                {chip.count}
              </span>
            </button>
          ))}
        </div>

        {/* 5. The Real Clothes Rail with Chrome Rod and Wooden Hangers */}
        <div className="relative w-full pt-16 pb-20 select-none overflow-x-auto">
          {/* Chrome Rail Frame Structure */}
          <div className="relative min-w-[850px] w-full">
            {/* Chrome Rod Wall Brackets at left and right */}
            <div className="absolute top-2 left-0 w-4 h-8 rounded-r-md bg-gradient-to-r from-stone-400 to-stone-200 shadow-md z-10" />
            <div className="absolute top-2 right-0 w-4 h-8 rounded-l-md bg-gradient-to-l from-stone-400 to-stone-200 shadow-md z-10" />

            {/* Thin Chrome Rod Running Horizontally */}
            <div className="relative w-full h-[6px] bg-gradient-to-b from-stone-100 via-stone-300 to-stone-400 rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.18)] z-10" />

            {/* Hangers Sliding on the Rail */}
            <div className="relative pt-2 flex items-start justify-between gap-4 px-6 min-h-[460px]">
              {products.map((product, index) => {
                const isVisible = activeFilter === 'All pieces' || product.category === activeFilter;
                const isHovered = hoveredProduct?.id === product.id;

                if (!isVisible) return null;

                return (
                  <div
                    key={product.id}
                    onMouseEnter={() => setHoveredProduct(product)}
                    onMouseLeave={() => setHoveredProduct(null)}
                    onClick={() => {
                      setSelectedProductIndex(index);
                      setViewAngle('front');
                    }}
                    className="group relative flex flex-col items-center cursor-pointer transition-all duration-500 ease-out hover:-translate-y-4"
                    style={{
                      transform: isHovered ? 'translateY(-14px) scale(1.04)' : 'translateY(0) scale(1)',
                      zIndex: isHovered ? 30 : 10
                    }}
                  >
                    {/* Wooden Hanger Hook Hanging Over Chrome Rod */}
                    <div className="relative -mt-3.5 z-20 flex flex-col items-center">
                      {/* Chrome Swivel Hook */}
                      <svg viewBox="0 0 24 24" className="w-6 h-6 text-stone-400 filter drop-shadow">
                        <path
                          d="M12 2 C8 2 8 8 12 8 C14 8 15 9.5 15 11 L15 13 L9 13"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>

                      {/* Triangular Wooden Hanger Body */}
                      <div className="relative -mt-1 w-24 sm:w-28 h-6 bg-gradient-to-r from-amber-800 via-amber-700 to-amber-900 rounded-sm shadow-md flex items-center justify-center border border-amber-950/40">
                        <span className="text-[7px] uppercase font-cinzel tracking-widest text-amber-200/90 font-bold">
                          NOOLAM
                        </span>
                      </div>
                    </div>

                    {/* Draped Garment Hanging from Hanger */}
                    <div className="relative -mt-1 w-20 sm:w-24 md:w-28 h-72 sm:h-80 rounded-b-xl overflow-hidden shadow-xl border border-stone-200 bg-white group-hover:shadow-[0_20px_35px_rgba(0,0,0,0.25)] group-hover:border-gold-400 transition-all duration-300">
                      <img
                        src={product.frontImg}
                        alt={product.name}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-40 group-hover:opacity-10 transition-opacity" />

                      {/* Category Badge on Fabric */}
                      <div className="absolute top-2 left-2">
                        <span className="text-[8px] font-sans font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-black/40 text-gold-300 backdrop-blur-sm">
                          {product.category.split(' ')[0]}
                        </span>
                      </div>
                    </div>

                    {/* Below-the-rail Name and Price Display on Hover */}
                    <div className={`mt-3 text-center transition-all duration-300 max-w-[130px] ${
                      isHovered ? 'opacity-100 translate-y-0' : 'opacity-80 translate-y-1'
                    }`}>
                      <h4 className="font-cinzel text-xs font-bold text-stone-900 line-clamp-1 group-hover:text-maroon-900">
                        {product.name}
                      </h4>
                      <span className="font-sans text-xs font-bold text-gold-700 block mt-0.5">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 6. Rack Detail Modal: Lifts off the rail into centre, larger, blurring rest */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-lg animate-fadeIn"
          onClick={() => setSelectedProductIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white border border-gold-400/60 rounded-3xl p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.5)] text-stone-900 overflow-hidden max-h-[92vh] overflow-y-auto animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar: Spaced Capitals Product Name, Category & Close × */}
            <div className="flex items-start justify-between pb-4 border-b border-stone-200">
              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] font-bold text-gold-700 block mb-1">
                  NOOLAM RAIL ARCHIVE · {selectedProduct.category}
                </span>
                <h3 className="font-cinzel text-xl sm:text-2xl font-bold tracking-[0.2em] text-maroon-950 uppercase">
                  {selectedProduct.spacedName}
                </h3>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedProductIndex(null)}
                aria-label="Close"
                className="p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors ml-4"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Left Garment Showcase + Right Configuration Details */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 my-6 items-center">
              {/* Left Garment Display with Front/Back Toggle (md:col-span-6) */}
              <div className="md:col-span-6 flex flex-col items-center">
                {/* Garment Image Box */}
                <div className="relative w-full max-w-sm aspect-[3/4.2] rounded-2xl overflow-hidden border-2 border-gold-400/50 shadow-2xl bg-stone-100">
                  <img
                    src={viewAngle === 'front' ? selectedProduct.frontImg : selectedProduct.backImg}
                    alt={`${selectedProduct.name} - ${viewAngle} view`}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  
                  {/* Angle Watermark */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/40 text-gold-300 text-[10px] uppercase tracking-wider font-semibold backdrop-blur-sm">
                    {viewAngle === 'front' ? 'Front Drape' : 'Back Pallu View'}
                  </div>
                </div>

                {/* Front / Back Toggle Buttons */}
                <div className="mt-4 flex items-center gap-2 p-1 rounded-full bg-stone-100 border border-stone-200">
                  <button
                    onClick={() => setViewAngle('front')}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                      viewAngle === 'front' ? 'bg-maroon-900 text-gold-200 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Front View
                  </button>
                  <button
                    onClick={() => setViewAngle('back')}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                      viewAngle === 'back' ? 'bg-maroon-900 text-gold-200 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Back / Pallu View
                  </button>
                </div>
              </div>

              {/* Right Panel: Price, Size Chips, Heart, Add to Bag, See Availability (md:col-span-6) */}
              <div className="md:col-span-6 flex flex-col justify-between space-y-6 text-left">
                <div>
                  <span className="text-xs uppercase tracking-widest text-stone-400 font-semibold block mb-1">
                    Heirloom Investment
                  </span>
                  <div className="font-cinzel text-3xl sm:text-4xl font-bold text-maroon-950">
                    ₹{selectedProduct.price.toLocaleString('en-IN')}
                  </div>
                  <p className="font-serif italic text-stone-600 text-sm mt-3 leading-relaxed">
                    {selectedProduct.description}
                  </p>
                </div>

                {/* Size Chips 34 - 42 */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-sans font-bold uppercase tracking-wider text-stone-700">
                      Select Loom Size
                    </span>
                    <span className="text-[11px] text-gold-700 font-medium">Standard Indian Sizing</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    {['34', '36', '38', '40', '42'].map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-11 h-11 rounded-xl text-xs font-bold font-sans transition-all border ${
                          selectedSize === size
                            ? 'bg-maroon-900 text-gold-300 border-maroon-900 shadow-md scale-105'
                            : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action Buttons: Add to Bag (or Select a size), Heart, See Availability */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {/* Add to Bag / Select a size Button */}
                    <button
                      onClick={() => {
                        if (onAddToBag) {
                          onAddToBag(`${selectedProduct.name} (Size ${selectedSize})`, selectedProduct.price);
                        }
                        setSelectedProductIndex(null);
                      }}
                      className="flex-1 py-3.5 rounded-full bg-maroon-900 hover:bg-maroon-800 text-gold-200 font-sans font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all"
                    >
                      {selectedSize ? `Add Size ${selectedSize} to Bag` : "Select a size"}
                    </button>

                    {/* Heart Button */}
                    <button
                      onClick={() => handleToggleWishlist(selectedProduct)}
                      aria-label="Wishlist"
                      className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
                        wishlist[selectedProduct.id]
                          ? 'bg-maroon-900 text-gold-300 border-maroon-900'
                          : 'border-stone-200 text-stone-400 hover:text-maroon-900 hover:bg-stone-50'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${wishlist[selectedProduct.id] ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* See Availability Link */}
                  <div className="text-center pt-2">
                    <button
                      onClick={() => setShowAvailabilityModal(true)}
                      className="text-xs font-sans text-gold-700 hover:text-gold-900 font-semibold underline underline-offset-4 tracking-wide"
                    >
                      See Showroom Availability (Kanchipuram · Chennai · Bengaluru)
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer: Prev / Next Hanger Navigation Arrows */}
            <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
              <button
                onClick={handlePrevProduct}
                className="inline-flex items-center gap-2 text-xs font-sans font-semibold text-stone-600 hover:text-maroon-900 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Hanger</span>
              </button>

              <span className="text-xs font-cinzel text-stone-400">
                {selectedProductIndex + 1} of {products.length} on rail
              </span>

              <button
                onClick={handleNextProduct}
                className="inline-flex items-center gap-2 text-xs font-sans font-semibold text-stone-600 hover:text-maroon-900 transition-colors"
              >
                <span>Next Hanger</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Showroom Availability Drawer / Modal */}
      {showAvailabilityModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setShowAvailabilityModal(false)}
        >
          <div 
            className="w-full max-w-md bg-white border border-gold-400 rounded-3xl p-6 text-stone-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <h4 className="font-cinzel text-lg font-bold text-maroon-950">Showroom Stock</h4>
              <button onClick={() => setShowAvailabilityModal(false)}><X className="w-4 h-4 text-stone-400" /></button>
            </div>
            <div className="space-y-3 my-4 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50">
                <span className="font-semibold text-stone-800">Kanchipuram Flagship Sanctum</span>
                <span className="text-emerald-700 font-bold">2 in stock</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50">
                <span className="font-semibold text-stone-800">Chennai Adyar Pavilion</span>
                <span className="text-emerald-700 font-bold">1 in stock</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50">
                <span className="font-semibold text-stone-800">Bengaluru Lavelle Road Lounge</span>
                <span className="text-amber-700 font-bold">Viewing on request</span>
              </div>
            </div>
            <button
              onClick={() => setShowAvailabilityModal(false)}
              className="w-full py-2.5 rounded-full bg-maroon-900 text-gold-200 text-xs font-bold uppercase tracking-wider"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
