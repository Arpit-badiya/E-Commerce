import { useState, useEffect } from 'react';
import { Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { deals } from '../../data/mockData';
import ProductCard from '../product/ProductCard';

const endOfDay = (() => {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d.getTime();
})();

function getRemaining() {
  const diff = Math.max(0, endOfDay - Date.now());
  return {
    h: Math.floor(diff / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

function Digit({ value }) {
  return (
    <span className="bg-dark text-white font-bold text-lg px-2 py-1 rounded min-w-[36px] text-center inline-block">
      {String(value).padStart(2, '0')}
    </span>
  );
}

export default function DealsSection() {
  const [timeLeft, setTimeLeft] = useState(getRemaining);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  const { h, m, s } = timeLeft;

  return (
    <section className="bg-white shadow-sm">
      <div className="flex flex-wrap items-center gap-2 sm:gap-4 px-3 sm:px-4 pt-4 sm:pt-5 pb-3 sm:pb-4 border-b border-edge">
        <div className="flex items-center gap-2">
          <Zap size={18} sm:size={22} className="text-sale" fill="currentColor" />
          <h2 style={{ fontFamily: 'Urbanist, sans-serif' }} className="text-base sm:text-xl font-extrabold text-sale">
            Deal of the Day
          </h2>
        </div>
        <div className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-dark">
          <span className="text-muted font-normal mr-0.5 sm:mr-1 text-[10px] sm:text-xs">Ends in</span>
          <Digit value={h} /><span className="font-bold">:</span>
          <Digit value={m} /><span className="font-bold">:</span>
          <Digit value={s} />
        </div>
        <Link to="/products" className="ml-auto flex items-center gap-1 text-xs sm:text-sm font-semibold text-white bg-sale px-3 sm:px-4 py-1.5 sm:py-2 rounded-sm hover:opacity-90 transition-opacity">
          View All <ArrowRight size={12} sm:size={14} />
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-0">
        {deals.slice(0, 6).map(product => (
          <div key={product.id} className="p-2 sm:p-3 border-r border-b border-edge last:border-r-0">
            <ProductCard product={product} size="sm" />
          </div>
        ))}
      </div>
    </section>
  );
}
