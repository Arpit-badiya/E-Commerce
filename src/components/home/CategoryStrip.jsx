import { Link } from 'react-router-dom';
import { categories } from '../../data/mockData';

const categoryEmojis = {
  1: { bg: 'from-blue-400 to-blue-600', emoji: '📱' },
  2: { bg: 'from-purple-400 to-purple-600', emoji: '💻' },
  3: { bg: 'from-pink-400 to-rose-500', emoji: '👗' },
  4: { bg: 'from-amber-400 to-orange-500', emoji: '🏠' },
  5: { bg: 'from-red-400 to-rose-600', emoji: '💄' },
  6: { bg: 'from-green-400 to-emerald-600', emoji: '🏃' },
  7: { bg: 'from-sky-400 to-cyan-600', emoji: '📚' },
  8: { bg: 'from-lime-400 to-green-600', emoji: '🛒' },
};

export default function CategoryStrip() {
  return (
    <section className="bg-white py-6 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-start justify-between sm:justify-center gap-4 sm:gap-8 overflow-x-auto scrollbar-hidden pb-1">
          {categories.map((cat) => {
            const style = categoryEmojis[cat.id] || { bg: 'from-gray-400 to-gray-600', emoji: '🛍️' };
            return (
              <Link
                key={cat.id}
                to={`/products?category=${cat.slug}`}
                className="flex flex-col items-center gap-2 group flex-shrink-0"
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${style.bg} flex items-center justify-center text-2xl shadow-md group-hover:scale-110 group-hover:shadow-lg transition-all duration-200`}>
                  {style.emoji}
                </div>
                <span className="text-dark text-xs font-semibold text-center leading-tight max-w-[72px] group-hover:text-primary transition-colors">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
