import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Store, Users, Laptop, HardHat, Check } from 'lucide-react';
import { expertisesData } from '../data';

interface CarouselProps {
  onRestaurateurPreselect: () => void;
}

export default function Carousel({ onRestaurateurPreselect }: CarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const [maxIndex, setMaxIndex] = useState(3);

  // Compute how many items are scrollable depending on viewport width
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width >= 1024) {
        setMaxIndex(1); // 3 items visible, 4 total -> 1 scroll state
      } else if (width >= 768) {
        setMaxIndex(2); // 2 items visible -> 2 scroll state
      } else {
        setMaxIndex(3); // 1 item visible -> 3 scroll state
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Store':
        return <Store className="w-6 h-6 sm:w-7 sm:h-7" />;
      case 'Users':
        return <Users className="w-6 h-6 sm:w-7 sm:h-7" />;
      case 'HardHat':
        return <HardHat className="w-6 h-6 sm:w-7 sm:h-7" />;
      case 'Laptop':
        return <Laptop className="w-6 h-6 sm:w-7 sm:h-7" />;
      default:
        return <Store className="w-6 h-6 sm:w-7 sm:h-7" />;
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
    if (trackRef.current) {
      const transformMatrix = window.getComputedStyle(trackRef.current).transform;
      if (transformMatrix !== 'none') {
        const values = transformMatrix.split('(')[1].split(')')[0].split(',');
        scrollLeft.current = parseFloat(values[4]);
      } else {
        scrollLeft.current = 0;
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const dragDelta = startX.current - e.clientX;
    if (Math.abs(dragDelta) > 60) {
      isDragging.current = false;
      if (dragDelta > 0) {
        setActiveIndex((prev) => Math.min(maxIndex, prev + 1));
      } else {
        setActiveIndex((prev) => Math.max(0, prev - 1));
      }
    }
  };

  const handleMouseUpOrLeave = () => {
    isDragging.current = false;
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const dragDelta = startX.current - e.changedTouches[0].clientX;
    if (Math.abs(dragDelta) > 40) {
      if (dragDelta > 0) {
        setActiveIndex((prev) => Math.min(maxIndex, prev + 1));
      } else {
        setActiveIndex((prev) => Math.max(0, prev - 1));
      }
    }
  };

  // Auto layout offset calculation
  const getOffsetStyle = () => {
    if (trackRef.current && trackRef.current.parentElement) {
      const containerWidth = trackRef.current.parentElement.clientWidth;
      let cardWidth = containerWidth;
      const width = window.innerWidth;
      
      if (width >= 1024) {
        cardWidth = (containerWidth - 32) / 3; // 3 columns, some gaps
      } else if (width >= 768) {
        cardWidth = (containerWidth - 16) / 2; // 2 columns
      }
      
      const gap = 16; // gap-4 is 16px
      return {
        transform: `translateX(-${activeIndex * (cardWidth + gap)}px)`,
      };
    }
    
    // Fallback standard percentage
    const width = window.innerWidth;
    let percent = 100;
    if (width >= 1024) percent = 33.333;
    else if (width >= 768) percent = 50;
    return {
      transform: `translateX(-${activeIndex * percent}%)`,
    };
  };

  return (
    <div className="w-full relative mt-8 select-none">
      {/* Slider viewport window */}
      <div
        className="overflow-hidden cursor-grab active:cursor-grabbing py-6 -mx-4 px-4 sm:-mx-6 sm:px-6 md:-mx-8 md:px-8"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          ref={trackRef}
          style={getOffsetStyle()}
          className="flex gap-4 sm:gap-5 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform"
        >
          {expertisesData.map((item, index) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-[calc(100%-8px)] md:w-[calc(50%-10px)] lg:w-[calc(33.333%-11px)] bg-white border border-stone-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-accent/40 hover:shadow-2xl hover:shadow-stone-900/5 hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden"
            >
              {/* Top Accent Line shown on hover */}
              <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-accent to-transparent transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300" />

              <div>
                {/* Visual Icon Box */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-stone-50 border border-stone-200/50 flex items-center justify-center mb-6 text-stone-600 group-hover:scale-105 group-hover:bg-accent/10 group-hover:border-accent/20 group-hover:text-accent transition-all duration-300">
                  {getIcon(item.icon)}
                </div>

                <span className="text-[10px] font-mono font-medium tracking-[0.2em] text-accent uppercase block mb-2 sm:mb-3">
                  {item.num} / {item.id === 'restauration' ? 'Restauration' : item.id === 'tpe_pme' ? 'TPE & PME' : item.id === 'btp' ? 'BTP & Construction' : 'Tech & Startups'}
                </span>

                <h3 className="text-xl sm:text-2xl font-normal font-oswald tracking-tight text-stone-900 mb-3 sm:mb-4 uppercase">
                  {item.title}
                </h3>

                <p className="text-stone-500 leading-relaxed text-xs sm:text-sm font-light mb-6">
                  {item.description}
                </p>

                {/* Sub-features list */}
                <ul className="flex flex-col gap-2.5 sm:gap-3 text-xs sm:text-sm font-light text-stone-600 mb-8 border-l-2 border-accent/20 pl-4">
                  {item.points.map((pt, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent rounded-full shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Trigger Action */}
              <div className="pt-4 border-t border-stone-100">
                {item.id === 'restauration' ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRestaurateurPreselect();
                    }}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-stone-900 group-hover:text-accent pb-1 border-b border-stone-300 hover:border-accent transition-colors uppercase w-max"
                  >
                    Estimer mon Pack Resto 
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      const element = document.querySelector('#contact');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-stone-900 group-hover:text-accent pb-1 border-b border-stone-300 hover:border-accent transition-colors uppercase w-max"
                  >
                    Découvrir nos solutions
                    <Check className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slider Controls Floor */}
      <div className="flex justify-between items-center mt-8 px-1">
        {/* Progress Track dots */}
        <div className="flex gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === activeIndex ? 'w-8 bg-stone-800' : 'w-2 bg-stone-300 hover:bg-stone-400'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Action Arrows */}
        <div className="flex gap-2 sm:gap-3">
          <button
            onClick={handlePrev}
            disabled={activeIndex === 0}
            className={`w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-600 transition-all ${
              activeIndex === 0
                ? 'opacity-40 cursor-not-allowed'
                : 'hover:bg-stone-900 hover:text-white hover:border-stone-900 active:scale-95'
            }`}
            aria-label="Previous slide"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            disabled={activeIndex >= maxIndex}
            className={`w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-600 transition-all ${
              activeIndex >= maxIndex
                ? 'opacity-40 cursor-not-allowed'
                : 'hover:bg-stone-900 hover:text-white hover:border-stone-900 active:scale-95'
            }`}
            aria-label="Next slide"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
