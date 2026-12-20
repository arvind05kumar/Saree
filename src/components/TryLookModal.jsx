import React, { useState } from 'react';
import { X, Sparkles, Check, ArrowRight } from 'lucide-react';

export default function TryLookModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const looks = [
    {
      id: 1,
      title: "Mayilkan Divine Korvai",
      color: "Deep Temple Maroon & 24K Gold Zari",
      motif: "Mayil (Peacock) & Rudraksham borders",
      img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      price: "₹78,500",
    },
    {
      id: 2,
      title: "Gopuram Rajadrohi Pattu",
      color: "Sacred Kumkum Red & Pure Silver-Gilt Zari",
      motif: "Temple Gopuram arches & Kamalam lotus",
      img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
      price: "₹94,000",
    },
    {
      id: 3,
      title: "Swarnachari Bridal Mubgam",
      color: "Antique Temple Gold & Forest Emerald",
      motif: "Vana Singaram (Hunting forest motif) & Yali",
      img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
      price: "₹1,12,000",
    },
  ];

  const [selectedLook, setSelectedLook] = useState(looks[0]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl bg-gradient-to-b from-maroon-950 via-maroon-900 to-maroon-950 border border-gold-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.8)] text-white overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-ivory-200 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-400/30 text-gold-300 text-[11px] uppercase tracking-widest font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>NOOLAM Virtual Draping Room</span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-white tracking-wide">
            Try the Divine Look
          </h2>
          <p className="font-serif italic text-ivory-200/80 text-sm mt-1">
            Envision the fall of pure Kanchipuram silk and the brilliance of real temple zari.
          </p>
        </div>

        {/* Selected Drape Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-black/40 rounded-2xl p-4 sm:p-5 border border-gold-500/20 mb-6">
          <div className="relative rounded-xl overflow-hidden aspect-[4/5] max-h-72 border border-gold-500/30">
            <img 
              src={selectedLook.img} 
              alt={selectedLook.title} 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
            <div className="absolute bottom-3 left-3 right-3 text-left">
              <span className="text-[10px] uppercase font-sans tracking-widest text-gold-400 font-bold">100% Pure Kanchipuram Silk</span>
              <p className="font-cinzel text-sm font-semibold text-white">{selectedLook.title}</p>
            </div>
          </div>

          <div className="flex flex-col justify-between py-2 text-left">
            <div>
              <span className="text-xs uppercase tracking-widest text-gold-400 font-medium">Selected Drape</span>
              <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-white mt-1 mb-2">{selectedLook.title}</h3>
              <p className="text-sm text-ivory-100/90 mb-2"><strong className="text-gold-300">Tone:</strong> {selectedLook.color}</p>
              <p className="text-sm text-ivory-100/80 mb-4"><strong className="text-gold-300">Sacred Motifs:</strong> {selectedLook.motif}</p>
              <div className="p-3 rounded-xl bg-maroon-950/80 border border-gold-500/30 inline-block mb-4">
                <span className="text-[10px] uppercase tracking-wider text-gold-400 block">Heirloom Investment</span>
                <span className="font-cinzel text-xl font-bold text-gold-200">{selectedLook.price}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => {
                  alert(`Added "${selectedLook.title}" to your private viewing cart!`);
                  onClose();
                }}
                className="flex-1 py-2.5 rounded-full bg-gold-500 hover:bg-gold-400 text-maroon-950 font-sans font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg text-center"
              >
                Request Swatch & Drape
              </button>
            </div>
          </div>
        </div>

        {/* Thumbnail Selector */}
        <div className="space-y-2">
          <p className="text-xs text-gold-300 font-medium uppercase tracking-wider text-left">Explore Divine Silks:</p>
          <div className="grid grid-cols-3 gap-3">
            {looks.map((look) => (
              <button
                key={look.id}
                onClick={() => setSelectedLook(look)}
                className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all ${
                  selectedLook.id === look.id
                    ? 'border-gold-400 bg-gold-500/15 shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                    : 'border-white/10 bg-black/20 hover:border-gold-500/40'
                }`}
              >
                <img src={look.img} alt={look.title} className="w-10 h-10 rounded-lg object-cover" />
                <div className="truncate">
                  <p className="text-xs font-semibold text-white truncate">{look.title}</p>
                  <p className="text-[10px] text-gold-400">{look.price}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
