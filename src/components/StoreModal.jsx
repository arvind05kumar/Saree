import React from 'react';
import { X, MapPin, Clock, Phone, Calendar, Sparkles } from 'lucide-react';

export default function StoreModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const stores = [
    {
      city: "Kanchipuram (Flagship)",
      address: "No. 48, Temple Weaver's Lane, Near Ekambareswarar Temple",
      pincode: "Kanchipuram, Tamil Nadu 631502",
      phone: "+91 44 2722 8900",
      hours: "10:00 AM – 8:30 PM (All 7 Days)",
      badge: "Master Looms & Showroom",
    },
    {
      city: "Chennai Sanctuary",
      address: "The Heritage Pavilion, 14 Besant Avenue, Adyar",
      pincode: "Chennai, Tamil Nadu 600020",
      phone: "+91 44 4355 7721",
      hours: "10:30 AM – 8:00 PM",
      badge: "Bridal Suite",
    },
    {
      city: "Bengaluru Gallery",
      address: "Palace Walk, 29 Lavelle Road, Shanthala Nagar",
      pincode: "Bengaluru, Karnataka 560001",
      phone: "+91 80 4112 3499",
      hours: "11:00 AM – 8:00 PM",
      badge: "Private Viewing Lounge",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-gradient-to-b from-maroon-950 via-maroon-900 to-maroon-950 border border-gold-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.8)] text-white overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative corner motifs */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-maroon-700/30 rounded-full blur-2xl pointer-events-none" />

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
            <span>Divine Heritage Showrooms</span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-white tracking-wide">
            Visit the Sanctum
          </h2>
          <p className="font-serif italic text-ivory-200/80 text-sm mt-1">
            Experience our sacred looms, touch four-ply mulberry silk, and drape pure 24K zari in person.
          </p>
        </div>

        {/* Store Locations */}
        <div className="space-y-4">
          {stores.map((store, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-black/30 border border-gold-500/20 hover:border-gold-400/50 transition-all duration-300 hover:bg-black/40 group"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <h3 className="font-cinzel text-lg font-semibold text-gold-200">
                    {store.city}
                  </h3>
                </div>
                <span className="text-[10px] font-sans font-medium uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold-500/20 text-gold-300 border border-gold-400/30">
                  {store.badge}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-ivory-100/90 pl-6 leading-relaxed">
                {store.address}, {store.pincode}
              </p>
              <div className="pl-6 mt-3 flex flex-wrap items-center gap-4 text-xs text-ivory-200/70">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gold-400/80" />
                  {store.hours}
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-gold-400/80" />
                  {store.phone}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Book Appointment CTA */}
        <div className="mt-6 pt-5 border-t border-gold-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-xs text-gold-300 font-medium">Seeking a bespoke bridal consultation?</p>
            <p className="text-[11px] text-ivory-200/60">Reserve a private draping suite with our master sari drapiers.</p>
          </div>
          <button
            onClick={() => {
              alert("Thank you! Your private showroom viewing request has been received. Our Master Sari Consultant will contact you shortly.");
              onClose();
            }}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gold-500 hover:bg-gold-400 text-maroon-950 font-sans font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            Book Private Viewing
          </button>
        </div>
      </div>
    </div>
  );
}
