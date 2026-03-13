import { products, trending } from '../data/mockData';
import HeroCarousel from '../components/home/HeroCarousel';
import CategoryStrip from '../components/home/CategoryStrip';
import DealsSection from '../components/home/DealsSection';
import ProductSection from '../components/home/ProductSection';
import BannerStrip from '../components/home/BannerStrip';

const mobiles = products.filter(p => p.category === 'mobiles');
const electronics = products.filter(p => p.category === 'electronics');
const fashion = products.filter(p => p.category === 'fashion');
const home = products.filter(p => p.category === 'home');
const beauty = products.filter(p => p.category === 'beauty');
const sports = products.filter(p => p.category === 'sports');

export default function HomePage() {
  return (
    <div className="flex flex-col gap-2">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Categories */}
      <CategoryStrip />

      {/* Deal of the Day */}
      <DealsSection />

      {/* Mobiles */}
      <ProductSection
        title="Best in Mobiles"
        subtitle="Top smartphones at great prices"
        products={mobiles}
        viewAllLink="/products?category=mobiles"
        accentColor="#1560BD"
      />

      {/* Banner strips */}
      <div className="max-w-7xl mx-auto w-full px-4 py-2">
        <BannerStrip />
      </div>

      {/* Trending Now */}
      <ProductSection
        title="Trending Now 🔥"
        subtitle="Most popular picks this week"
        products={trending}
        viewAllLink="/products"
        accentColor="#E30B5C"
      />

      {/* Electronics */}
      <ProductSection
        title="Top Electronics"
        subtitle="Gadgets, audio & computing"
        products={electronics}
        viewAllLink="/products?category=electronics"
        accentColor="#6a1b9a"
      />

      {/* Fashion */}
      <ProductSection
        title="Fashion Picks"
        subtitle="Style for every occasion"
        products={fashion}
        viewAllLink="/products?category=fashion"
        accentColor="#d63384"
      />

      {/* Home & Kitchen */}
      <ProductSection
        title="Home & Kitchen"
        subtitle="Make your home smarter"
        products={home}
        viewAllLink="/products?category=home"
        accentColor="#FF6D00"
      />

      {/* Beauty */}
      <ProductSection
        title="Beauty & Skincare"
        subtitle="Glow up with top picks"
        products={beauty}
        viewAllLink="/products?category=beauty"
        accentColor="#c2185b"
      />

      {/* Sports */}
      <ProductSection
        title="Sports & Fitness"
        subtitle="Gear up and get active"
        products={sports}
        viewAllLink="/products?category=sports"
        accentColor="#138808"
      />
    </div>
  );
}
