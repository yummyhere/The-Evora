import React, { useState } from 'react';
import { Heart, Plus, Loader } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string;
  product: Product;
  onOpenQuickView: (product: Product) => void;
  onAddImmediateToCart: (product: Product, size: string, color: { name: string; hex: string }, coords?: { clientX: number; clientY: number }) => void;
  isSaved: boolean;
  onToggleSave: (productId: string) => void;
}

export default function ProductCard({
  product,
  onOpenQuickView,
  onAddImmediateToCart,
  isSaved,
  onToggleSave
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showQuickAddDrawer, setShowQuickAddDrawer] = useState(false);
  const [addingSize, setAddingSize] = useState<string | null>(null);

  // We toggle saving client side
  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleSave(product.id);
  };

  const executeQuickBuy = (e: React.MouseEvent, size: string) => {
    e.stopPropagation();
    setAddingSize(size);
    const coords = { clientX: e.clientX, clientY: e.clientY };
    setTimeout(() => {
      onAddImmediateToCart(product, size, product.colors[0], coords);
      setAddingSize(null);
      setShowQuickAddDrawer(false);
    }, 850); // Luxury smooth loading feeling
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', damping: 25, stiffness: 120 }}
      className="group relative flex flex-col bg-white border border-[#000000]/05 rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-shadow"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowQuickAddDrawer(false);
      }}
      onClick={() => onOpenQuickView(product)}
      id={`product-card-${product.id}`}
    >
      {/* Aspect Ratio Container for Photos 3:4 */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#FAF8F5]">
        {/* Luxury Designer Tags */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-1.5">
          {product.tag && (
            <span className="bg-[#1A1A1A] text-[#FAF8F5] text-[8px] tracking-[0.25em] font-display uppercase px-3 py-1.5 rounded-full shadow-sm">
              {product.tag}
            </span>
          )}
        </div>

        {/* Favorite heart toggle pin */}
        <button
          onClick={handleLike}
          className="absolute top-4 right-4 z-20 p-2.5 bg-white/85 hover:bg-white text-[#1A1A1A]/70 hover:text-[#1A1A1A] rounded-full backdrop-blur-md transition-all border border-[#000000]/05 hover:scale-105"
          aria-label={isSaved ? "Saved" : "Save look"}
        >
          <Heart
            className={`w-4 h-4 transition-all ${
              isSaved ? 'fill-red-500 text-red-500 scale-110' : 'text-[#1A1A1A]'
            }`}
          />
        </button>

        {/* Image transition primary -> hover secondary */}
        <div className="absolute inset-0 w-full h-full transition-transform duration-700 overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-[850ms] cubic-bezier(0.25, 1, 0.5, 1) ${
              isHovered && product.images[1] ? 'opacity-0 scale-95 translate-x-2 filter blur-[2px]' : 'opacity-100 scale-100 translate-x-0'
            }`}
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-[850ms] cubic-bezier(0.25, 1, 0.5, 1) ${
                isHovered ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-105 -translate-x-3'
              }`}
            />
          )}
        </div>

        {/* Subtle hover gradient bottom shadows */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        {/* Floating Add To Basket Panel Slide-up */}
        <div className="absolute inset-x-0 bottom-4 z-20 px-4">
          <AnimatePresence>
            {!showQuickAddDrawer ? (
              isHovered && (
                <motion.button
                  key="btn-quick-view"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 15, opacity: 0 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowQuickAddDrawer(true);
                  }}
                  className="w-full bg-[#1A1A1A]/95 hover:bg-[#1A1A1A] text-[#FAF8F5] text-[10px] font-display uppercase tracking-widest py-3 rounded-lg backdrop-blur-sm transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <Plus className="w-3.5 h-3.5" /> Quick Buy
                </motion.button>
              )
            ) : (
              <motion.div
                key="drawer-sizes"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 30, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#FAF8F5] p-3.5 rounded-xl shadow-xl border border-[#000000]/08 text-center"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] font-display uppercase tracking-widest text-[#1A1A1A]/40">SELECT SIZE</span>
                  <button
                    onClick={() => setShowQuickAddDrawer(false)}
                    className="text-[9px] uppercase font-semibold text-[#8C8370]"
                  >
                    Close
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={(e) => executeQuickBuy(e, sz)}
                      disabled={addingSize !== null}
                      className="h-8 border border-[#1A1A1A]/10 hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#FAF8F5] text-xs font-display font-medium rounded-md transition-all flex items-center justify-center disabled:opacity-40"
                    >
                      {addingSize === sz ? (
                        <Loader className="w-3 h-3 animate-spin text-white" />
                      ) : (
                        sz
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Structured Details Info Area */}
      <div className="p-4.5 bg-white flex flex-col gap-1.5">
        <div className="flex items-start justify-between">
          <p className="text-[10px] font-display text-[#8C8370] uppercase tracking-wider">{product.category}</p>
          <p className="text-sm font-display font-medium text-[#1A1A1A]">${product.price}</p>
        </div>

        <h3 className="text-sm font-sans font-medium text-[#1A1A1A] group-hover:text-[#8C8370] transition-colors leading-snug line-clamp-1">
          {product.name}
        </h3>

        {/* Color circles */}
        <div className="flex items-center gap-1.5 mt-1.5">
          {product.colors.map((col) => (
            <span
              key={col.name}
              style={{ backgroundColor: col.hex }}
              title={col.name}
              className="w-3 h-3 rounded-full border border-black/10 shadow-[inset_0_1px_2px_rgba(0,0,0,0.15)]"
            />
          ))}
          <span className="text-[9px] font-display text-[#1A1A1A]/40 ml-1">
            {product.colors.length} {product.colors.length === 1 ? "color" : "colors"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
