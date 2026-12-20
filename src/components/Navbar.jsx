import React, { useState, useEffect } from 'react';
import { Heart, ShoppingBag, MapPin, Menu, X, Sparkles, ChevronRight } from 'lucide-react';

export default function Navbar({ onOpenStore, onOpenWishlist, onOpenBag, wishlistCount = 2, bagCount = 1 }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-4 sm:top-6 left-0 right-0 z-50 px-4 sm:px-6 flex justify-center">
        <nav
          className={`w-full max-w-6xl transition-all duration-500 rounded-full px-5 sm:px-7 py-3 sm:py-3.5 flex items-center justify-between shadow-2xl ${
            scrolled
              ? 'bg-maroon-950/80 backdrop-blur-xl border border-gold-500/30 shadow-[0_12px_40px_rgba(42,6,11,0.5)]'
              : 'glass-pill'
          }`}
        >
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2 group text-left">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-300 via-gold-500 to-gold-700 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)] group-hover:scale-105 transition-transform duration-300">
              {/* Sacred Temple Loom Motif / Diamond Star */}
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-maroon-950 fill-current"
              >
                <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-cinzel text-lg sm:text-xl font-bold tracking-[0.22em] text-white group-hover:text-gold-300 transition-colors">
                NOOLAM
              </span>
              <span className="font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.3em] text-gold-400 font-medium -mt-0.5">
                Kanchipuram Silk
              </span>
            </div>
          </a>

          {/* Center Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-7">
            <a
              href="#try-the-look"
              className="text-ivory-100/90 hover:text-gold-300 text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold-400 hover:after:w-full after:transition-all after:duration-300"
            >
              Try the Look
            </a>
            <a
              href="#pure-zari"
              className="text-ivory-100/90 hover:text-gold-300 text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold-400 hover:after:w-full after:transition-all after:duration-300"
            >
              Pure Zari
            </a>
            <a
              href="#bridal"
              className="text-ivory-100/90 hover:text-gold-300 text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold-400 hover:after:w-full after:transition-all after:duration-300"
            >
              Bridal Sanctum
            </a>
            <a
              href="#the-rack"
              className="text-ivory-100/90 hover:text-gold-300 text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold-400 hover:after:w-full after:transition-all after:duration-300"
            >
              The Rack
            </a>
            <a
              href="#heritage"
              className="text-ivory-100/90 hover:text-gold-300 text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold-400 hover:after:w-full after:transition-all after:duration-300"
            >
              Heritage
            </a>
          </div>

          {/* Right Actions: Wishlist, Bag, Visit Store button */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              aria-label="Wishlist"
              className="relative p-2 text-ivory-100 hover:text-gold-300 hover:bg-white/10 rounded-full transition-all duration-200"
            >
              <Heart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-maroon-700 border border-gold-400/60 text-gold-200 text-[9px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Bag Button */}
            <button
              onClick={onOpenBag}
              aria-label="Shopping Bag"
              className="relative p-2 text-ivory-100 hover:text-gold-300 hover:bg-white/10 rounded-full transition-all duration-200"
            >
              <ShoppingBag className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              {bagCount > 0 && (
                <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-gold-500 text-maroon-950 font-bold text-[9px] rounded-full flex items-center justify-center">
                  {bagCount}
                </span>
              )}
            </button>

            {/* Visit the Store Pill Button */}
            <button
              onClick={onOpenStore}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase bg-gradient-to-r from-gold-500/20 via-gold-400/25 to-gold-600/20 hover:from-gold-500 hover:to-gold-600 hover:text-maroon-950 text-gold-200 border border-gold-400/40 hover:border-gold-300 transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.15)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]"
            >
              <MapPin className="w-3.5 h-3.5 text-gold-400 group-hover:text-maroon-950" />
              <span>Visit the Store</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 text-ivory-100 hover:text-gold-300 rounded-full hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md lg:hidden flex flex-col justify-start pt-24 px-6 pb-8">
          <div className="bg-maroon-950/95 border border-gold-500/30 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 text-center">
            <span className="font-cinzel text-xl font-bold tracking-[0.2em] text-gold-300 pb-2 border-b border-gold-500/20">
              NOOLAM
            </span>
            <div className="flex flex-col gap-3 py-2">
              <a
                href="#try-the-look"
                onClick={() => setMobileMenuOpen(false)}
                className="text-ivory-100 hover:text-gold-300 text-sm tracking-widest uppercase font-medium py-2"
              >
                Try the Look
              </a>
              <a
                href="#pure-zari"
                onClick={() => setMobileMenuOpen(false)}
                className="text-ivory-100 hover:text-gold-300 text-sm tracking-widest uppercase font-medium py-2"
              >
                Pure Zari
              </a>
              <a
                href="#bridal"
                onClick={() => setMobileMenuOpen(false)}
                className="text-ivory-100 hover:text-gold-300 text-sm tracking-widest uppercase font-medium py-2"
              >
                Bridal Sanctum
              </a>
              <a
                href="#the-rack"
                onClick={() => setMobileMenuOpen(false)}
                className="text-ivory-100 hover:text-gold-300 text-sm tracking-widest uppercase font-medium py-2"
              >
                The Rack
              </a>
              <a
                href="#heritage"
                onClick={() => setMobileMenuOpen(false)}
                className="text-ivory-100 hover:text-gold-300 text-sm tracking-widest uppercase font-medium py-2"
              >
                Heritage
              </a>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenStore();
              }}
              className="w-full mt-2 py-3 rounded-full text-xs font-semibold tracking-wider uppercase bg-gold-500 text-maroon-950 flex items-center justify-center gap-2 shadow-lg"
            >
              <MapPin className="w-4 h-4" />
              <span>Visit the Store</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
