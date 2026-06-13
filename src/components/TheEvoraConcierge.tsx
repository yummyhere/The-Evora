import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LUXURY_PRODUCTS } from '../data/products';
import { Product } from '../types';

interface TheEvoraConciergeProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

interface Message {
  sender: 'concierge' | 'user';
  text: string;
  matchedProducts?: string[];
}

export default function TheEvoraConcierge({ isOpen, onClose, onSelectProduct }: TheEvoraConciergeProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'concierge',
      text: "Welcome to The Evora Concierge. My name is Margot, your personal brand stylist. How may I design your look today? Please tell me the occasion (e.g., an evening gala, summer resort relaxation, or corporate tailoring) or seek size assistance.",
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const starterPrompts = [
    { label: "Amalfi Resort Chic", query: "Can you recommend a breezy outfit for an afternoon beach cruiser in Sorrento?" },
    { label: "Corporate Boardroom Pitch", query: "I need a powerful, comfortable suiting combination for a prominent business meeting." },
    { label: "Chic Evening Gallery Gala", query: "Recommend an understated, glamorous dress for a contemporary gallery opening." },
    { label: "Sizing details for Silk Slip", query: "How does the Ivory Silk Slip Dress fit? I am usually in between sizes." }
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = { sender: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let stylistReply = "";
      let matches: string[] = [];

      const queryLc = textToSend.toLowerCase();

      if (queryLc.includes('amalfi') || queryLc.includes('resort') || queryLc.includes('beach') || queryLc.includes('lounge') || queryLc.includes('breezy') || queryLc.includes('linen')) {
        stylistReply = "For resort elegance, our 'Acapulco Resort Linen Set' is absolutely supreme. Handcrafted from organic French flax, it carries a slightly relaxed drape that billows beautifully under soft breezes. Complete the look with the sandshell 'Milan Poplin Oversized Shirt' worn unbuttoned over local skin.";
        matches = ["TheEvora-04", "TheEvora-07"];
      } else if (queryLc.includes('corporate') || queryLc.includes('boardroom') || queryLc.includes('meeting') || queryLc.includes('pitch') || queryLc.includes('suit') || queryLc.includes('blazer') || queryLc.includes('tailor')) {
        stylistReply = "Nothing commands attention with more refined poise than our 'Manhattan Tailored Wool Blazer' paired with the 'Savile Row Double-Pleated Trousers'. The Tasmanian Merino wool offers perfect temperature regulation, while the double pleats present an uncompromised structural drape in corporate boardrooms.";
        matches = ["TheEvora-02", "TheEvora-06"];
      } else if (queryLc.includes('evening') || queryLc.includes('gala') || queryLc.includes('dress') || queryLc.includes('wedding') || queryLc.includes('silk') || queryLc.includes('glam') || queryLc.includes('party')) {
        stylistReply = "For elegant evenings, I highly recommend our iconic 'Verona Ivory Silk Slip Dress'. Crafted from liquid sand-washed Mulberry silk, it ripples beautifully in warm candle lighting. On cooler evenings, layer the 'Geneva Cashmere Cable Knit' loosely over your shoulders or look to the 'Vienna Double-Breasted Trench' in Burnt Olive.";
        matches = ["TheEvora-01", "TheEvora-03", "TheEvora-05"];
      } else if (queryLc.includes('size') || queryLc.includes('fit') || queryLc.includes('fitting') || queryLc.includes('measure')) {
        stylistReply = "The Evora items are cut for an effortless, slightly loose, fluid editorial drape. If you are in between sizes, I recommend sizing down for a more snug contour, or selecting your standard size to maintain the elegant, relaxed silhouette intended by our designer. Sizing guides are fully detailed inside every product overlay.";
      } else {
        stylistReply = "A classic The Evora outfit is centered on clean fabric-pairings. I highly recommend starting with our curated 'Verona Ivory Silk Slip Dress' or our cozy, heavy-gauge 'Geneva Cashmere Cable Knit'. Tell me about your current wardrobe tone so we can customize!";
        matches = ["TheEvora-01", "TheEvora-03"];
      }

      setMessages((prev) => [...prev, {
        sender: 'concierge',
        text: stylistReply,
        matchedProducts: matches
      }]);
      setIsTyping(false);
    }, 1500);
  };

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
            className="fixed inset-0 bg-[#000000]/30 backdrop-blur-xs z-40"
          />

          {/* Couture Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="fixed inset-y-0 right-0 w-[95%] max-w-[440px] bg-[#FAF8F5] shadow-2xl z-50 flex flex-col justify-between overflow-hidden"
          >
            {/* Elegant Stylist Header */}
            <div className="bg-[#1A1A1A] p-6 text-[#FAF8F5] flex items-center justify-between border-b border-[#000000]/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#8C8370] flex items-center justify-center font-serif italic text-lg shadow-inner">
                  M
                </div>
                <div>
                  <h3 className="font-serif tracking-widest text-[#FAF8F5] text-sm">Margot</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-display text-[#FAF8F5]/60 tracking-wider">CHIEF BOUTIQUE STYLIST</span>
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 hover:bg-white/10 rounded-full transition-colors"
                aria-label="Close Stylist Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages Log */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 flex flex-col gap-5 bg-[#FAF8F5] select-none"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col gap-1 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <p className="text-[9px] font-display tracking-widest text-black/30 uppercase">
                    {msg.sender === 'concierge' ? 'Margot' : 'You'}
                  </p>

                  <div
                    className={`p-4 rounded-2xl max-w-[85%] text-xs font-light leading-relaxed font-serif shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-[#1A1A1A] text-[#FAF8F5] rounded-tr-none'
                        : 'bg-[#F3EFEA] text-[#1A1A1A] rounded-tl-none border border-black/5'
                    }`}
                  >
                    {msg.text}

                    {msg.sender === 'concierge' && msg.matchedProducts && msg.matchedProducts.length > 0 && (
                      <div className="mt-4 border-t border-black/5 pt-3 flex flex-col gap-2">
                        <p className="text-[9px] uppercase font-display tracking-widest text-black/40">STYLIST RECOMMENDATIONS:</p>
                        {msg.matchedProducts.map((pId) => {
                          const prod = LUXURY_PRODUCTS.find((p) => p.id === pId);
                          if (!prod) return null;
                          return (
                            <button
                              key={pId}
                              onClick={() => onSelectProduct(prod)}
                              className="text-left w-full bg-[#FAF8F5] hover:bg-[#FAF8F5]/80 p-2.5 rounded-lg flex items-center gap-2 border border-black/5 transition-all text-black hover:translate-x-1"
                            >
                              <img
                                src={prod.images[0]}
                                alt={prod.name}
                                referrerPolicy="no-referrer"
                                className="w-8 h-10 object-cover rounded bg-[#F3EFEA]"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="font-sans font-medium text-[11px] truncate">{prod.name}</p>
                                <p className="font-display text-[9px] text-[#8C8370] tracking-wider">${prod.price}</p>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-[#8C8370]" />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex flex-col items-start gap-1">
                  <p className="text-[9px] font-display tracking-widest text-black/30 uppercase">Margot</p>
                  <div className="bg-[#F3EFEA] border border-black/5 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-[#8C8370] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-[#8C8370] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-[#8C8370] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Styling Queries Selector & Input Area */}
            <div className="border-t border-[#000000]/05 p-4 bg-[#FAF8F5] flex flex-col gap-4">
              {/* Starters Carousel */}
              <div className="flex gap-2 overflow-x-auto pb-1 min-h-[44px]">
                {starterPrompts.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => handleSendMessage(p.query)}
                    className="flex-shrink-0 border border-[#1A1A1A]/10 hover:border-[#1A1A1A] px-3.5 py-2.5 bg-white text-[10px] sm:text-xs font-display tracking-widest uppercase rounded-full text-[#1A1A1A]/70 hover:text-black hover:bg-[#F3EFEA] transition-all flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#8D7F61]" />
                    {p.label}
                  </button>
                ))}
              </div>

              {/* Text Input */}
              <div className="flex items-center gap-2 bg-[#F3EFEA] rounded-xl px-4 py-2 border border-black/5">
                <input
                  type="text"
                  placeholder="Ask Margot for boutique styling..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendMessage(inputText);
                  }}
                  className="w-full bg-transparent text-xs border-none outline-none text-[#1A1A1A] placeholder-[#1A1A1A]/30 py-2.5 font-light"
                />
                <button
                  onClick={() => handleSendMessage(inputText)}
                  className="p-3 bg-[#1A1A1A] hover:bg-[#1A1A1A]/85 text-white rounded-full transition-colors flex items-center justify-center border-none cursor-pointer"
                  aria-label="Send query"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
