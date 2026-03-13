import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown, ChevronUp, X, Search } from 'lucide-react';
import { products } from '../data/mockData';
import ProductCard from '../components/product/ProductCard';

const ALL_BRANDS = [...new Set(products.map(p => p.brand))];
const PRICE_RANGES = [
  { label: 'Under ₹1,000', min: 0, max: 1000 },
  { label: '₹1,000 – ₹5,000', min: 1000, max: 5000 },
  { label: '₹5,000 – ₹20,000', min: 5000, max: 20000 },
  { label: '₹20,000 – ₹50,000', min: 20000, max: 50000 },
  { label: 'Above ₹50,000', min: 50000, max: Infinity },
];
const RATINGS = [4, 3, 2];
const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'discount', label: 'Discount' },
];

function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-edge">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-3 px-4 text-sm font-semibold text-dark hover:text-primary transition-colors"
      >
        {title}
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const paramCategory = searchParams.get('category') || '';
  const paramSearch = searchParams.get('search') || '';

  const [selectedCategories, setSelectedCategories] = useState(paramCategory ? [paramCategory] : []);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState(null);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');

  const ALL_CATS = [...new Set(products.map(p => p.category))];

  const toggleArr = (arr, setArr, val) => {
    setArr(prev => prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val]);
  };

  const filtered = useMemo(() => {
    let result = [...products];

    if (paramSearch) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(paramSearch.toLowerCase()) ||
        p.brand.toLowerCase().includes(paramSearch.toLowerCase())
      );
    }
    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }
    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand));
    }
    if (selectedPriceRange) {
      result = result.filter(p => p.price >= selectedPriceRange.min && p.price <= selectedPriceRange.max);
    }
    if (minRating > 0) {
      result = result.filter(p => p.rating >= minRating);
    }
    if (inStockOnly) {
      result = result.filter(p => p.inStock);
    }

    switch (sortBy) {
      case 'price_asc': result.sort((a, b) => a.price - b.price); break;
      case 'price_desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'discount': result.sort((a, b) => b.discount - a.discount); break;
      default: break;
    }

    return result;
  }, [paramSearch, selectedCategories, selectedBrands, selectedPriceRange, minRating, inStockOnly, sortBy]);

  const activeFiltersCount = selectedCategories.length + selectedBrands.length + (selectedPriceRange ? 1 : 0) + (minRating > 0 ? 1 : 0) + (inStockOnly ? 1 : 0);

  const clearAll = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedPriceRange(null);
    setMinRating(0);
    setInStockOnly(false);
  };

  const FilterPanel = () => (
    <aside className="w-full bg-white shadow-sm rounded-sm border border-edge overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-primary">
        <h2 className="text-white font-bold text-sm tracking-wide uppercase">Filters</h2>
        {activeFiltersCount > 0 && (
          <button onClick={clearAll} className="text-white/80 text-xs hover:text-white transition-colors flex items-center gap-1">
            <X size={12} /> Clear All ({activeFiltersCount})
          </button>
        )}
      </div>

      <FilterSection title="Category">
        {ALL_CATS.map(cat => (
          <label key={cat} className="flex items-center gap-2 py-1 cursor-pointer group">
            <input
              type="checkbox"
              checked={selectedCategories.includes(cat)}
              onChange={() => toggleArr(selectedCategories, setSelectedCategories, cat)}
              className="accent-primary"
            />
            <span className="text-sm text-dark capitalize group-hover:text-primary transition-colors">{cat}</span>
          </label>
        ))}
      </FilterSection>

      <FilterSection title="Price Range">
        {PRICE_RANGES.map((range) => (
          <label key={range.label} className="flex items-center gap-2 py-1 cursor-pointer group">
            <input
              type="radio"
              name="price"
              checked={selectedPriceRange?.label === range.label}
              onChange={() => setSelectedPriceRange(range)}
              className="accent-primary"
            />
            <span className="text-sm text-dark group-hover:text-primary transition-colors">{range.label}</span>
          </label>
        ))}
        {selectedPriceRange && (
          <button onClick={() => setSelectedPriceRange(null)} className="text-xs text-sale mt-1 flex items-center gap-1">
            <X size={10} /> Clear price filter
          </button>
        )}
      </FilterSection>

      <FilterSection title="Customer Rating">
        {RATINGS.map(r => (
          <label key={r} className="flex items-center gap-2 py-1 cursor-pointer group">
            <input
              type="radio"
              name="rating"
              checked={minRating === r}
              onChange={() => setMinRating(r)}
              className="accent-primary"
            />
            <span className="text-sm text-dark group-hover:text-primary flex items-center gap-1">
              {r}★ & above
            </span>
          </label>
        ))}
        {minRating > 0 && (
          <button onClick={() => setMinRating(0)} className="text-xs text-sale mt-1 flex items-center gap-1">
            <X size={10} /> Clear rating filter
          </button>
        )}
      </FilterSection>

      <FilterSection title="Brand">
        <div className="max-h-48 overflow-y-auto pr-1">
          {ALL_BRANDS.map(brand => (
            <label key={brand} className="flex items-center gap-2 py-1 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleArr(selectedBrands, setSelectedBrands, brand)}
                className="accent-primary"
              />
              <span className="text-sm text-dark group-hover:text-primary transition-colors">{brand}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Availability" defaultOpen={false}>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={() => setInStockOnly(!inStockOnly)}
            className="accent-primary"
          />
          <span className="text-sm text-dark">In Stock Only</span>
        </label>
      </FilterSection>
    </aside>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-4 bg-white px-4 py-3 rounded-sm shadow-sm border border-edge">
        <div>
          <h1 style={{ fontFamily: 'Urbanist, sans-serif' }} className="text-lg font-bold text-dark">
            {paramSearch ? `Results for "${paramSearch}"` : paramCategory ? paramCategory.charAt(0).toUpperCase() + paramCategory.slice(1) : 'All Products'}
          </h1>
          <p className="text-muted text-xs">{filtered.length} products found</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Mobile filter toggle */}
          <button
            className="lg:hidden flex items-center gap-2 text-sm font-semibold border border-primary text-primary px-3 py-1.5 rounded-sm"
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <SlidersHorizontal size={14} />
            Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
          </button>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="text-sm border border-edge rounded-sm px-3 py-1.5 text-dark bg-white focus:outline-none focus:border-primary"
          >
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-4">
        {/* Filter sidebar – desktop */}
        <div className="hidden lg:block w-60 flex-shrink-0">
          <FilterPanel />
        </div>

        {/* Filter sidebar – mobile */}
        {filtersOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div className="w-72 bg-white overflow-y-auto shadow-xl">
              <FilterPanel />
            </div>
            <div className="flex-1 bg-black/50" onClick={() => setFiltersOpen(false)} />
          </div>
        )}

        {/* Product Grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-sm border border-edge flex flex-col items-center justify-center py-24 gap-4">
              <Search size={48} className="text-edge" />
              <h2 className="text-xl font-semibold text-dark">No products found</h2>
              <p className="text-muted text-sm">Try adjusting your filters or search query</p>
              <button onClick={clearAll} className="bg-primary text-white px-6 py-2 rounded-sm text-sm font-semibold hover:bg-primary-dark transition-colors">
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
