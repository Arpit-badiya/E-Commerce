import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { banners } from '../../data/mockData';

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const transitioning = useRef(false);

  const go = useCallback((dir) => {
    if (transitioning.current) return;
    transitioning.current = true;
    setFading(true);
    setTimeout(() => {
      setCurrent(prev => (prev + dir + banners.length) % banners.length);
      setFading(false);
      transitioning.current = false;
    }, 300);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => go(1), 4500);
    return () => clearInterval(timer);
  }, [go]);

  const banner = banners[current];

  return (
    <div className="relative w-full overflow-hidden" style={{ height: '280px sm:380px' }}>
      {/* Slide */}
      <div
        key={banner.id}
        className="absolute inset-0 flex items-center transition-opacity duration-400"
        style={{
          background: `linear-gradient(135deg, ${banner.bgFrom} 0%, ${banner.bgTo} 100%)`,
          opacity: fading ? 0.4 : 1,
        }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-8 w-full flex items-center justify-between gap-3 sm:gap-8">
          {/* Text */}
          <div className="flex-1 max-w-[55%] sm:max-w-md">
            <span className="inline-block bg-white/20 text-white text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full mb-2 sm:mb-4 tracking-wider">
              {banner.tag}
            </span>
            <h1 style={{ fontFamily: 'Urbanist, sans-serif' }} className="text-white text-xl sm:text-3xl md:text-4xl lg:text-5xl font-900 leading-tight mb-1 sm:mb-3">
              {banner.title}
            </h1>
            <p className="text-white/80 text-xs sm:text-lg mb-3 sm:mb-8 hidden sm:block">{banner.subtitle}</p>
            <Link
              to={banner.link}
              className="inline-block bg-white text-dark font-bold px-4 sm:px-8 py-2 sm:py-3 rounded-sm hover:bg-opacity-90 transition-all hover:scale-105 active:scale-95 shadow-lg text-xs sm:text-sm uppercase tracking-wider"
            >
              {banner.cta} →
            </Link>
          </div>

          {/* Image */}
          <div className="hidden md:block shrink-0 w-64 sm:w-80 h-48 sm:h-72 relative">
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-full object-cover rounded-xl shadow-2xl"
            />
            <div className="absolute inset-0 rounded-xl bg-linear-to-t from-black/20 to-transparent" />
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all backdrop-blur-sm"
        aria-label="Previous"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all backdrop-blur-sm"
        aria-label="Next"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-300 ${i === current ? 'bg-white w-6 h-2' : 'bg-white/40 w-2 h-2 hover:bg-white/70'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
