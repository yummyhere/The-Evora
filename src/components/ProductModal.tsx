import React, { useState } from 'react';
import { X, Heart, ShoppingBag, Truck, Info, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface ProductModalProps {
  key?: string;
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: { name: string; hex: string }, coords?: { clientX: number; clientY: number }) => void;
  isSaved: boolean;
  onToggleSave: (productId: string) => void;
}

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
  isSaved,
  onToggleSave
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeAccordion, setActiveAccordion] = useState<string | null>('materials');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    onAddToCart(product, selectedSize, selectedColor, { clientX: e.clientX, clientY: e.clientY });
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const toggleAccordion = (section: string) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4">
      {/* Dark blur backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#000000]/60 backdrop-blur-sm"
      />

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ type: 'spring', damping: 25, stiffness: 150 }}
        className="relative bg-[#FAF8F5] w-full h-full sm:h-auto sm:max-h-[95vh] sm:max-w-5xl rounded-none sm:rounded-2xl shadow-2xl overflow-y-auto overflow-x-hidden flex flex-col md:flex-row z-10"
      >
        {/* Absolute Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-40 p-2 bg-[#FAF8F5]/85 backdrop-blur-md rounded-full border border-black/5 hover:bg-white text-black transition-all shadow-sm"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Grid: Images Lookbook */}
        <div className="w-full md:w-1/2 flex flex-col bg-[#F3EFEA]">
          <div className="relative aspect-[3/4] overflow-hidden flex-1 max-h-[75vh] md:max-h-none">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImageIdx}
                src={product.images[activeImageIdx]}
                alt={product.name}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45 }}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </AnimatePresence>

            {/* Indicator Thumbnails overlay */}
            <div className="absolute bottom-6 left-6 flex gap-2 z-10">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative w-14 h-18 rounded overflow-hidden border-2 bg-white transition-colors ${
                    activeImageIdx === idx ? 'border-[#1A1A1A]' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Grid: Configuration */}
        <div className="w-full md:w-1/2 p-6 sm:p-10 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] uppercase font-display tracking-[0.2em] text-[#8C8370]">
                {product.category}
              </span>
              <button
                onClick={() => onToggleSave(product.id)}
                className="text-xs uppercase font-display tracking-wider hover:opacity-75 transition-opacity flex items-center gap-1.5 text-[#1A1A1A]"
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
                {isSaved ? 'Saved in lookbook' : 'Save to wishlist'}
              </button>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#1A1A1A] tracking-wider mb-2 leading-tight">
              {product.name}
            </h2>

            <p className="text-xl font-display font-medium text-[#1A1A1A] mb-6">
              ${product.price}
            </p>

            <p className="text-sm font-light text-[#1A1A1A]/80 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Colors Grid Selection */}
            <div className="mb-6">
              <p className="text-[10px] uppercase font-display tracking-[0.2em] text-[#1A1A1A]/50 mb-3">
                Select Shade: {selectedColor.name}
              </p>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => {
                  const isSelected = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                        isSelected ? 'border-[#1A1A1A] scale-110 shadow-sm' : 'border-transparent'
                      }`}
                      title={color.name}
                    >
                      <span
                        style={{ backgroundColor: color.hex }}
                        className="w-5 h-5 rounded-full border border-black/10 shadow-[inner_0_1px_1px_rgba(0,0,0,0.15)] flex items-center justify-center text-white"
                      >
                        {isSelected && <Check className="w-3 h-3 text-white mix-blend-difference" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sizes Grid and Size Guide Trigger */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] uppercase font-display tracking-[0.2em] text-[#1A1A1A]/50">
                  Select Size
                </p>
                <button
                  onClick={() => setShowSizeGuide(true)}
                  className="text-[10px] uppercase font-display tracking-widest text-[#8D7F61] hover:underline"
                >
                  Sizing Guide
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-11 border text-sm font-display tracking-widest rounded-lg flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-[#1A1A1A] border-[#1A1A1A] text-[#FAF8F5]'
                          : 'border-[#1A1A1A]/10 hover:border-[#1A1A1A] hover:bg-white text-black'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Buy Buttons */}
            <button
              onClick={(e) => handleAdd(e)}
              className={`w-full py-4.5 rounded-full flex items-center justify-center gap-2.5 text-xs font-display uppercase tracking-widest select-none transition-colors shadow-lg cursor-pointer ${
                isAdded
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-[#1A1A1A] hover:bg-[#1A1A1A]/90 text-[#FAF8F5]'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4" /> Added to your Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Add to Shopping Bag
                </>
              )}
            </button>
          </div>

          {/* Accordion List (Material details, care information, etc) */}
          <div className="mt-8 border-t border-[#000000]/05 pt-6">
            {/* Sourcing Section */}
            <div className="border-b border-[#000000]/05">
              <button
                onClick={() => toggleAccordion('materials')}
                className="w-full py-4 flex items-center justify-between text-left text-xs uppercase font-display tracking-[0.15em] text-[#1A1A1A]/80 hover:text-black transition-colors"
              >
                <span>Fabric Composition & Sourcing</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeAccordion === 'materials' ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {activeAccordion === 'materials' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <ul className="pb-4 list-disc pl-4 text-xs font-light text-black/70 space-y-1.5 leading-relaxed font-serif">
                      {product.details.map((det, i) => (
                        <li key={i}>{det}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Care Guide Section */}
            <div className="border-b border-[#000000]/05">
              <button
                onClick={() => toggleAccordion('care')}
                className="w-full py-4 flex items-center justify-between text-left text-xs uppercase font-display tracking-[0.15em] text-[#1A1A1A]/80 hover:text-black transition-colors"
                aria-controls="modal-care"
              >
                <span>Bespoke Care Reference</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeAccordion === 'care' ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {activeAccordion === 'care' && (
                  <motion.div
                    id="modal-care"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <ul className="pb-4 list-disc pl-4 text-xs font-light text-black/70 space-y-1.5 leading-relaxed font-serif">
                      {product.care.map((cr, i) => (
                        <li key={i}>{cr}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Shipping Policy and Speed */}
            <div className="flex items-center gap-3.5 mt-6 p-4 bg-[#FAF8F5] border border-[#000000]/05 rounded-xl text-xs text-[#8C8370] leading-relaxed">
              <Truck className="w-5 h-5 flex-shrink-0 text-[#8C8370]" />
              <p>
                <strong>Express Courier:</strong> Dispatches within 24 hours. Enjoy custom branded linen packaging and full tracking codes sent beautifully to your checkout page.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Embedded Sizing Guide Modal overlay */}
      <AnimatePresence>
        {showSizeGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSizeGuide(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative p-8 bg-[#FAF8F5] max-w-md w-full rounded-2xl z-10 shadow-2xl"
            >
              <button
                onClick={() => setShowSizeGuide(false)}
                className="absolute top-4 right-4 p-1.5 hover:opacity-60 transition-opacity"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-xl font-serif text-[#1A1A1A] tracking-wider mb-4 border-b pb-2">The Evora Size Standards</h3>
              <p className="text-xs mb-6 text-black/60 font-light leading-relaxed">Our cuts run true-to-fit with a slightly fluid, loose-fitting editorial drape. Choose your standard size.</p>
              <table className="w-full text-left text-xs text-[#1A1A1A] font-display">
                <thead>
                  <tr className="border-b uppercase tracking-widest text-[#1A1A1A]/40 text-[9px] h-8">
                    <th>Label</th>
                    <th>To Fit Bust</th>
                    <th>To Fit Waist</th>
                    <th>To Fit Hip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 leading-relaxed font-light">
                  <tr className="h-10"><td>XS (0-2)</td><td>80-84 cm</td><td>61-65 cm</td><td>86-90 cm</td></tr>
                  <tr className="h-10"><td>S (4-6)</td><td>85-89 cm</td><td>66-70 cm</td><td>91-95 cm</td></tr>
                  <tr className="h-10"><td>M (8-10)</td><td>90-94 cm</td><td>71-75 cm</td><td>96-100 cm</td></tr>
                  <tr className="h-10"><td>L (12-14)</td><td>95-100 cm</td><td>76-81 cm</td><td>101-106 cm</td></tr>
                  <tr className="h-10"><td>XL (16)</td><td>101-106 cm</td><td>82-87 cm</td><td>107-112 cm</td></tr>
                </tbody>
              </table>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
