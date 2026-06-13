import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Mail, Check, RefreshCw, Compass } from 'lucide-react';
import { Product, CartItem, Order } from './types';
import { LUXURY_PRODUCTS } from './data/products';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import TheEvoraConcierge from './components/TheEvoraConcierge';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderTracker from './components/OrderTracker';
import Magnetic from './components/Magnetic';
import ScrollReveal from './components/ScrollReveal';

export default function App() {
  // Global States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [savedProductIds, setSavedProductIds] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'curated' | 'price-asc' | 'price-desc'>('curated');
  const [flyingCarts, setFlyingCarts] = useState<{ id: string; imageUrl: string; startX: number; startY: number; endX: number; endY: number }[]>([]);

  // Selected quick view product state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Layout UI drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Checkout Gift Wrap settings passing
  const [checkoutGiftMessage, setCheckoutGiftMessage] = useState('');
  const [checkoutIsWrapped, setCheckoutIsWrapped] = useState(false);

  // Newsletter Subscription state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Initialize and load historical states securely from LocalStorage
  useEffect(() => {
    const cachedCart = localStorage.getItem('the evora_cart');
    const cachedSaved = localStorage.getItem('the evora_saved');
    const cachedOrders = localStorage.getItem('the evora_orders');

    if (cachedCart) setCart(JSON.parse(cachedCart));
    if (cachedSaved) setSavedProductIds(JSON.parse(cachedSaved));
    if (cachedOrders) setOrders(JSON.parse(cachedOrders));
  }, []);

  // Save states back on change
  useEffect(() => {
    if (cart.length > 0 || localStorage.getItem('the evora_cart')) {
      localStorage.setItem('the evora_cart', JSON.stringify(cart));
    }
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('the evora_saved', JSON.stringify(savedProductIds));
  }, [savedProductIds]);

  useEffect(() => {
    localStorage.setItem('the evora_orders', JSON.stringify(orders));
  }, [orders]);

  // Operational Functions
  const handleAddToCart = (
    product: Product,
    size: string,
    color: { name: string; hex: string },
    coordEvent?: React.MouseEvent | { clientX: number; clientY: number }
  ) => {
    // Generate flying cart if coordinate inputs are available
    if (coordEvent) {
      const startX = 'clientX' in coordEvent ? coordEvent.clientX : 0;
      const startY = 'clientY' in coordEvent ? coordEvent.clientY : 0;
      
      if (startX > 0 && startY > 0) {
        const targetEl = document.getElementById('shopping-bag-trigger');
        let endX = window.innerWidth - 60;
        let endY = 40;
        
        if (targetEl) {
          const rect = targetEl.getBoundingClientRect();
          endX = rect.left + rect.width / 2;
          endY = rect.top + rect.height / 2;
        }

        const flyingId = `flying-${Date.now()}-${Math.random()}`;
        setFlyingCarts((prev) => [
          ...prev,
          {
            id: flyingId,
            imageUrl: product.images[0],
            startX,
            startY,
            endX,
            endY,
          },
        ]);
      }
    }

    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor.name === color.name
      );

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [...prevCart, { product, selectedSize: size, selectedColor: color, quantity: 1 }];
      }
    });
  };

  const handleUpdateCartQuantity = (idx: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(idx);
    } else {
      setCart((prev) => {
        const updated = [...prev];
        updated[idx].quantity = newQty;
        return updated;
      });
    }
  };

  const handleRemoveCartItem = (idx: number) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleToggleSaveProduct = (productId: string) => {
    setSavedProductIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleTriggerCheckout = (giftMsg: string, isWrapped: boolean) => {
    setCheckoutGiftMessage(giftMsg);
    setCheckoutIsWrapped(isWrapped);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handlePlaceOrder = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]); // Reset Cart state upon successful placement
    localStorage.removeItem('the evora_cart');
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSuccess(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setNewsletterSuccess(false);
    }, 4000); // Reset toast
  };

  // Sorter / Filter compute
  const filteredProducts = LUXURY_PRODUCTS.filter((prod) => {
    if (activeCategory === 'All') return true;
    return prod.category.toLowerCase() === activeCategory.toLowerCase();
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0; //Curated order standard
  });

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] overflow-x-hidden flex flex-col justify-between">
      {/* 1. Global Navigation Frame */}
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        onOpenConcierge={() => setIsConciergeOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          const shopSection = document.getElementById('shop-section');
          if (shopSection) {
            shopSection.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        cart={cart}
        savedCount={savedProductIds.length}
        activeCategory={activeCategory}
      />

      {/* 2. Panoramic Lookbook Slideshow */}
      <HeroSlider onSelectCategory={(cat) => {
        setActiveCategory(cat);
        const shopSection = document.getElementById('shop-section');
        if (shopSection) {
          shopSection.scrollIntoView({ behavior: 'smooth' });
        }
      }} />

      {/* 3. Editorial Artisanship Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <ScrollReveal variant="fade-up" className="lg:col-span-5 flex flex-col justify-center">
          <span className="text-[10px] uppercase font-display tracking-[0.3em] text-[#8C8370] mb-3 select-none">OUR MANIFESTO</span>
          <h2 className="text-3xl sm:text-5xl font-serif font-light leading-tight tracking-wider text-[#1A1A1A] mb-6">
            Designed for Movement, Crafted for Longevity.
          </h2>
          <p className="text-sm font-light leading-relaxed text-[#1A1A1A]/70 mb-8 font-serif italic">
            "We believe that a garment should never restrict or conform. The Evora garments are constructed along natural drape biases, utilizing Grade-A Italian threads and premium silk linings. Each piece carries structural character but floats weightlessly."
          </p>
          <div className="flex items-center gap-6">
            <Magnetic>
              <button
                onClick={() => setIsConciergeOpen(true)}
                className="group flex items-center gap-3 text-xs font-display uppercase tracking-widest text-black hover:opacity-70 transition-opacity cursor-pointer"
              >
                Consult Margot <ArrowRight className="w-4 h-4 text-[#8C8370] group-hover:translate-x-1.5 transition-transform" />
              </button>
            </Magnetic>
          </div>
        </ScrollReveal>

        {/* Floating asymmetric lookbook cards */}
        <ScrollReveal variant="scale" delay={0.2} className="lg:col-span-7 grid grid-cols-12 gap-6 relative select-none">
          <div className="col-span-7 overflow-hidden rounded-2xl aspect-[3/4] bg-[#F3EFEA] shadow-xl hover:translate-y-[-8px] transition-transform duration-500">
            <img
              src="/images/levora_drape_1781177423631.png"
              alt="Ethereal Silk Drapery details"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="col-span-5 overflow-hidden rounded-2xl aspect-[2/3] bg-[#EBE3D5] shadow-lg mt-12 hover:translate-y-[-8px] transition-transform duration-500">
            <img
              src="/images/levora_knitwear_1781177440904.png"
              alt="Cozy Heavy Oversized Cashmere details"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </ScrollReveal>
      </section>

      {/* 4. Curated Boutique Showcase Shop */}
      <section id="shop-section" className="py-20 bg-white border-y border-[#000000]/05 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Shop Header & Curated Sorter */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#000000]/05 pb-8 mb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-1.5 h-1.5 bg-[#8C8370] rounded-full animate-ping" />
                <span className="text-[10px] font-display text-[#8C8370] uppercase tracking-widest font-semibold">THE ATELIER COLLECTION</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif font-light text-[#1A1A1A] tracking-wider uppercase">
                {activeCategory === 'All' ? 'Lookbook Catalog' : `The ${activeCategory} Edit`}
              </h2>
              <p className="text-xs text-black/40 font-light mt-1.5 font-display uppercase tracking-widest">
                Showing {filteredProducts.length} of {LUXURY_PRODUCTS.length} curated garments
              </p>
            </div>

            {/* Sorterm */}
            <div className="flex items-center gap-4 text-xs font-display tracking-widest uppercase">
              <span className="text-[#1A1A1A]/40 text-[10px] font-semibold">SORT LOOKS:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent border-none outline-none font-medium text-black cursor-pointer uppercase py-1 pr-6 hover:opacity-75"
              >
                <option value="curated">House Curation</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Interactive Products Grid layout layout */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenQuickView={(p) => setSelectedProduct(p)}
                  onAddImmediateToCart={(p, sz, col) => handleAddToCart(p, sz, col)}
                  isSaved={savedProductIds.includes(product.id)}
                  onToggleSave={(id) => handleToggleSaveProduct(id)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 5. Editorial Magazine Backstory Section */}
      <section className="py-24 bg-[#F3EFEA] border-b border-black/5 px-6 md:px-12 text-[#1A1A1A] select-none">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <span className="text-[10px] uppercase font-display tracking-[0.3em] text-[#8C8370] block mb-3">HOUSE VALUES</span>
          <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-wide max-w-2xl mx-auto leading-tight">Artisanship over Audacity.</h2>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          <ScrollReveal variant="slide-right" className="h-full">
            <div className="bg-white p-8 sm:p-12 rounded-2xl shadow-sm border border-black/5 flex flex-col justify-between hover:shadow-md transition-shadow h-full">
              <div>
                <span className="text-2xl font-serif italic text-[#8C8370] block mb-6">“Como Silk is an art forms.”</span>
                <p className="text-xs font-display uppercase tracking-widest text-[#1A1A1A]/50 mb-4 font-semibold">COMO, ITALY MILLS</p>
                <p className="text-xs text-[#1A1A1A]/75 font-serif font-light leading-relaxed mb-6">
                  Our silk weavers operate inside our premium studio on Lake Como. Using purely organic inputs and non-toxic dyes, we harvest silk threads of incredible density, offering an iridescent, pearlescing sheen that feels like absolute air against bare skin.
                </p>
              </div>
              <span className="text-[9px] font-display uppercase tracking-widest text-[#8C8370] border-t border-black/5 pt-4 block">100% PURE MULTIPLEX SILKS</span>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slide-left" className="h-full">
            <div className="bg-white p-8 sm:p-12 rounded-2xl shadow-sm border border-black/5 flex flex-col justify-between hover:shadow-md transition-shadow h-full">
              <div>
                <span className="text-2xl font-serif italic text-[#8C8370] block mb-6">“Mulesing-free Australian wool.”</span>
                <p className="text-xs font-display uppercase tracking-widest text-[#1A1A1A]/50 mb-4 font-semibold">TASMANIAN FORESTS</p>
                <p className="text-xs text-[#1A1A1A]/75 font-serif font-light leading-relaxed mb-6 font-light">
                  Every coat and blazer contains wool sheared from organic, high-wellbeing pasture flocks. Our spinning takes place in Tuscan ateliers where we combine traditional loom-spinning with architectural, relaxed tailoring fits.
                </p>
              </div>
              <span className="text-[9px] font-display uppercase tracking-widest text-[#8C8370] border-t border-black/5 pt-4 block">SUSTAINABLE AUSTRALIAN MERINO</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. Curated Newsletter Dispatch (Digital Editorial subscription) */}
      <section className="py-24 bg-[#1A1A1A] text-[#FAF8F5] px-6 md:px-12 relative overflow-hidden flex flex-col items-center justify-center text-center">
        {/* Abstract background circles */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(140,131,112,0.15),transparent_50%)]" />

        <div className="max-w-2xl mx-auto relative z-10 flex flex-col gap-6 items-center">
          <Mail className="w-10 h-10 text-[#DECBB7] mb-2 stroke-[1]" />
          <div>
            <span className="text-[10px] uppercase font-display tracking-[0.3em] text-[#DECBB7] block mb-2.5">MEMBERS ENLARGED LOG</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-wide leading-tight">Join the Atelier</h2>
            <p className="text-xs text-[#EBE3D5]/70 max-w-sm mx-auto leading-relaxed mt-3.5 font-light">
              Receive private lookbook releases, exclusive seasonal capsule access, and invitations to local pop-up gallery shows.
            </p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="w-full max-w-md mt-6 flex flex-col sm:flex-row gap-3">
            <input
              required
              type="email"
              placeholder="YOUR EMAIL ADRESS"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-1 bg-white/10 text-white border border-white/20 px-5 py-4 rounded-xl text-xs placeholder-white/30 tracking-widest uppercase outline-none focus:border-[#DECBB7] transition-colors"
            />
            <Magnetic>
              <button
                type="submit"
                className="bg-[#FAF8F5] hover:bg-[#EAE3DE] text-black px-8 py-4 rounded-xl text-xs font-display uppercase tracking-widest font-semibold transition-colors flex items-center justify-center gap-2 select-none cursor-pointer"
              >
                Sign up <ArrowRight className="w-4 h-4" />
              </button>
            </Magnetic>
          </form>

          {/* Toast Notification */}
          <AnimatePresence>
            {newsletterSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-6 flex items-center gap-2 bg-emerald-600/90 text-white font-serif text-xs px-5 py-3.5 rounded-xl shadow-lg"
              >
                <Check className="w-4 h-4 text-emerald-300" /> Subscription registered. Look summaries will ship shortly.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 7. Understated High-Fashion Footer */}
      <footer className="bg-[#FAF8F5] border-t border-[#000000]/05 py-24 px-6 md:px-12 text-[#1A1A1A]/80">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Logo Brand Statement Column */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <span className="text-2xl font-serif tracking-[0.3em] font-medium text-[#1A1A1A]">The Evora</span>
            <p className="text-xs font-light text-[#1A1A1A]/65 leading-relaxed font-serif italic max-w-sm">
              "We weave stories into fabrics, shaping timeless couture that honors raw, organic threads, sustainable sourcing, and modern architectural elegance."
            </p>
            <div className="flex items-center gap-2.5 mt-2 shadow-xs bg-white border border-black/5 p-3 rounded-xl max-w-xs text-[10.5px] font-display uppercase tracking-widest text-[#8C8370]">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Standardized Couture Studio 2026
            </div>
          </div>

          {/* Discover links Column */}
          <div className="lg:col-span-2.5 flex flex-col gap-4 text-xs font-display uppercase tracking-widest">
            <h5 className="font-semibold text-[#8C8370] text-[10px]">Atelier</h5>
            <ul className="flex flex-col gap-2.5 text-[#1A1A1A]/70 leading-relaxed font-light">
              <li><button onClick={() => { setActiveCategory('All'); }} className="hover:text-black hover:underline transition-colors text-left">Shop Collections</button></li>
              <li><button onClick={() => { setActiveCategory('Tailoring'); }} className="hover:text-black hover:underline transition-color text-left">The Tailor Edit</button></li>
              <li><button onClick={() => { setActiveCategory('Lounge'); }} className="hover:text-black hover:underline transition-color text-left">Resort Flaxs</button></li>
              <li><button onClick={() => { setActiveCategory('Dresses'); }} className="hover:text-black hover:underline transition-color text-left">Mulberry Silk Dresses</button></li>
            </ul>
          </div>

          {/* Client Labels Column */}
          <div className="lg:col-span-2.5 flex flex-col gap-4 text-xs font-display uppercase tracking-widest">
            <h5 className="font-semibold text-[#8C8370] text-[10px]">Client Care</h5>
            <ul className="flex flex-col gap-2.5 text-[#1A1A1A]/70 leading-relaxed font-light">
              <li><button onClick={() => setIsTrackerOpen(true)} className="hover:text-black hover:underline transition-colors block text-left">Track Luxury Order</button></li>
              <li><button onClick={() => setIsConciergeOpen(true)} className="hover:text-black hover:underline transition-colors block text-left font-medium text-[#8D7F61]">Private Stylist Consult</button></li>
              <li><span className="opacity-50">Exchange & Return Reference</span></li>
              <li><span className="opacity-50">Bespoke Fitting standards</span></li>
            </ul>
          </div>

          {/* Social legal Column */}
          <div className="lg:col-span-3 flex flex-col gap-4 text-xs font-display uppercase tracking-widest">
            <h5 className="font-semibold text-[#8C8370] text-[10px]">Couture House info</h5>
            <p className="text-xs text-[#1A1A1A]/60 font-light font-serif tracking-normal leading-relaxed">
              Via Della Spiga 42,<br />
              Milano, Lombardy, Italy<br />
              <br />
              Mon - Sat: 11:00 AM - 7:00 PM CET
            </p>
          </div>
        </div>

        {/* Global base copyrights row */}
        <div className="max-w-7xl mx-auto border-t border-[#000000]/05 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center text-[9px] uppercase font-display tracking-[0.2em] text-[#1A1A1A]/40 gap-4">
          <span>© {new Date().getFullYear()} The Evora HAUTE COUTURE. ALL RIGHTS SIGNED AND RESERVED.</span>
          <span>Crafted in Organic Harmony / Como Atelier</span>
        </div>
      </footer>

      {/* 8. Overlays & Portals Render Log */}
      <AnimatePresence>
        {/* Product Details Quick View Modal */}
        {selectedProduct && (
          <ProductModal
            key="product-details-modal"
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={(p, sz, col) => handleAddToCart(p, sz, col)}
            isSaved={savedProductIds.includes(selectedProduct.id)}
            onToggleSave={(id) => handleToggleSaveProduct(id)}
          />
        )}

        {/* Saved/Cart list Drawer */}
        {isCartOpen && (
          <CartDrawer
            key="shopping-bag-drawer"
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cart={cart}
            onUpdateQuantity={(idx, val) => handleUpdateCartQuantity(idx, val)}
            onRemoveItem={(idx) => handleRemoveCartItem(idx)}
            onTriggerCheckout={(msg, wrap) => handleTriggerCheckout(msg, wrap)}
          />
        )}

        {/* Private Stylist Chat Drawer */}
        {isConciergeOpen && (
          <TheEvoraConcierge
            key="TheEvora-private-stylist-drawer"
            isOpen={isConciergeOpen}
            onClose={() => setIsConciergeOpen(false)}
            onSelectProduct={(p) => {
              setIsConciergeOpen(false);
              setSelectedProduct(p);
            }}
          />
        )}

        {/* Tracking orders depot drawer */}
        {isTrackerOpen && (
          <OrderTracker
            key="order-depot-tracker"
            isOpen={isTrackerOpen}
            onClose={() => setIsTrackerOpen(false)}
            orders={orders}
          />
        )}

        {/* Standard billing checkout modal */}
        {isCheckoutOpen && (
          <CheckoutModal
            key="checkout-stepper-modal"
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
            cart={cart}
            giftNote={checkoutGiftMessage}
            isGiftWrapped={checkoutIsWrapped}
            onPlaceOrder={(ord) => handlePlaceOrder(ord)}
          />
        )}
      </AnimatePresence>

      {/* Persistent floating boutique helper stylist trigger indicator */}
      <div className="fixed bottom-6 right-6 z-30">
        <Magnetic>
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2, duration: 0.5 }}
            onClick={() => setIsConciergeOpen(true)}
            className="p-4 bg-[#1A1A1A] hover:bg-neutral-800 text-[#DECBB7] rounded-full shadow-2xl flex items-center gap-2 border border-[#DECBB7]/20 select-none group transition-all hover:scale-105 cursor-pointer"
            title="Consult Margot"
          >
            <Compass className="w-5 h-5 animate-spin-slow text-[#DECBB7]" />
            <span className="text-[10px] sm:text-xs font-display tracking-[0.15em] uppercase text-[#FAF8F5] mr-1 hidden sm:inline">
              CONSULT STYLIST
            </span>
          </motion.button>
        </Magnetic>
      </div>

      {/* Flying Cart items overlay layer */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {flyingCarts.map((item) => (
          <motion.div
            key={item.id}
            initial={{ x: item.startX - 24, y: item.startY - 24, scale: 1, opacity: 1, rotate: 0 }}
            animate={{
              x: [item.startX - 24, (item.startX + item.endX) / 2 - 40, item.endX - 16],
              y: [item.startY - 24, Math.min(item.startY, item.endY) - 130, item.endY - 16],
              scale: [1, 1.25, 0.22],
              opacity: [1, 0.95, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 0.85,
              ease: [0.25, 1, 0.5, 1],
            }}
            onAnimationComplete={() => {
              setFlyingCarts((prev) => prev.filter((fc) => fc.id !== item.id));
            }}
            className="absolute p-0.5 bg-[#FAF8F5] rounded-lg shadow-xl border border-black/10 overflow-hidden"
            style={{ width: '48px', height: '64px' }}
          >
            <img src={item.imageUrl} alt="" className="w-full h-full object-cover rounded" referrerPolicy="no-referrer" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
