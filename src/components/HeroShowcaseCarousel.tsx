import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ZoomIn, ArrowRight } from 'lucide-react';
import { ModalImageData } from './ImageModal';

export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  img: string;
  alt: string;
  imgFit?: 'contain' | 'cover';
  actionType: 'zoom' | 'route';
  routeTo?: string;
  ctaLabel?: string;
  modalData?: ModalImageData;
}

interface HeroShowcaseCarouselProps {
  slides: HeroSlide[];
  onSelectModal: (item: ModalImageData) => void;
  intervalMs?: number;
}

export function HeroShowcaseCarousel({
  slides,
  onSelectModal,
  intervalMs = 4500,
}: HeroShowcaseCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length, intervalMs]);

  if (slides.length === 0) return null;

  const current = slides[activeIndex];
  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };
  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleCardClick = () => {
    if (current.actionType === 'zoom' && current.modalData) {
      onSelectModal(current.modalData);
    }
  };

  const cardInner = (
    <div className="relative bg-slate-900 border border-cyan-500/40 p-5 sm:p-6 rounded-3xl shadow-2xl overflow-hidden">
      {/* Cabeçalho do slide */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30 truncate">
          {current.badge}
        </span>
        {current.actionType === 'zoom' ? (
          <span className="text-cyan-400 text-xs font-bold flex items-center gap-1 shrink-0">
            <ZoomIn className="w-3.5 h-3.5" /> Clique p/ Zoom
          </span>
        ) : (
          <span className="text-cyan-400 text-xs font-bold flex items-center gap-1 shrink-0">
            Ver página <ArrowRight className="w-3.5 h-3.5" />
          </span>
        )}
      </div>

      {/* Área animada da imagem + setas */}
      <div className="relative h-64 sm:h-72 flex items-center justify-center rounded-2xl bg-slate-950/60 border border-white/5 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.id}
            src={current.img}
            alt={current.alt}
            initial={{ opacity: 0, scale: 1.04, x: 16 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.98, x: -16 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className={`w-full h-full ${
              current.imgFit === 'cover' ? 'object-cover' : 'object-contain p-2'
            } group-hover:scale-105 transition-transform duration-500`}
          />
        </AnimatePresence>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Equipamento anterior"
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-950/80 hover:bg-cyan-500 text-white hover:text-slate-950 border border-white/15 flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Próximo equipamento"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-950/80 hover:bg-cyan-500 text-white hover:text-slate-950 border border-white/15 flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Título e descrição animados */}
      <div className="mt-4 pt-4 border-t border-white/10 min-h-[78px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-base sm:text-lg font-black text-white uppercase leading-snug">
              {current.title}
            </h3>
            <p className="text-slate-400 text-xs mt-1 leading-relaxed">
              {current.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Barra de progresso e indicadores */}
      {slides.length > 1 && (
        <div
          className="mt-4 flex items-center justify-between gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-1.5 flex-1">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ver slide ${idx + 1}: ${slide.title}`}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all cursor-pointer ${
                    isActive ? 'w-10 bg-white/15' : 'w-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      key={`${slide.id}-${isPaused ? 'paused' : 'play'}`}
                      initial={{ width: isPaused ? '100%' : '0%' }}
                      animate={{ width: '100%' }}
                      transition={{
                        duration: isPaused ? 0 : intervalMs / 1000,
                        ease: 'linear',
                      }}
                      className="block h-full bg-gradient-to-r from-cyan-400 to-amber-400 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <span className="text-[10px] font-bold text-slate-500 tabular-nums">
            {activeIndex + 1}/{slides.length}
          </span>
        </div>
      )}
    </div>
  );

  return (
    <div
      className="relative group max-w-md w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 to-amber-400 rounded-3xl blur-xl opacity-40 group-hover:opacity-75 transition duration-500 pointer-events-none" />
      {current.actionType === 'route' && current.routeTo ? (
        <Link to={current.routeTo} className="block cursor-pointer">
          {cardInner}
        </Link>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={handleCardClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleCardClick();
            }
          }}
          className="cursor-pointer"
        >
          {cardInner}
        </div>
      )}
    </div>
  );
}
