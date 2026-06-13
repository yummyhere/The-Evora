import React, { useState } from 'react';
import { X, CreditCard, ChevronLeft, ShieldCheck, ShoppingBag, Loader, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, Order } from '../types';

interface CheckoutModalProps {
  key?: string;
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  giftNote: string;
  isGiftWrapped: boolean;
  onPlaceOrder: (newOrder: Order) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  giftNote,
  isGiftWrapped,
  onPlaceOrder
}: CheckoutModalProps) {
  // Steps: 'shipping' | 'payment' | 'completed'
  const [step, setStep] = useState<'shipping' | 'payment' | 'completed'>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);

  // Form Fields State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');

  // Payment Form Fields State
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVC, setCardCVC] = useState('');
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // Computed Billing values
  const shippingCharge = cart.reduce((total, item) => total + item.product.price * item.quantity, 0) >= 250 ? 0 : 25;
  const giftWrapCharge = isGiftWrapped ? 15 : 0;
  const subtotalSum = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const totalDueSum = subtotalSum + shippingCharge + giftWrapCharge;

  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  // Auto detect card type based on starting digits
  const getCardBrand = (num: string) => {
    const cleanNum = num.replace(/\D/g, '');
    if (cleanNum.startsWith('4')) return 'Visa';
    if (/^5[1-5]/.test(cleanNum)) return 'Mastercard';
    if (/^3[47]/.test(cleanNum)) return 'Amex';
    return 'Couture Card';
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'shipping') {
      if (!fullName || !email || !address || !city || !zipCode) return;
      setStep('payment');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !cardHolder || !cardExpiry || !cardCVC) return;

    setIsProcessing(true);
    setTimeout(() => {
      // Create Order Invoice
      const orderInvoice: Order = {
        id: `LVR-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        items: [...cart],
        total: totalDueSum,
        shippingAddress: { fullName, email, address, city, zipCode },
        cardInfo: {
          number: `•••• •••• •••• ${cardNumber.slice(-4) || '9241'}`,
          holder: cardHolder.toUpperCase()
        },
        status: 'Crafting Shipment'
      };

      setCompletedOrder(orderInvoice);
      onPlaceOrder(orderInvoice);
      setIsProcessing(false);
      setStep('completed');
    }, 2500); // Premium billing authorization speed
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 overflow-y-auto overflow-x-hidden">
          {/* Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={step !== 'completed' ? onClose : undefined}
            className="fixed inset-0 bg-[#000000]/65 backdrop-blur-sm"
          />

          {/* Checkout Frame container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 150 }}
            className="relative bg-[#FAF8F5] w-full h-full sm:h-auto sm:max-h-[95vh] sm:max-w-4xl rounded-none sm:rounded-2xl shadow-2xl overflow-y-auto grid grid-cols-1 lg:grid-cols-12 z-10 text-[#1A1A1A]"
          >
            {/* Close Button Pin */}
            {step !== 'completed' && (
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-white rounded-full border border-black/5 hover:opacity-75 transition-opacity z-20"
                aria-label="Cancel Checkout"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {/* Left Side: Dynamic stepped form fields (7/12 layout) */}
            <div className={`p-6 sm:p-10 ${step === 'completed' ? 'lg:col-span-12' : 'lg:col-span-7'} flex flex-col justify-between`}>
              {/* Steppers progress indicators */}
              {step !== 'completed' && (
                <div className="flex items-center gap-3.5 mb-8 text-[10px] font-display uppercase tracking-widest text-[#1A1A1A]/40 font-medium">
                  <span className={step === 'shipping' ? 'text-[#1A1A1A] font-semibold' : 'text-[#8C8370]'}>1. SHIPPING DETAIL</span>
                  <div className="h-[1px] w-6 bg-black/10" />
                  <span className={step === 'payment' ? 'text-[#1A1A1A] font-semibold' : ''}>2. SECURE PAYMENT</span>
                </div>
              )}

              {/* Form Areas inside step selector */}
              <AnimatePresence mode="wait">
                {step === 'shipping' && (
                  <motion.form
                    key="shipping-form"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    onSubmit={handleNextStep}
                    className="flex flex-col gap-4.5"
                  >
                    <div>
                      <h2 className="text-xl sm:text-2xl font-serif text-[#1A1A1A] tracking-wider mb-2">Delivery Address</h2>
                      <p className="text-xs text-black/50 font-light leading-relaxed">Where shall we send your curated Leovra packaging?</p>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="full-name" className="text-[9px] uppercase font-display tracking-widest text-[#1A1A1A]/50">Full Recipient Name</label>
                      <input
                        id="full-name"
                        required
                        type="text"
                        placeholder="Arthur Pendragon"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full text-xs font-light p-3.5 border border-black/10 bg-white rounded-xl focus:border-black outline-none transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-[9px] uppercase font-display tracking-widest text-[#1A1A1A]/50">Email Address (For tracking alerts)</label>
                      <input
                        id="email"
                        required
                        type="email"
                        placeholder="arthur@pendragon.co"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full text-xs font-light p-3.5 border border-black/10 bg-white rounded-xl focus:border-black outline-none transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="address" className="text-[9px] uppercase font-display tracking-widest text-[#1A1A1A]/50">Street Address</label>
                      <input
                        id="address"
                        required
                        type="text"
                        placeholder="742 Camelot Court, Room 5"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full text-xs font-light p-3.5 border border-black/10 bg-white rounded-xl focus:border-black outline-none transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="city" className="text-[9px] uppercase font-display tracking-widest text-[#1A1A1A]/50">City Name</label>
                        <input
                          id="city"
                          required
                          type="text"
                          placeholder="Excalibur City"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full text-xs font-light p-3.5 border border-black/10 bg-white rounded-xl focus:border-black outline-none transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="zip" className="text-[9px] uppercase font-display tracking-widest text-[#1A1A1A]/50">Postal ZIP Code</label>
                        <input
                          id="zip"
                          required
                          type="text"
                          placeholder="92135"
                          value={zipCode}
                          onChange={(e) => setZipCode(e.target.value)}
                          className="w-full text-xs font-light p-3.5 border border-black/10 bg-white rounded-xl focus:border-black outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#1A1A1A] hover:bg-black text-white text-xs font-display uppercase tracking-widest rounded-full mt-6 flex items-center justify-center gap-1 cursor-pointer transition-colors"
                    >
                      Continue to Secure Payment <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.form>
                )}

                {step === 'payment' && (
                  <motion.form
                    key="payment-form"
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    onSubmit={handlePlaceOrder}
                    className="flex flex-col gap-4.5"
                  >
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setStep('shipping')}
                        className="p-1 hover:bg-black/5 rounded-full text-neutral-400 hover:text-black transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-serif text-[#1A1A1A] tracking-wider mb-0.5">Payment Details</h2>
                        <p className="text-[10px] text-black/50 font-light font-display uppercase tracking-widest">SSL Encrypted Transaction</p>
                      </div>
                    </div>

                    {/* Interactive 3D credit card visual viewport */}
                    <div className="my-2.5 flex justify-center">
                      <div className="w-full max-w-[340px] h-48 [perspective:1000px] select-none">
                        <motion.div
                          animate={{ rotateY: isCardFlipped ? 180 : 0 }}
                          transition={{ duration: 0.6 }}
                          className="relative w-full h-full [transform-style:preserve-3d] shadow-xl rounded-2xl cursor-pointer"
                        >
                          {/* Face side FRONT of Card mockup */}
                          <div className="absolute inset-0 bg-[#2D2A26] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-900 to-[#181512] rounded-2xl p-5 text-white flex flex-col justify-between [backface-visibility:hidden] border border-white/10">
                            <div className="flex items-start justify-between">
                              <div className="flex flex-col">
                                <span className="text-[7.5px] uppercase font-display tracking-[0.3em] text-[#DECBB7]/80">THE The Evora BRAND CARD</span>
                                <div className="w-8 h-6 bg-[#C59B76]/15 border border-[#C59B76]/40 rounded mt-1.5 flex items-center justify-center">
                                  {/* Chip lines */}
                                  <div className="w-5 h-3.5 border-r border-[#C59B76]/50 rounded-sm" />
                                </div>
                              </div>
                              <span className="font-serif italic text-base tracking-widest text-[#DECBB7]">{getCardBrand(cardNumber)}</span>
                            </div>

                            <p className="text-[#FAF8F5] font-display text-base tracking-[0.2em] font-light mt-4">
                              {cardNumber
                                ? cardNumber.replace(/(\d{4})/g, '$1 ').trim().slice(0, 19)
                                : '•••• •••• •••• ••••'}
                            </p>

                            <div className="flex items-center justify-between mt-3 text-[#FAF8F5]/60 text-[8.5px] font-display uppercase tracking-wider">
                              <div className="flex flex-col">
                                <span className="text-[6px] text-white/35">CARD HOLDER</span>
                                <span className="text-white tracking-widest truncate max-w-[150px]">{cardHolder.toUpperCase() || 'ARTHUR PENDRAGON'}</span>
                              </div>
                              <div className="flex flex-col text-right">
                                <span className="text-[6px] text-white/35">EXPIRES</span>
                                <span className="text-white tracking-widest">{cardExpiry || '12/28'}</span>
                              </div>
                            </div>
                          </div>

                          {/* Flip side BACK of Card mockup */}
                          <div className="absolute inset-0 bg-neutral-900 rounded-2xl text-white flex flex-col justify-between py-5 [backface-visibility:hidden] [transform:rotateY(180deg)] border border-white/10 shadow-lg">
                            <div className="w-full h-10 bg-black mt-2" />
                            <div className="px-5">
                              <p className="text-[6px] text-white/40 font-display tracking-widest">AUTHORIZED SIGNATURE</p>
                              <div className="flex items-center gap-2 mt-1">
                                <div className="flex-1 h-7.5 bg-neutral-200/20 backdrop-blur-md rounded flex items-center justify-end px-3 font-serif italic text-neutral-400 select-none pointer-events-none pr-12 text-[10px]">
                                  L e v o r a
                                </div>
                                <div className="w-12 h-7.5 bg-white text-black text-xs font-display font-medium rounded flex items-center justify-center">
                                  {cardCVC || '•••'}
                                </div>
                              </div>
                            </div>
                            <div className="px-5 flex items-end justify-between text-[6px] text-[#DECBB7]/45 font-display tracking-widest">
                              <span>COUTURE HOUSE INC.</span>
                              <span>SECURITY STRIPE</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </div>

                    {/* Numeric Input fields */}
                    <div className="flex flex-col gap-1.5 mt-2">
                      <label htmlFor="card-num" className="text-[9px] uppercase font-display tracking-widest text-[#1A1A1A]/50">Card Number</label>
                      <input
                        id="card-num"
                        required
                        type="text"
                        placeholder="4242 9235 6321 4213"
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '');
                          setCardNumber(val);
                        }}
                        className="w-full text-xs font-light p-3.5 border border-black/10 bg-white rounded-xl focus:border-black outline-none transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="card-hold" className="text-[9px] uppercase font-display tracking-widest text-[#1A1A1A]/50">Cardholder Name</label>
                      <input
                        id="card-hold"
                        required
                        type="text"
                        placeholder="Arthur Pendragon"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        className="w-full text-xs font-light p-3.5 border border-black/10 bg-white rounded-xl focus:border-black outline-none transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="card-exp" className="text-[9px] uppercase font-display tracking-widest text-[#1A1A1A]/50">Expiry Date</label>
                        <input
                          id="card-exp"
                          required
                          type="text"
                          placeholder="MM/YY"
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full text-xs font-light p-3.5 border border-black/10 bg-white rounded-xl focus:border-black outline-none transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="card-cvc" className="text-[9px] uppercase font-display tracking-widest text-[#1A1A1A]/50">CVC Code</label>
                        <input
                          id="card-cvc"
                          required
                          type="text"
                          placeholder="•••"
                          maxLength={3}
                          value={cardCVC}
                          onFocus={() => setIsCardFlipped(true)}
                          onBlur={() => setIsCardFlipped(false)}
                          onChange={(e) => setCardCVC(e.target.value.replace(/\D/g, ''))}
                          className="w-full text-xs font-light p-3.5 border border-black/10 bg-white rounded-xl focus:border-black outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full py-4.5 bg-[#1F1F1F] hover:bg-black text-white text-xs font-display uppercase tracking-widest rounded-full mt-4 flex items-center justify-center gap-2.5 transition-all cursor-pointer disabled:opacity-50"
                    >
                      {isProcessing ? (
                        <>
                          <Loader className="w-4 h-4 animate-spin text-white" />
                          Authorizing Funds...
                        </>
                      ) : (
                        <>
                          <CreditCard className="w-4 h-4" /> Place Curated Order (${totalDueSum})
                        </>
                      )}
                    </button>
                  </motion.form>
                )}

                {step === 'completed' && completedOrder && (
                  <motion.div
                    key="completed-checkout"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10 px-4 sm:px-12 flex flex-col items-center gap-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-2">
                      <ShieldCheck className="w-10 h-10" />
                    </div>

                    <div>
                      <span className="text-[9px] uppercase font-display tracking-[0.3em] text-[#8C8370]">ORDER SUCCESSFULLY ENGRAVED</span>
                      <h2 className="text-3xl sm:text-4xl font-serif text-[#1A1A1A] tracking-wider mt-1.5 mb-2">Thank you, {fullName}</h2>
                      <p className="text-xs text-black/50 font-light mt-1 max-w-sm mx-auto leading-relaxed">
                        Your luxury shipment is registered under transaction record <strong className="font-display font-medium text-black">{completedOrder.id}</strong>. A courier dispatch notification is being processed.
                      </p>
                    </div>

                    {/* Order summary invoice */}
                    <div className="w-full max-w-md bg-[#F3EFEA] border border-black/5 rounded-2xl p-6 text-left font-serif text-xs leading-relaxed text-[#1A1A1A]/80 shadow-md">
                      <div className="flex justify-between items-center border-b border-black/5 pb-3 mb-4.5 uppercase font-display text-[9px] tracking-widest text-[#1A1A1A]/40">
                        <span>Invoice Summary</span>
                        <span>{completedOrder.date}</span>
                      </div>

                      <div className="flex flex-col gap-3 mb-4.5 border-b border-black/5 pb-4">
                        {completedOrder.items.map((it, i) => (
                          <div key={i} className="flex justify-between items-start gap-4">
                            <span className="font-sans text-neutral-800 flex-1 min-w-0 font-medium text-[11px] truncate">
                              {it.product.name} ({it.selectedSize} / {it.selectedColor.name}) x {it.quantity}
                            </span>
                            <span className="font-display text-[11px] font-medium text-black flex-shrink-0">
                              ${it.product.price * it.quantity}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-col gap-2 border-b border-black/5 pb-4 text-[10px] font-display uppercase tracking-widest text-[#1A1A1A]/60">
                        {isGiftWrapped && (
                          <div className="flex justify-between text-[#8C8370]">
                            <span>Premium Calligraphy Gift Wrap</span>
                            <span>$15</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Express Carrier Delivery</span>
                          <span>{shippingCharge === 0 ? 'FREE' : `$${shippingCharge}`}</span>
                        </div>
                        <div className="flex justify-between text-[#1A1A1A] font-semibold text-xs pt-1.5">
                          <span>GRAND FUND TOTAL AUTHORIZED</span>
                          <span className="text-sm font-bold">${completedOrder.total}</span>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-col gap-2 text-[10px] font-display text-[#8C8370] leading-relaxed">
                        <p><strong>Courier destination:</strong> {completedOrder.shippingAddress.address}, {completedOrder.shippingAddress.city}, {completedOrder.shippingAddress.zipCode}</p>
                        <p><strong>Payment Account:</strong> {completedOrder.cardInfo.number} | Holder: {completedOrder.cardInfo.holder}</p>
                      </div>
                    </div>

                    <button
                      onClick={onClose}
                      className="px-10 py-4 bg-[#1A1A1A] hover:bg-black text-[#FAF8F5] text-xs font-display uppercase tracking-[0.2em] rounded-full transition-all flex items-center gap-1 mt-4 shadow-md select-none cursor-pointer"
                    >
                      Return to Storefront <ShoppingBag className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Side: Order Summary list during billing steps (5/12 layout) */}
            {step !== 'completed' && (
              <div className="lg:col-span-5 bg-[#F3EFEA] p-6 sm:p-10 border-t lg:border-t-0 lg:border-l border-black/5 flex flex-col justify-between max-h-[40vh] lg:max-h-none overflow-y-auto">
                <div>
                  <h3 className="text-xs uppercase font-display tracking-[0.2em] text-[#1A1A1A]/40 font-semibold mb-6">CURATED SELECTIONS</h3>
                  <div className="flex flex-col gap-5.5">
                    {cart.map((item, idx) => (
                      <div key={idx} className="flex gap-4.5">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="w-12 h-16 object-cover object-center rounded bg-white shadow-sm flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-center leading-snug">
                          <h4 className="font-sans font-medium text-[11px] text-neutral-800 truncate">{item.product.name}</h4>
                          <span className="text-[9px] font-display uppercase tracking-widest text-[#8C8370] mt-1.5">
                            {item.selectedSize} / {item.selectedColor.name} x {item.quantity}
                          </span>
                        </div>
                        <span className="font-display font-semibold text-xs text-[#1A1A1A] self-center">${item.product.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Gift Wrap summary reference */}
                  {isGiftWrapped && (
                    <div className="mt-6 p-3.5 bg-white border border-[#8C8370]/20 rounded-xl flex items-start gap-2.5 text-xs">
                      <span>🎁</span>
                      <div className="flex-1 min-w-0 text-[10.5px] font-light leading-relaxed">
                        <p className="font-display uppercase font-medium tracking-widest text-[#1A1A1A]">Calligraphy Card Applied</p>
                        {giftNote && <p className="italic font-serif text-black/60 truncate mt-0.5">"{giftNote}"</p>}
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-[#000000]/05 pt-6 mt-12">
                  <div className="flex flex-col gap-2.5 text-xs font-display uppercase tracking-widest text-black/50">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-black font-semibold">${subtotalSum}</span>
                    </div>
                    {isGiftWrapped && (
                      <div className="flex justify-between text-[#8C8370]">
                        <span>Calligraphy Wrapping</span>
                        <span>$15</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Express Courier Shipping</span>
                      <span>{shippingCharge === 0 ? 'FREE' : `$${shippingCharge}`}</span>
                    </div>
                    <div className="border-t border-[#000000]/05 my-2" />
                    <div className="flex justify-between text-black font-medium tracking-[0.25em] text-sm">
                      <span>DUE AMOUNT</span>
                      <span className="text-base font-extrabold text-black">${totalDueSum}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
