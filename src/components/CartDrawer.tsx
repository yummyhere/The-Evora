import React, { useState } from 'react';
import { X, Trash2, ShieldCheck, Gift, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface CartDrawerProps {
  key?: string;
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (idx: number, newQty: number) => void;
  onRemoveItem: (idx: number) => void;
  onTriggerCheckout: (giftMessage: string, isWrapped: boolean) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onTriggerCheckout
}: CartDrawerProps) {
  const [includeGiftWrap, setIncludeGiftWrap] = useState(false);
  const [giftNote, setGiftNote] = useState('');

  const shippingLimit = 250;
  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const giftWrapPremium = includeGiftWrap ? 15 : 0;
  const isFreeShippingAvailable = cartSubtotal >= shippingLimit;
  const shippingCharge = isFreeShippingAvailable || cartSubtotal === 0 ? 0 : 25;
  const cartGrandTotal = cartSubtotal + shippingCharge + giftWrapPremium;

  const freeShippingProgress = Math.min((cartSubtotal / shippingLimit) * 100, 100);
  const deficitToFreeShipping = shippingLimit - cartSubtotal;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#000000]/35 backdrop-blur-xs z-40"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 180 }}
            className="fixed inset-y-0 right-0 w-[95%] max-w-[440px] bg-[#FAF8F5] shadow-2xl z-50 flex flex-col justify-between overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#000000]/05 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-serif uppercase tracking-[0.2em] font-medium text-black">
                  Your Shopping Bag
                </span>
                <span className="text-xs font-display text-[#8C8370] bg-[#F3EFEA] px-2.5 py-1 rounded-full">
                  {cart.length} {cart.length === 1 ? 'look' : 'looks'}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 hover:opacity-75 transition-opacity"
                aria-label="Close Bag Drawer"
              >
                <X className="w-5 h-5 text-black" />
              </button>
            </div>

            {/* Free Shipping Progress Slider */}
            {cartSubtotal > 0 && (
              <div className="bg-[#1A1A1A] p-4.5 text-[#FAF8F5] text-[10.5px] uppercase font-display tracking-widest relative">
                {isFreeShippingAvailable ? (
                  <span className="flex items-center gap-2 font-medium">
                    ✨ Complimentary express shipping applied to checkout
                  </span>
                ) : (
                  <span className="text-[#EBE3D5]">
                    Spend <strong className="text-white">${deficitToFreeShipping}</strong> more for complimentary express delivery
                  </span>
                )}
                {/* Visual line tracker */}
                <div className="w-full h-[3px] bg-white/10 mt-3.5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${freeShippingProgress}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="h-full bg-[#DECBB7]"
                  />
                </div>
              </div>
            )}

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              <AnimatePresence initial={false}>
                {cart.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex-col flex items-center justify-center h-80 text-center gap-4 text-[#8C8370]"
                  >
                    <Gift className="w-12 h-12 stroke-[1] opacity-40 text-[#8C8370] animate-pulse" />
                    <div>
                      <h4 className="font-serif italic text-base text-black mb-1">Your bag is empty.</h4>
                      <p className="text-xs font-light max-w-[240px] leading-relaxed">Let Margot suggest the perfect wardrobe ensemble today inside our consultation chat.</p>
                    </div>
                    <button
                      onClick={onClose}
                      className="mt-2 text-xs font-display uppercase tracking-widest text-black hover:underline"
                    >
                      BROWSE ALL COLLECTIONS
                    </button>
                  </motion.div>
                ) : (
                  cart.map((item, idx) => (
                    <motion.div
                      key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.name}`}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16, height: 0, marginTop: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 }}
                      transition={{ type: 'spring', damping: 24, stiffness: 150, delay: idx * 0.06 }}
                      className="flex items-start gap-4 pb-6 border-b border-[#000000]/05 overflow-hidden"
                    >
                      {/* Product thumbnail */}
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-20 sm:w-20 sm:h-24 object-cover object-center bg-[#F3EFEA] rounded-lg"
                      />

                      {/* Configurations description */}
                      <div className="flex-1 min-w-0 flex flex-col gap-1">
                        <h4 className="text-[13px] font-sans font-medium text-black leading-snug truncate">
                          {item.product.name}
                        </h4>

                        <div className="flex flex-wrap items-center gap-2 mt-0.5 text-[10px] font-display uppercase tracking-wider text-black/45">
                          <span>Size: {item.selectedSize}</span>
                          <span className="w-[3px] h-[3px] rounded-full bg-black/20" />
                          <div className="flex items-center gap-1">
                            <span>{item.selectedColor.name}</span>
                            <span
                              style={{ backgroundColor: item.selectedColor.hex }}
                              className="w-2.5 h-2.5 rounded-full border border-black/10"
                            />
                          </div>
                        </div>

                        {/* Adjust numbers */}
                        <div className="flex items-center gap-3 mt-3">
                          <div className="flex items-center border border-black/15 rounded-lg overflow-hidden bg-white">
                            <button
                              onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                              className="px-2.5 py-1 text-xs hover:bg-[#F3EFEA] transition-colors"
                              aria-label="Decrease quantity"
                            >
                              -
                            </button>
                            <span className="px-3 py-1 text-xs font-display font-medium text-black">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                              className="px-2.5 py-1 text-xs hover:bg-[#F3EFEA] transition-colors"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>

                          <button
                            onClick={() => onRemoveItem(idx)}
                            className="p-1.5 hover:text-red-500 hover:bg-neutral-100 rounded-lg text-black/40 transition-all"
                            title="Remove Look"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Total Price Column */}
                      <div className="text-right">
                        <p className="text-sm font-display font-medium text-black">
                          ${item.product.price * item.quantity}
                        </p>
                        {item.quantity > 1 && (
                          <span className="text-[9px] font-display text-black/30">
                            (${item.product.price} each)
                          </span>
                        )}
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Optional Gift Wrapping / Totals Summary */}
            {cart.length > 0 && (
              <div className="border-t border-[#000000]/05 p-6 bg-white flex flex-col gap-4">
                {/* Custom Gift Wrapping Module */}
                <div className="p-4 bg-[#FAF8F5] border border-black/5 rounded-xl">
                  <label className="flex items-start gap-3.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeGiftWrap}
                      onChange={(e) => setIncludeGiftWrap(e.target.checked)}
                      className="mt-0.5 rounded border-black/10 text-[#1A1A1A] focus:ring-black"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase font-display tracking-widest font-medium text-black flex items-center gap-1.5">
                          <Gift className="w-4 h-4 text-[#8C8370]" /> Premium Calligraphy Wrapper
                        </span>
                        <span className="text-xs font-display text-[#8C8370] font-medium">+$15</span>
                      </div>
                      <p className="text-[10px] text-black/50 font-light mt-1 font-serif leading-relaxed">
                        Handwrapped inside luxury linen-embossed packaging cards, closed with real wax stamp and an optional handwritten custom message.
                      </p>
                    </div>
                  </label>

                  <AnimatePresence>
                    {includeGiftWrap && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden mt-3"
                      >
                        <textarea
                          placeholder="Type your handwritten note (e.g., 'Merry Christmas, with love, Arthur...')"
                          value={giftNote}
                          onChange={(e) => setGiftNote(e.target.value)}
                          maxLength={150}
                          className="w-full text-xs font-serif font-light leading-relaxed p-3 border border-black/10 bg-white rounded-lg outline-none placeholder-neutral-400 focus:border-[#1A1A1A] transition-colors"
                          rows={2.5}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Subtotals breakdowns */}
                <div className="flex flex-col gap-2.5 text-xs font-display uppercase tracking-widest text-[#1A1A1A]/70">
                  <div className="flex items-center justify-between">
                    <span>Look Subtotal</span>
                    <span className="font-semibold text-black">${cartSubtotal}</span>
                  </div>

                  {includeGiftWrap && (
                    <div className="flex items-center justify-between text-[#8C8370]">
                      <span>Calligraphy Wrapping</span>
                      <span>+$15</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span>Express Shipping Courier</span>
                    {shippingCharge === 0 ? (
                      <span className="text-emerald-600 font-semibold uppercase">FREE</span>
                    ) : (
                      <span className="font-semibold text-black">${shippingCharge}</span>
                    )}
                  </div>

                  <div className="border-t border-[#000000]/05 my-1.5" />

                  <div className="flex items-center justify-between text-[#1A1A1A] text-sm tracking-[0.2em] font-medium">
                    <span>GRAND TOTAL</span>
                    <span className="text-base font-bold">${cartGrandTotal}</span>
                  </div>
                </div>

                {/* Interactive Checkout Stepper CTA */}
                <button
                  onClick={() => onTriggerCheckout(giftNote, includeGiftWrap)}
                  className="w-full py-4.5 bg-[#1A1A1A] hover:bg-[#1A1A1A]/90 text-[#FAF8F5] text-xs font-display uppercase tracking-widest rounded-full flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl mt-2 select-none"
                >
                  Confirm and Checkout <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-2 text-[10px] text-[#8C8370] font-display uppercase tracking-widest mt-1">
                  <ShieldCheck className="w-4 h-4 text-[#8C8370]" /> Secure SSL Verified Payment
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
