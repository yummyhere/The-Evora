import React, { useState } from 'react';
import { X, Search, ShoppingBag, Truck, Calendar, MapPin, ClipboardList, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Order } from '../types';

interface OrderTrackerProps {
  key?: string;
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
}

export default function OrderTracker({ isOpen, onClose, orders }: OrderTrackerProps) {
  const [searchID, setSearchID] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(orders[0] || null);
  const [errorText, setErrorText] = useState('');

  const executeSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (!searchID.trim()) return;

    const matched = orders.find((o) => o.id.toLowerCase() === searchID.trim().toLowerCase());
    if (matched) {
      setSelectedOrder(matched);
    } else {
      setErrorText('We could not locate this transaction code. Please ensure the code looks like "LVR-123456" and matches your order receipt.');
    }
  };

  const steps = [
    { label: 'Crafting Shipment', desc: 'Boutique artisans select, steam and assemble your customized textiles in Como Studio.' },
    { label: 'Curated Packaging', desc: 'Handwrapped inside linen boxes, closed with traditional wax stamps and calligraphy greetings.' },
    { label: 'Dispatched', desc: 'Transferred safely to our premium courier partner, DHL Express Luxury.' },
    { label: 'Arrived', desc: 'Delivered directly to your secure doorstep in pristine condition.' }
  ];

  const getActiveStepIndex = (status: Order['status']) => {
    if (status === 'Crafting Shipment') return 0;
    if (status === 'Curated Packaging') return 1;
    if (status === 'Dispatched') return 2;
    return 3;
  };

  const activeIndex = selectedOrder ? getActiveStepIndex(selectedOrder.status) : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs z-40"
          />

          {/* Drawer Wrapper */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 185 }}
            className="fixed inset-y-0 right-0 w-[95%] max-w-[460px] bg-[#FAF8F5] shadow-2xl z-50 flex flex-col justify-between overflow-hidden text-[#1A1A1A]"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#000000]/05 flex items-center justify-between">
              <span className="text-sm font-serif uppercase tracking-[0.2em] font-medium text-black flex items-center gap-2">
                <ClipboardList className="w-4.5 h-4.5 text-[#8C8370]" /> Order Depot
              </span>
              <button
                onClick={onClose}
                className="p-1 hover:opacity-75 transition-opacity"
                aria-label="Close Depot"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main tracking space */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8">
              {/* Search area bar */}
              <form onSubmit={executeSearch} className="flex flex-col gap-2">
                <label htmlFor="depot-search" className="text-[9px] uppercase font-display tracking-widest text-black/50">TRACK COURIER SHIPMENT</label>
                <div className="flex items-center gap-2 bg-[#F3EFEA] border border-black/5 rounded-xl px-4.5 py-1.5 focus-within:border-[#1A1A1A] transition-colors">
                  <input
                    id="depot-search"
                    type="text"
                    placeholder="e.g. LVR-518293"
                    value={searchID}
                    onChange={(e) => setSearchID(e.target.value)}
                    className="w-full bg-transparent border-none text-xs outline-none py-3 placeholder-neutral-400 font-light"
                  />
                  <button type="submit" className="p-2 bg-[#1A1A1A] text-white rounded-lg hover:opacity-90 transition-opacity cursor-pointer">
                    <Search className="w-3.5 h-3.5" />
                  </button>
                </div>
                {errorText && (
                  <p className="text-[10px] text-red-600 font-light leading-relaxed mt-1 font-serif">{errorText}</p>
                )}
              </form>

              {/* Historic Orders quick select list */}
              {orders.length > 0 && (
                <div>
                  <h4 className="text-[9px] uppercase font-display tracking-widest text-[#1A1A1A]/40 mb-3.5">HISTORICAL TRANSACTIONS ({orders.length})</h4>
                  <div className="flex gap-2.5 overflow-x-auto pb-1.5 min-h-[50px]">
                    {orders.map((ord) => (
                      <button
                        key={ord.id}
                        onClick={() => setSelectedOrder(ord)}
                        className={`flex-shrink-0 border px-3.5 py-4.5 rounded-xl text-left bg-white transition-all shadow-xs hover:border-[#1A1A1A] ${
                          selectedOrder?.id === ord.id ? 'border-[#1A1A1A] ring-1 ring-black/5' : 'border-black/5'
                        }`}
                      >
                        <p className="text-[10.5px] font-display font-medium text-black">{ord.id}</p>
                        <div className="flex items-center gap-1.5 mt-1.5 text-[8px] font-display text-[#8C8370] uppercase tracking-wider">
                          <span>{ord.date}</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-[7.5px] text-stone-500 font-medium">{ord.status}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Selected Order Roadmap Details */}
              <AnimatePresence mode="wait">
                {selectedOrder ? (
                  <motion.div
                    key={selectedOrder.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="flex flex-col gap-6"
                  >
                    <div className="border-b border-[#000000]/05 pb-5 leading-normal">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-display uppercase text-[#8C8370] tracking-widest">Active Roadmap</span>
                        <span className="text-[11px] font-display font-bold text-[#1A1A1A]">${selectedOrder.total}</span>
                      </div>
                      <h3 className="text-xl font-serif text-[#1A1A1A] tracking-wider mb-2">{selectedOrder.id}</h3>
                      <div className="flex items-center gap-4 text-[10px] font-display text-black/50 uppercase tracking-widest">
                        <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#8C8370]" /> Ordered: {selectedOrder.date}</span>
                      </div>
                    </div>

                    {/* Timeline roadmap visual builder */}
                    <div className="flex flex-col pl-4">
                      {steps.map((stepNode, index) => {
                        const isCompleted = index < activeIndex;
                        const isActive = index === activeIndex;

                        return (
                          <div key={index} className="relative flex gap-6 pb-8 last:pb-0 select-none">
                            {/* Line connecting nodes */}
                            {index < steps.length - 1 && (
                              <div
                                className={`absolute left-4 top-8 w-[1.5px] h-[calc(100%-8px)] ${
                                  index < activeIndex ? 'bg-emerald-600' : 'bg-black/10'
                                }`}
                              />
                            )}

                            {/* Node symbol */}
                            <div className="relative z-10">
                              {isCompleted ? (
                                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 border border-emerald-300">
                                  <Check className="w-4.5 h-4.5" />
                                </div>
                              ) : isActive ? (
                                <div className="w-8 h-8 rounded-full bg-[#1A1A1A] flex items-center justify-center text-[#FAF8F5] border border-[#1A1A1A] shadow-md">
                                  <Truck className="w-4 h-4 animate-bounce" />
                                </div>
                              ) : (
                                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1A1A1A]/35 border border-black/15">
                                  <div className="w-2.5 h-2.5 rounded-full bg-stone-300" />
                                </div>
                              )}
                            </div>

                            {/* Node descriptive text */}
                            <div className="flex-1 mt-0.5 leading-snug">
                              <h5 className={`text-xs uppercase font-display tracking-widest font-semibold ${isActive ? 'text-black' : isCompleted ? 'text-neutral-600' : 'text-stone-400'}`}>
                                {stepNode.label}
                              </h5>
                              <p className="text-[10.5px] font-light text-black/60 font-serif leading-relaxed mt-1">
                                {stepNode.desc}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Courier and products lists in shipment */}
                    <div className="bg-[#F3EFEA] border border-black/5 rounded-2xl p-5.5 text-xs text-black/80 font-serif leading-relaxed mt-2 shadow-sm flex flex-col gap-3">
                      <div className="flex items-start gap-3 border-b border-black/5 pb-3">
                        <MapPin className="w-5 h-5 text-[#8C8370] flex-shrink-0" />
                        <div>
                          <p className="font-display font-semibold text-[10px] tracking-widest uppercase text-black">Curated Destination</p>
                          <p className="text-black/65 mt-1 leading-relaxed text-[10.5px]">
                            {selectedOrder.shippingAddress.fullName}<br />
                            {selectedOrder.shippingAddress.address}, {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.zipCode}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 mt-1">
                        <p className="font-display font-semibold text-[10px] tracking-widest uppercase text-black">Lookbox items listed:</p>
                        {selectedOrder.items.map((it, i) => (
                          <div key={i} className="flex justify-between text-[11px] font-sans text-neutral-800">
                            <span className="truncate max-w-[280px]">{it.product.name} ({it.selectedSize}) x{it.quantity}</span>
                            <span className="font-display font-medium text-black">${it.product.price * it.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-80 text-center gap-4 text-[#8C8370]"
                  >
                    <ShoppingBag className="w-12 h-12 stroke-[1] opacity-40 animate-pulse text-[#8C8370]" />
                    <div>
                      <h4 className="font-serif italic text-base text-black mb-1">No Active Orders found.</h4>
                      <p className="text-xs font-light max-w-[240px] leading-relaxed">Enter an order receipt ID code above or place an order through our curated bag checkout.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom disclaimer footer */}
            <div className="p-6 border-t border-[#000000]/05 text-center text-[10px] font-display text-[#8C8370] uppercase tracking-widest font-light">
              NEED HELP? CONTACT COURIER AT CARE@The Evora.CO
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
