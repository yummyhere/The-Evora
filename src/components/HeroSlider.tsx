import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EDITORIAL_SLIDES } from '../data/products';

interface HeroSliderProps {
  onSelectCategory: (category: string) => void;
}

export default function HeroSlider({ onSelectCategory }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % EDITORIAL_SLIDES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + EDITORIAL_SLIDES.length) % EDITORIAL_SLIDES.length);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % EDITORIAL_SLIDES.length);
  };

  const activeSlide = EDITORIAL_SLIDES[currentIndex];

  // FIX: transition must NOT be inside variant definitions for motion/react
  // Move transition to the animate/exit props directly instead
  const slideVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? '100%' : '-100%',
      opacity: 0,
    }),
  };

  return (
    <div className="relative w-full h-[75vh] sm:h-[80vh] md:h-[90vh] bg-[#0E0C0B] overflow-hidden select-none">
      {/* Background Slideshow Layer */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            // FIX: transition lives here on the component, not inside variants
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.6 },
            }}
            className="absolute inset-0 w-full h-full"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent lg:from-black/50 lg:via-transparent z-10" />
            <img
              src={activeSlide.image}
              alt={activeSlide.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-102 hover:scale-105 transition-transform duration-[10000ms] ease-out"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Hero Interactive Text & Slogans Content */}
      <div className="absolute inset-0 z-20 flex flex-col justify-center px-8 md:px-20 max-w-7xl mx-auto h-full text-[#FAF8F5]">
        <div className="max-w-xl md:max-w-2xl mt-10 md:mt-16">
          <motion.p
            key={`accent-${currentIndex}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.85, y: 0 }}
            className="text-[10px] sm:text-xs font-display tracking-[0.3em] text-[#C5A880] uppercase mb-4"
          >
            {activeSlide.subtitle} — {activeSlide.accent}
          </motion.p>

          <motion.h1
            key={`title-${currentIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-7xl font-serif font-light tracking-[0.06em] leading-tight uppercase"
          >
            {activeSlide.title}
          </motion.h1>

          <motion.p
            key={`tagline-${currentIndex}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 0.75, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-5 text-sm sm:text-base text-[#FAF8F5]/80 leading-relaxed font-serif italic max-w-lg"
          >
            "{activeSlide.tagline}"
          </motion.p>

          <motion.div
            key={`button-${currentIndex}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-8"
          >
            <button
              onClick={() => onSelectCategory(activeSlide.categoryId)}
              className="px-8 py-3.5 bg-[#C5A880] hover:bg-[#BFA37E] text-black font-display text-[10.5px] tracking-[0.25em] uppercase font-semibold transition-all hover:scale-105 duration-300 cursor-pointer shadow-[0_10px_25px_rgba(197,168,128,0.15)]"
            >
              Discover {activeSlide.categoryId} Collection
            </button>
          </motion.div>
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="absolute bottom-10 right-8 md:right-20 z-30 flex items-center gap-3">
        <div className="mr-6 flex items-center gap-2 font-display text-xs text-[#FAF8F5]/60">
          <span className="text-[#C5A880] font-semibold">0{currentIndex + 1}</span>
          <div className="h-px w-8 bg-[#FAF8F5]/20">
            <motion.div
              key={currentIndex}
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2, ease: 'linear' }}
              className="h-full bg-[#C5A880]"
            />
          </div>
          <span>0{EDITORIAL_SLIDES.length}</span>
        </div>

        <button
          onClick={handlePrev}
          className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-all cursor-pointer hover:scale-105"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5 text-white/80" />
        </button>

        <button
          onClick={handleNext}
          className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-all cursor-pointer hover:scale-105"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5 text-white/80" />
        </button>
      </div>

      {/* Slide Dots */}
      <div className="absolute bottom-10 left-8 md:left-20 z-30 flex gap-2">
        {EDITORIAL_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > currentIndex ? 1 : -1);
              setCurrentIndex(idx);
            }}
            className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
              idx === currentIndex ? 'w-6 bg-[#C5A880]' : 'w-1.5 bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
