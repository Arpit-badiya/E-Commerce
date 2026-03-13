import { useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../product/ProductCard';

export default function ProductSection({ title, subtitle, products, viewAllLink, accentColor = '#1560BD' }) {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 280, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-5 pb-4 border-b border-edge">
        <div>
          <h2 style={{ fontFamily: 'Urbanist, sans-serif', color: accentColor }} className="text-xl font-800 tracking-tight">
            {title}
          </h2>
          {subtitle && <p className="text-muted text-sm mt-0.5">{subtitle}</p>}
        </div>
        {viewAllLink && (
          <Link
            to={viewAllLink}
            className="flex items-center gap-1 text-sm font-semibold text-white px-4 py-2 rounded-sm transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: accentColor }}
          >
            View All <ArrowRight size={14} />
          </Link>
        )}
      </div>

      {/* Scroll Container */}
      <div className="relative">
        {/* Left Btn */}
        <button
          onClick={() => scroll(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg border border-edge rounded-full p-2 hover:bg-primary hover:text-white hover:border-primary transition-all -ml-3"
          aria-label="Scroll left"
        >
          <ChevronLeft size={18} />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-0 overflow-x-auto scrollbar-hidden px-4 py-4"
        >
          {products.map(product => (
            <div key={product.id} className="flex-shrink-0 w-52 mr-3">
              <ProductCard product={product} size="sm" />
            </div>
          ))}
          {/* View All card */}
          {viewAllLink && (
            <Link
              to={viewAllLink}
              className="flex-shrink-0 w-44 mr-3 border border-edge rounded-sm flex flex-col items-center justify-center gap-3 text-center p-4 hover:bg-primary-light hover:border-primary transition-all group"
            >
              <span className="text-3xl">🛍️</span>
              <p className="text-sm font-semibold text-primary group-hover:underline">See All {title}</p>
              <ArrowRight size={16} className="text-primary" />
            </Link>
          )}
        </div>

        {/* Right Btn */}
        <button
          onClick={() => scroll(1)}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg border border-edge rounded-full p-2 hover:bg-primary hover:text-white hover:border-primary transition-all -mr-3"
          aria-label="Scroll right"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
