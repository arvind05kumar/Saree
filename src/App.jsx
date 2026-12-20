import React, { useState } from 'react';
import Hero from './components/Hero';
import SixMoods from './components/SixMoods';
import TryTheLook from './components/TryTheLook';
import PickASilk from './components/PickASilk';
import TheRack from './components/TheRack';
import TheMuseFilm from './components/TheMuseFilm';
import TheMuseReels from './components/TheMuseReels';
import TheBridalCollection from './components/TheBridalCollection';
import Footer from './components/Footer';
import StoreModal from './components/StoreModal';
import TryLookModal from './components/TryLookModal';

export default function App() {
  const [storeModalOpen, setStoreModalOpen] = useState(false);
  const [tryLookModalOpen, setTryLookModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [bagCount, setBagCount] = useState(1);
  const [wishlistCount, setWishlistCount] = useState(3);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleScrollToTryLook = () => {
    const el = document.getElementById('try-the-look');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBrowseRack = () => {
    const el = document.getElementById('the-rack');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToBag = (itemName, price) => {
    setBagCount(prev => prev + 1);
    showToast(`Added to Bag: ${itemName} · ₹${price.toLocaleString('en-IN')}`);
  };

  const handleToggleWishlist = (pieceName, isAdded) => {
    setWishlistCount(prev => (isAdded ? prev + 1 : Math.max(0, prev - 1)));
    showToast(isAdded ? `Saved to Wishlist: ${pieceName}` : `Removed from Wishlist: ${pieceName}`);
  };

  const handlePurchaseCollection = () => {
    const el = document.getElementById('the-rack');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    showToast("Opening the full showroom rail collection...");
  };

  return (
    <div className="min-h-screen bg-ivory-50 text-stone-900 selection:bg-maroon-800 selection:text-gold-300 relative">
      {/* 1. Hero Section */}
      <Hero
        onOpenStore={() => setStoreModalOpen(true)}
        onTryLook={handleScrollToTryLook}
        onBrowseRack={handleBrowseRack}
        onOpenWishlist={() => showToast(`Wishlist: ${wishlistCount} sacred silks and jewels saved.`)}
        onOpenBag={() => showToast(`Bag: ${bagCount} order(s) placed in your silk box.`)}
      />

      {/* 2. Six Moods: The NOOLAM Archive */}
      <SixMoods onSelectMood={(mood) => showToast(`Archival Drape: ${mood.title}`)} />

      {/* 3. Try the Look: 8 Models White Stage & Ensemble Panel */}
      <TryTheLook
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* 4. Pick a Silk: Fanned Arc of Solid Colour Cards with 3D Tilt */}
      <PickASilk
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* 5 & 6. The Rack & Rack Detail: Real Clothes Rail with Wooden Hangers */}
      <TheRack
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* 7. The Muse Film: "Feel the drape" with Opposing Vertical Photo Streams */}
      <TheMuseFilm
        onPurchaseCollection={handlePurchaseCollection}
      />

      {/* 8. The Muse Reels: "Silk, in motion." 3D Curved Arc of 5 Authentic Location Reels */}
      <TheMuseReels
        onToggleWishlist={handleToggleWishlist}
      />

      {/* 9. The Bridal Collection: Tall Arch-Topped Cards Carousel with Discount Tags */}
      <TheBridalCollection
        onAddToCart={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Divine Heritage Footer */}
      <Footer onOpenStore={() => setStoreModalOpen(true)} />

      {/* Interactive Modals */}
      <StoreModal
        isOpen={storeModalOpen}
        onClose={() => setStoreModalOpen(false)}
      />

      <TryLookModal
        isOpen={tryLookModalOpen}
        onClose={() => setTryLookModalOpen(false)}
      />

      {/* Toast Notification Notification Pill */}
      {toastMessage && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 px-6 py-3.5 rounded-full bg-maroon-950/95 text-gold-200 border border-gold-500/50 backdrop-blur-md shadow-2xl text-xs sm:text-sm font-sans flex items-center gap-2.5 animate-fadeIn max-w-[92vw] text-center">
          <span className="w-2 h-2 rounded-full bg-gold-400 shrink-0 animate-ping" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
