import React, { useState } from 'react';
import { Sparkles, ArrowRight, X, Heart, ShieldCheck } from 'lucide-react';

export default function SixMoods({ onSelectMood }) {
  const [activeMoodModal, setActiveMoodModal] = useState(null);

  const moods = [
    {
      id: "wedding-edit",
      title: "Wedding Edit",
      spacedLabel: "W E D D I N G   E D I T",
      subtitle: "Sindoor Crimson & 24K Temple Gold Zari",
      motif: "Mayil (Peacock) & Kamalam Lotus Korvai",
      weave: "4-Ply Pure Mulberry Silk",
      zari: "Authentic Gold-Dipped Silver Thread",
      price: "₹86,000",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
      description: "Crafted exclusively for the sacred sacred muhurtham altar. The deep crimson field is woven alongside heavy 24-karat gold pallu featuring eternal temple iconography.",
    },
    {
      id: "kanchipuram-icons",
      title: "Kanchipuram Icons",
      spacedLabel: "K A N C H I P U R A M   I C O N S",
      subtitle: "Peacock Blue & Regal Mustard Korvai",
      motif: "Twin Rudraksham, Yali & Temple Gopuram",
      weave: "Interlocked Korvai Loom Technique",
      zari: "Tested Pure Zari",
      price: "₹74,500",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
      description: "The quintessential soul of Kanchipuram. Heavy contrast border joined with the ancient Korvai shuttle technique, creating an inseparable bond between warp and weft.",
    },
    {
      id: "banarasi-heirlooms",
      title: "Banarasi Heirlooms",
      spacedLabel: "B A N A R A S I   H E I R L O O M S",
      subtitle: "Antique Metallic Gold & Rich Brocade",
      motif: "Shikargah Flora, Fauna & Paisley Jaal",
      weave: "Intricate Kadhwa Handloom Technique",
      zari: "Antique Silver-Gilt Zari",
      price: "₹92,000",
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85",
      description: "Where temple heritage meets imperial artistry. Woven using the painstaking Kadhwa technique where each leaf and petal is individually engraved on the loom.",
    },
    {
      id: "temple-muhurtham",
      title: "Temple Muhurtham",
      spacedLabel: "T E M P L E   M U H U R T H A M",
      subtitle: "Auspicious Haldi Yellow & Kumkum Borders",
      motif: "Sacred Temple Spire Chevrons (Rekku)",
      weave: "Traditional 3-Shuttle Temple Weave",
      zari: "High-Lustre 24K Gold Wire",
      price: "₹68,000",
      image: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85",
      description: "Bathed in sunlight and turmeric hues, blessed for dawn temple ceremonies. The borders boast sharp saw-tooth temple spires echoing ancient Chola temples.",
    },
    {
      id: "vintage-brocades",
      title: "Vintage Brocades",
      spacedLabel: "V I N T A G E   B R O C A D E S",
      subtitle: "Aubergine Purple & Copper Zari Glow",
      motif: "Vana Singaram (Hunting Forest Motifs)",
      weave: "Heavyweight Double-Twist Mulberry",
      zari: "Rose-Gold & Copper Zari Alloy",
      price: "₹1,05,000",
      image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=85",
      description: "An homage to 19th-century royal dowries. The rich aubergine ground is densely patterned with mythical deer, horses, and flowering vines of South Indian lore.",
    },
    {
      id: "sacred-korvai",
      title: "Sacred Korvai",
      spacedLabel: "S A C R E D   K O R V A I",
      subtitle: "Forest Emerald Green & Deep Ruby Contrast",
      motif: "Annapakshi (Divine Swan) & Gandaberunda",
      weave: "Two-Weaver Petni / Korvai Joint",
      zari: "Pure Certified Gold Zari",
      price: "₹81,000",
      image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=85",
      description: "The crown jewel of traditional Tamil weaving. Requiring two master weavers working synchronously from either end to interlock the bold contrast edges seamlessly.",
    },
  ];

  return (
    <section id="six-moods" className="relative w-full bg-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-stone-200 overflow-hidden">
      {/* Subtle Temple Background Watermark Motif */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#58101A 1.5px, transparent 1.5px)`,
          backgroundSize: '36px 36px'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 sm:pb-16 border-b border-stone-200 gap-6">
          {/* Left Title */}
          <div className="max-w-2xl">
            {/* Archive Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-maroon-950/5 border border-maroon-900/15 text-maroon-900 text-xs uppercase tracking-[0.25em] font-cinzel font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold-600" />
              <span>The NOOLAM Archive</span>
            </div>

            {/* Headline with second half in maroon-to-gold gradient */}
            <h2 className="font-cinzel text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900 leading-[1.1]">
              Six Moods.{' '}
              <span className="bg-gradient-to-r from-maroon-900 via-maroon-700 to-gold-600 bg-clip-text text-transparent">
                Timeless Drapes
              </span>
            </h2>
          </div>

          {/* Short Right-Aligned Line */}
          <div className="md:text-right">
            <p className="font-serif italic text-lg sm:text-xl text-stone-600 tracking-wide">
              "Woven by hand, worn for a lifetime."
            </p>
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold mt-1">
              Curated Heirloom Repositories
            </p>
          </div>
        </div>

        {/* Six Temple-Arch Gopuram Shaped Windows Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 lg:gap-10 pt-16">
          {moods.map((mood) => (
            <div
              key={mood.id}
              onClick={() => setActiveMoodModal(mood)}
              className="group cursor-pointer flex flex-col items-center transition-all duration-500 hover:-translate-y-2.5"
            >
              {/* Arch Container with Finial */}
              <div className="relative w-full max-w-[340px] pt-7">
                {/* 1. Golden Temple Finial (Gopuram Kalasam / Stupi) on Top */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none group-hover:scale-110 transition-transform duration-500">
                  <svg
                    viewBox="0 0 36 44"
                    className="w-8 h-10 text-gold-500 drop-shadow-[0_4px_10px_rgba(212,175,55,0.45)]"
                    fill="none"
                  >
                    <defs>
                      <linearGradient id={`finialGold-${mood.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFF3D1" />
                        <stop offset="40%" stopColor="#D4AF37" />
                        <stop offset="100%" stopColor="#8A6711" />
                      </linearGradient>
                    </defs>
                    {/* Kalasam Spire & Tiered Temple Finial Silhouette */}
                    <path
                      d="M18 2 L19.8 8.5 L24 10.5 L22.5 14.5 L26 18.5 L26 24 L22 28 L23.5 32 L18 36 L12.5 32 L14 28 L10 24 L10 18.5 L13.5 14.5 L12 10.5 L16.2 8.5 Z"
                      fill={`url(#finialGold-${mood.id})`}
                      stroke="#8A6711"
                      strokeWidth="0.75"
                    />
                    <circle cx="18" cy="4.5" r="2" fill="#FFFBEB" />
                    <line x1="18" y1="36" x2="18" y2="42" stroke="#8A6711" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>

                {/* 2. Golden Temple-Arch Window Frame (Gopuram Niche) */}
                <div className="relative rounded-t-[120px] sm:rounded-t-[140px] rounded-b-2xl p-[3px] bg-gradient-to-b from-gold-400 via-gold-500/80 to-gold-700/60 shadow-[0_12px_30px_rgba(212,175,55,0.15)] group-hover:shadow-[0_24px_55px_rgba(212,175,55,0.38)] group-hover:from-gold-300 group-hover:via-gold-400 group-hover:to-gold-600 transition-all duration-500">
                  {/* Inner Fine Matting & Delicate Filigree Inset */}
                  <div className="relative rounded-t-[117px] sm:rounded-t-[137px] rounded-b-[13px] p-2 bg-white border border-gold-400/30">
                    {/* Saree Photo Window */}
                    <div className="relative rounded-t-[110px] sm:rounded-t-[130px] rounded-b-lg overflow-hidden aspect-[3/4.2] bg-stone-100">
                      <img
                        src={mood.image}
                        alt={`${mood.title} - NOOLAM Kanchipuram Silk`}
                        className="w-full h-full object-cover object-center transform group-hover:scale-108 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />

                      {/* Ambient Shadow Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/75 via-transparent to-maroon-950/20 opacity-40 group-hover:opacity-20 transition-opacity duration-500" />

                      {/* Temple Gold Corner Corner Ornaments */}
                      <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-gold-400/80 pointer-events-none opacity-80" />
                      <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-gold-400/80 pointer-events-none opacity-80" />

                      {/* Floating View Drape Pill on Hover */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/95 text-maroon-950 text-xs font-sans font-bold shadow-lg uppercase tracking-wider border border-gold-400/50">
                          <span>Inspect Weave</span>
                          <ArrowRight className="w-3.5 h-3.5 text-gold-600" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Mood Label Below in Spaced Capitals */}
              <div className="mt-6 text-center w-full px-2">
                <h3 className="font-cinzel text-sm sm:text-base font-bold text-maroon-950 tracking-[0.24em] group-hover:text-gold-700 transition-colors duration-300 uppercase">
                  {mood.title}
                </h3>
                <p className="font-serif italic text-xs sm:text-sm text-stone-500 mt-1 max-w-[280px] mx-auto line-clamp-1">
                  {mood.subtitle}
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-sans font-semibold tracking-wider uppercase text-gold-700/90">
                  <span>{mood.price}</span>
                  <span>•</span>
                  <span>Pure Zari</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mood Detail Drawer / Lightbox Modal */}
      {activeMoodModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveMoodModal(null)}
        >
          <div 
            className="relative w-full max-w-2xl bg-white border-2 border-gold-400/60 rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.4)] text-stone-900 overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveMoodModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-left">
              {/* Mini Arch Preview */}
              <div className="w-48 shrink-0 rounded-t-[70px] rounded-b-xl overflow-hidden border-2 border-gold-400 p-1 bg-stone-50 shadow-md">
                <img 
                  src={activeMoodModal.image} 
                  alt={activeMoodModal.title}
                  className="w-full aspect-[3/4.2] object-cover rounded-t-[65px] rounded-b-lg" 
                />
              </div>

              {/* Information */}
              <div className="flex-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-maroon-900/10 text-maroon-900 text-[10px] font-cinzel font-bold tracking-widest uppercase mb-2">
                  <Sparkles className="w-3 h-3 text-gold-600" />
                  <span>The NOOLAM Archive</span>
                </div>

                <h3 className="font-cinzel text-2xl font-bold text-maroon-950 tracking-wide">
                  {activeMoodModal.title}
                </h3>
                <p className="font-serif italic text-stone-600 text-sm mt-0.5 mb-3">
                  {activeMoodModal.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed mb-4">
                  {activeMoodModal.description}
                </p>

                <div className="space-y-2 py-3 border-t border-b border-stone-200 text-xs">
                  <div className="flex justify-between">
                    <span className="text-stone-500 font-medium">Sacred Motifs:</span>
                    <span className="font-semibold text-stone-800">{activeMoodModal.motif}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500 font-medium">Loom Architecture:</span>
                    <span className="font-semibold text-stone-800">{activeMoodModal.weave}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500 font-medium">Zari Composition:</span>
                    <span className="font-semibold text-gold-700">{activeMoodModal.zari}</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-stone-400 block font-semibold">Heirloom Investment</span>
                    <span className="font-cinzel text-2xl font-bold text-maroon-950">{activeMoodModal.price}</span>
                  </div>

                  <button
                    onClick={() => {
                      alert(`Added "${activeMoodModal.title}" to your viewing curation.`);
                      setActiveMoodModal(null);
                    }}
                    className="px-6 py-2.5 rounded-full bg-maroon-900 hover:bg-maroon-800 text-gold-200 font-sans font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
                  >
                    Drape in Showroom
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
