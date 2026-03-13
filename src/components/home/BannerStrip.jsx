import { Link } from 'react-router-dom';

const strips = [
  {
    title: 'Top Electronics',
    subtitle: 'Laptops, Tablets & More',
    cta: 'Explore',
    link: '/products?category=electronics',
    from: '#1560BD',
    to: '#0E4F9D',
    emoji: '💻',
  },
  {
    title: 'Beauty & Skincare',
    subtitle: 'Glow Up Deals Up to 40% Off',
    cta: 'Shop Now',
    link: '/products?category=beauty',
    from: '#d63384',
    to: '#9c27b0',
    emoji: '✨',
  },
  {
    title: 'Sports & Fitness',
    subtitle: 'Gear Up, Get Moving',
    cta: 'Browse',
    link: '/products?category=sports',
    from: '#138808',
    to: '#0D6B06',
    emoji: '🏋️',
  },
];

export default function BannerStrip() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 px-2 sm:px-0">
      {strips.map((s) => (
        <Link
          key={s.title}
          to={s.link}
          className="relative flex items-center justify-between px-4 sm:px-5 py-4 sm:py-5 rounded-sm overflow-hidden group hover:shadow-lg transition-all duration-200"
          style={{ background: `linear-gradient(135deg, ${s.from}, ${s.to})` }}
        >
          <div>
            <p className="text-white/70 text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-0.5 sm:mb-1">{s.subtitle}</p>
            <h3 style={{ fontFamily: 'Urbanist, sans-serif' }} className="text-white text-base sm:text-lg font-extrabold leading-tight">
              {s.title}
            </h3>
            <span className="inline-block mt-2 sm:mt-3 bg-white/20 hover:bg-white/30 text-white text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 sm:py-1.5 rounded-sm transition-colors">
              {s.cta} →
            </span>
          </div>
          <span className="text-4xl sm:text-5xl opacity-80 group-hover:scale-110 transition-transform duration-200">
            {s.emoji}
          </span>
        </Link>
      ))}
    </div>
  );
}
