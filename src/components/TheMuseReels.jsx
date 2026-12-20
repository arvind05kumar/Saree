import React, { useState, useEffect } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, X, Volume2, VolumeX, MapPin, Sparkles, Heart } from 'lucide-react';

export default function TheMuseReels({ onToggleWishlist }) {
  const [activeIndex, setActiveIndex] = useState(2); // Center reel
  const [isPlaying, setIsPlaying] = useState(true);
  const [fullscreenReel, setFullscreenReel] = useState(null);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [progress, setProgress] = useState(38);

  const reels = [
    {
      id: "reel-1",
      number: "REEL 01",
      title: "Sanctum Corridor Walk",
      duration: "0:26",
      fabric: "4-Ply Korvai Silk",
      location: "Meenakshi Amman Sanctum, Madurai",
      img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "reel-2",
      number: "REEL 02",
      title: "Palace Courtyard Swirl",
      duration: "0:32",
      fabric: "Pure Zari Mubgam",
      location: "Chettinad Athangudi Palace",
      img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "reel-3",
      number: "REEL 03",
      title: "The Temple Looms of Kanchi",
      duration: "0:44",
      fabric: "Hand-Reeled Mulberry Silk",
      location: "Weavers' Enclave, Kanchipuram",
      img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "reel-4",
      number: "REEL 04",
      title: "Dawn at the Heritage Port",
      duration: "0:29",
      fabric: "Haldi & Kumkum Tissue Silk",
      location: "Tranquebar Danish Fort Promenade",
      img: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "reel-5",
      number: "REEL 05",
      title: "Twilight Garden Pavilions",
      duration: "0:35",
      fabric: "Emerald Petni Interlock",
      location: "Thanjavur Brihadeeswarar Grounds",
      img: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=85"
    }
  ];

  // Simulating reel playback progress
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress(prev => (prev >= 100 ? 0 : prev + 1));
    }, 300);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handlePrev = () => {
    setActiveIndex(prev => (prev === 0 ? reels.length - 1 : prev - 1));
    setProgress(0);
  };

  const handleNext = () => {
    setActiveIndex(prev => (prev === reels.length - 1 ? 0 : prev + 1));
    setProgress(0);
  };

  const currentReel = reels[activeIndex];

  return (
    <section id="the-muse-reels" className="relative w-full bg-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header with Title and Top Right Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-maroon-900/5 border border-maroon-900/15 text-maroon-900 text-xs uppercase tracking-[0.25em] font-cinzel font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold-600" />
              <span>Cinematic Movement</span>
            </div>
            <h2 className="font-cinzel text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900">
              Silk, in motion.
            </h2>
            <p className="font-serif italic text-stone-500 text-sm sm:text-base mt-2">
              Five saree reels filmed in authentic South Indian heritage settings.
            </p>
          </div>

          {/* Top Right Controls: Previous, Pause/Play, Next */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label="Previous Reel"
              className="w-10 h-10 rounded-full border border-stone-200 bg-white hover:bg-stone-50 hover:border-gold-500 text-stone-700 flex items-center justify-center transition-all shadow-sm active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? "Pause Reel" : "Play Reel"}
              className="px-4 h-10 rounded-full border border-stone-200 bg-white hover:bg-stone-50 hover:border-gold-500 text-stone-700 flex items-center gap-2 text-xs font-sans font-semibold tracking-wider transition-all shadow-sm active:scale-95"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-gold-700" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-gold-700 ml-0.5" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              onClick={handleNext}
              aria-label="Next Reel"
              className="w-10 h-10 rounded-full border border-stone-200 bg-white hover:bg-stone-50 hover:border-gold-500 text-stone-700 flex items-center justify-center transition-all shadow-sm active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3D Curved Arc Layout of Reel Cards */}
        <div className="relative w-full h-[580px] sm:h-[640px] flex items-center justify-center perspective-1500 overflow-hidden select-none">
          <div className="relative w-full max-w-5xl h-full flex items-center justify-center">
            {reels.map((reel, idx) => {
              const offset = idx - activeIndex;
              const isCenter = offset === 0;

              // Arc positioning configuration
              let rotateY = offset * -18;
              let translateX = offset * 210;
              let translateZ = -Math.abs(offset) * 110;
              let scale = isCenter ? 1.08 : 0.88 - Math.abs(offset) * 0.05;
              let opacity = isCenter ? 1 : 0.6 - Math.abs(offset) * 0.15;
              let zIndex = 30 - Math.abs(offset) * 5;

              return (
                <div
                  key={reel.id}
                  onClick={() => {
                    if (isCenter) {
                      setFullscreenReel(reel);
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                  style={{
                    transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    transformStyle: 'preserve-3d',
                    opacity,
                    zIndex
                  }}
                  className={`absolute w-[240px] sm:w-[270px] h-[460px] sm:h-[510px] rounded-3xl overflow-hidden cursor-pointer shadow-2xl transition-all duration-700 ease-out border ${
                    isCenter ? 'border-2 border-gold-400 shadow-[0_20px_50px_rgba(212,175,55,0.35)]' : 'border-stone-200/80 shadow-lg'
                  }`}
                >
                  {/* Poster Image / Video Loop */}
                  <img
                    src={reel.img}
                    alt={reel.title}
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  />

                  {/* Top Bar on Reel Card: Reel Number & Duration */}
                  <div className="absolute top-4 inset-x-4 flex items-center justify-between z-20">
                    <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-gold-300 font-cinzel text-[10px] font-bold tracking-widest">
                      {reel.number}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white font-sans text-[10px] font-semibold">
                      {reel.duration}
                    </span>
                  </div>

                  {/* Center Play Button on Centre Reel */}
                  {isCenter && (
                    <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                      <div className="w-14 h-14 rounded-full bg-maroon-950/70 border-2 border-gold-400/80 backdrop-blur-md flex items-center justify-center text-gold-300 shadow-2xl group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 ml-0.5 text-gold-300 fill-current" />
                      </div>
                    </div>
                  )}

                  {/* Bottom Vignette with Reel Info */}
                  <div className="absolute inset-x-0 bottom-0 pt-16 pb-5 px-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-20 text-left">
                    <span className="text-[9px] uppercase tracking-wider text-gold-400 font-bold block">
                      {reel.fabric}
                    </span>
                    <h4 className="font-cinzel text-sm sm:text-base font-bold text-white leading-tight mt-0.5 line-clamp-1">
                      {reel.title}
                    </h4>
                    <p className="flex items-center gap-1 text-[10px] text-ivory-200/80 font-sans mt-1 line-clamp-1">
                      <MapPin className="w-3 h-3 text-gold-400 shrink-0" />
                      <span>{reel.location}</span>
                    </p>

                    {/* Gold Progress Bar on Centre Reel */}
                    {isCenter && (
                      <div className="mt-3 w-full h-1 bg-white/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-gold-500 to-gold-300 transition-all duration-300 rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Reel Modal on Tap (With Sound) */}
      {fullscreenReel && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn"
          onClick={() => setFullscreenReel(null)}
        >
          <div 
            className="relative w-full max-w-sm sm:max-w-md h-[85vh] rounded-3xl overflow-hidden border-2 border-gold-400 shadow-2xl bg-black flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Reel Fullscreen Image/Video */}
            <img
              src={fullscreenReel.img}
              alt={fullscreenReel.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 pointer-events-none" />

            {/* Top Controls: Sound Toggle, Close Button */}
            <div className="relative z-30 p-5 flex items-center justify-between text-white">
              <button
                onClick={() => setIsAudioOn(!isAudioOn)}
                className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs flex items-center gap-2 hover:bg-black/80"
              >
                {isAudioOn ? (
                  <>
                    <Volume2 className="w-4 h-4 text-gold-400" />
                    <span>Sound on</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-4 h-4 text-stone-300" />
                    <span>Sound off</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setFullscreenReel(null)}
                className="p-2 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Details & Progress */}
            <div className="relative z-30 p-6 text-left text-white">
              <span className="text-[10px] uppercase tracking-widest text-gold-400 font-bold block">
                {fullscreenReel.fabric} · {fullscreenReel.duration}
              </span>
              <h3 className="font-cinzel text-xl font-bold text-white mt-1">
                {fullscreenReel.title}
              </h3>
              <p className="flex items-center gap-1.5 text-xs text-ivory-200/80 mt-1">
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                <span>{fullscreenReel.location}</span>
              </p>

              {/* Gold Progress Bar */}
              <div className="mt-4 w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold-400 transition-all duration-300 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
