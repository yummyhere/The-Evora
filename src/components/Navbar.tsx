import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { ShoppingBag, Heart, Search, Menu, X, HelpCircle, Compass, Clipboard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface NavbarProps {
  onOpenCart: () => void;
  onOpenConcierge: () => void;
  onOpenTracker: () => void;
  onSelectCategory: (category: string) => void;
  cart: CartItem[];
  savedCount: number;
  activeCategory: string;
}

export default function Navbar({
  onOpenCart,
  onOpenConcierge,
  onOpenTracker,
  onSelectCategory,
  cart,
  savedCount,
  activeCategory
}: NavbarProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { label: 'Shop All', value: 'All' },
    { label: 'Dresses', value: 'Dresses' },
    { label: 'Tailoring', value: 'Tailoring' },
    { label: 'Knitwear', value: 'Knitwear' },
    { label: 'Lounge', value: 'Lounge' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#000000]/05 text-[#1A1A1A]">
      {/* Editorial Announcement Bar */}
      <AnimatePresence>
        {!announcementDismissed && (
          <motion.div
            initial={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-[#1A1A1A] text-[#FAF8F5] text-center py-2 text-[10px] sm:text-[11px] font-display uppercase tracking-[0.25em] relative flex items-center justify-center px-4"
          >
            <span>Complimentary worldwide courier shipping for orders over $250</span>
            <button
              onClick={() => setAnnouncementDismissed(true)}
              className="absolute right-4 hover:opacity-70 transition-opacity"
              aria-label="Dismiss announcement"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 h-18 sm:h-20 flex items-center justify-between">
        {/* Mobile menu and Search toggles for desktop/mobile */}
        <div className="flex items-center gap-4 lg:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-1 hover:opacity-65 transition-opacity"
            aria-label="Open Shop Menu"
          >
            <Menu className="w-5 h-5 text-[#1A1A1A]" />
          </button>
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-1 hover:opacity-65 transition-opacity"
            aria-label="Search Catalog"
          >
            <Search className="w-5 h-5 text-[#1A1A1A]" />
          </button>
        </div>

        {/* Brand Nav - Column Layout for Left on Desktop */}
        <nav className="hidden lg:flex items-center gap-8 relative text-xs uppercase font-display tracking-[0.2em] text-[#1A1A1A]/80">
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => onSelectCategory(link.value)}
              className={`relative py-2 hover:text-[#1A1A1A] transition-colors cursor-pointer ${
                activeCategory === link.value ? 'text-[#1A1A1A] font-medium' : ''
              }`}
            >
              {link.label}
              {activeCategory === link.value && (
                <motion.span
                  layoutId="activeNavLine"
                  className="absolute bottom-0 left-0 w-full h-[1px] bg-[#1A1A1A]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Center Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
          <button
            onClick={() => onSelectCategory('All')}
            className="group flex flex-col items-center select-none cursor-pointer"
          >
            <span className="text-2xl sm:text-3xl font-serif tracking-[0.3em] font-medium text-[#1A1A1A] group-hover:opacity-70 transition-opacity">
              THE EVORA
            </span>
            <span className="text-[7.5px] uppercase font-display tracking-[0.5em] text-[#8C8370] -mt-[3px]">
              haute couture
            </span>
          </button>
        </div>

        {/* Right side Operations */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="hidden lg:flex p-2 text-[#1A1A1A]/70 hover:text-[#1A1A1A] transition-colors cursor-pointer"
            title="Search Products"
          >
            <Search className="w-4.5 h-4.5" />
          </button>

          <button
            onClick={onOpenTracker}
            className="hidden lg:flex p-2 text-[#1A1A1A]/70 hover:text-[#1A1A1A] relative transition-colors items-center gap-1.5 cursor-pointer"

            title="Track Luxury Shipments"
          >
            <Clipboard className="w-4.5 h-4.5" />
            <span className="hidden md:inline text-[10px] uppercase font-display tracking-widest text-[#1A1A1A]/70">
              Orders
            </span>
          </button>

          <button
            onClick={onOpenConcierge}
            className="hidden lg:flex p-2 text-[#8C8370] hover:text-[#1A1A1A] transition-colors items-center gap-1.5 cursor-pointer"

            title="Private Couture Concierge"
          >
            <Compass className="w-4.5 h-4.5 animate-pulse" />
            <span className="hidden md:inline text-[10px] uppercase font-display tracking-widest font-medium text-[#8D7F61]">
              Private Stylist
            </span>
          </button>

          <div className="h-4 w-[1px] bg-[#000000]/10 hidden lg:block mx-1"></div>

          {/* Saved items trigger / count badge */}
          <div className="relative">
            <button
className="p-2 ml-5 text-[#1A1A1A]/70 hover:text-[#1A1A1A] transition-colors flex items-center gap-1 cursor-pointer"
              title="Saves lookbook"
            >
              <Heart className={`w-4.5 h-4.5 ${savedCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
              <AnimatePresence>
                {savedCount > 0 && (
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="absolute -top-1 -right-1 bg-[#8C8370] text-[#FAF8F5] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-display"
                  >
                    {savedCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Interactive Cart trigger with bag animation */}
          <div className="relative">
            <motion.button
              id="shopping-bag-trigger"
              onClick={onOpenCart}
              animate={{ scale: totalCartItems > 0 ? [1, 1.25, 0.95, 1.05, 1] : 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              key={`cart-trigger-items-${totalCartItems}`}
              className="p-2 bg-[#1A1A1A] hover:bg-[#1A1A1A]/85 text-[#FAF8F5] rounded-full flex items-center justify-center gap-1 pl-3.5 pr-2.5 transition-all text-[11px] font-display tracking-widest uppercase shadow-sm cursor-pointer"
            >
              <span className="mr-0.5">{totalCartItems}</span>
              <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Modern sliding full-screen Search overlay */}
    {/* Modern sliding full-screen Search overlay */}
{createPortal(
  <AnimatePresence>
    {isSearchOpen && (
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 bg-[#FAF8F5] z-[999] flex flex-col justify-start pt-24 px-6 md:px-24"
      >
        <div className="max-w-4xl mx-auto w-full">
          <div className="flex items-center justify-between border-b border-[#1A1A1A]/20 pb-4">
            <input
              autoFocus
              type="text"
              placeholder="SEARCH FOR SILKS, TAILORED WOOL, RESORT LINEN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-none text-xl sm:text-2xl font-serif text-[#1A1A1A] placeholder-[#1A1A1A]/30 outline-none uppercase tracking-widest"
            />
            <button
              onClick={() => {
                setIsSearchOpen(false);
                setSearchQuery('');
              }}
              className="p-2 text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="mt-12">
            <p className="text-[10px] uppercase font-display tracking-[0.2em] text-[#1A1A1A]/50 mb-6">
              Suggestions
            </p>
            <div className="flex flex-wrap gap-3">
              {['Verona Silk', 'Manhattan Blazer', 'Cashmere Knitwear', 'Flax Linen Trousers', 'Resort Collection'].map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchQuery(term)}
                  className="px-4 py-2 border border-[#1A1A1A]/10 hover:border-[#1A1A1A] text-xs font-display tracking-[0.1em] text-[#1A1A1A] rounded-full transition-colors bg-white/50 cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>,
  document.body
)}

      {/* Mobile Drawer Menu */}
    {/* Mobile Drawer Menu */}
{createPortal(
  <AnimatePresence>
    {isMobileMenuOpen && (
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        exit={{ x: '-100%' }}
        transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
        className="fixed inset-y-0 left-0 w-[75%] max-w-[300px] min-w-[260px] bg-[#FAF8F5] shadow-2xl z-[999] p-6 pt-10 flex flex-col justify-between"
      >
        <div className="flex flex-col gap-10">
          <div className="flex items-center justify-between border-b border-[#000000]/05 pb-6">
            <div className="flex flex-col">
              <span className="text-lg font-serif tracking-[0.2em] font-medium text-[#1A1A1A]">THE EVORA</span>
              <span className="text-[7px] uppercase font-display tracking-[0.4em] text-[#8C8370]">haute couture</span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 text-sm uppercase font-display tracking-[0.2em] text-[#1A1A1A]">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  onSelectCategory(link.value);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left hover:text-[#8D7F61] transition-colors py-1 cursor-pointer ${
                  activeCategory === link.value ? 'font-semibold text-[#8D7F61]' : ''
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="border-t border-[#000000]/05 pt-8 flex flex-col gap-4 text-xs font-display uppercase tracking-widest text-[#1A1A1A]/60 font-medium">
          <button onClick={() => { setIsMobileMenuOpen(false); onOpenTracker(); }} className="text-left hover:text-[#1A1A1A] transition-colors cursor-pointer">
            Track Luxury Order
          </button>
          <button onClick={() => { setIsMobileMenuOpen(false); onOpenConcierge(); }} className="text-left font-semibold text-[#8D7F61] hover:text-[#1A1A1A] transition-colors cursor-pointer">
            Couture Concierge
          </button>
          <span className="text-[9px] lowercase text-[#1A1A1A]/40 mt-4 font-normal">
            © {new Date().getFullYear()} The Evora. Handmade Elegance.
          </span>
        </div>
      </motion.div>
    )}
  </AnimatePresence>,
  document.body
)}
    </header>
  );
}
