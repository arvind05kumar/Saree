import React from 'react';

export default function Ticker() {
  const tickerItems = [
    "TRY THE LOOK",
    "PURE ZARI",
    "BRIDAL SANCTUM",
    "TEMPLE LOOMS",
    "THE SILK RACK",
    "KORVAI WEAVES",
    "HEIRLOOM HERITAGE",
    "24K GOLD MUBGAM",
    "ROYAL KANCHIPURAM",
    "SACRED MOTIFS",
  ];

  return (
    <div className="relative w-full bg-maroon-950 border-t border-b border-gold-500/30 overflow-hidden py-3.5 sm:py-4 select-none z-20 shadow-[0_-5px_25px_rgba(42,6,11,0.5)]">
      {/* Subtle gold gradient edge masks */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-maroon-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-maroon-950 to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="animate-marquee-infinite flex items-center whitespace-nowrap">
        {/* Set 1 */}
        {tickerItems.map((item, index) => (
          <div key={`set1-${index}`} className="flex items-center">
            <span className="font-cinzel text-xs sm:text-sm font-semibold tracking-[0.26em] text-gold-400/95 hover:text-gold-200 transition-colors uppercase px-4 sm:px-6">
              {item}
            </span>
            <span className="text-gold-600/70 text-xs sm:text-sm">✦</span>
          </div>
        ))}

        {/* Set 2 (for seamless loop) */}
        {tickerItems.map((item, index) => (
          <div key={`set2-${index}`} className="flex items-center">
            <span className="font-cinzel text-xs sm:text-sm font-semibold tracking-[0.26em] text-gold-400/95 hover:text-gold-200 transition-colors uppercase px-4 sm:px-6">
              {item}
            </span>
            <span className="text-gold-600/70 text-xs sm:text-sm">✦</span>
          </div>
        ))}

        {/* Set 3 */}
        {tickerItems.map((item, index) => (
          <div key={`set3-${index}`} className="flex items-center">
            <span className="font-cinzel text-xs sm:text-sm font-semibold tracking-[0.26em] text-gold-400/95 hover:text-gold-200 transition-colors uppercase px-4 sm:px-6">
              {item}
            </span>
            <span className="text-gold-600/70 text-xs sm:text-sm">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
