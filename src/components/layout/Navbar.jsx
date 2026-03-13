import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, ChevronDown, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { products, navCategories } from '../../data/mockData';

export default function Navbar() {
  const { cartCount, wishlist } = useCart();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    if (query.trim().length > 1) {
      const results = products
        .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 6);
      setSuggestions(results);
    } else {
      setSuggestions([]);
    }
  }, [query]);

  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSuggestions([]);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (product) => {
    navigate(`/product/${product.id}`);
    setQuery('');
    setSuggestions([]);
  };

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Main Nav */}
      <div className="bg-primary">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 h-14 sm:h-16 flex items-center gap-2 sm:gap-4">
          {/* Logo */}
          <Link to="/" className="shrink-0 flex flex-col leading-none mr-1 sm:mr-2">
            <span style={{ fontFamily: 'Urbanist, sans-serif' }} className="text-white text-lg sm:text-2xl font-900 tracking-tight">
              Your<span className="text-accent">Shop</span>
            </span>
            <span className="text-blue-200 text-[8px] sm:text-[10px] font-medium italic hidden xs:inline">Explore. Buy. Love.</span>
          </Link>

          {/* Search */}
          <form
            ref={searchRef}
            onSubmit={handleSearch}
            className="flex-1 relative max-w-xl hidden md:block "
          >
            <div className="flex bg-white rounded-sm overflow-hidden shadow-sm">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for products, brands and more"
                className="flex-1 px-4 py-2.5 text-sm text-dark outline-none"
              />
              <button
                type="submit"
                className="bg-accent hover:bg-accent-dark px-5 text-white transition-colors"
              >
                <Search size={18} />
              </button>
            </div>

            {/* Suggestions Dropdown */}
            {suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white shadow-xl border border-edge rounded-b-sm z-50 mt-0.5">
                {suggestions.map(product => (
                  <button
                    key={product.id}
                    onClick={() => handleSuggestionClick(product)}
                    className="flex items-center gap-3 w-full px-4 py-2.5 hover:bg-primary-light text-left border-b border-edge last:border-none transition-colors"
                  >
                    <img src={product.image} alt={product.name} className="w-8 h-8 object-cover rounded" />
                    <div>
                      <p className="text-sm text-dark font-medium line-clamp-1">{product.name}</p>
                      <p className="text-xs text-muted">{product.category} · ₹{product.price.toLocaleString('en-IN')}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </form>

          {/* Nav actions */}
          <div className="flex items-center gap-0.5 sm:gap-1 ml-1 sm:ml-2">
            {/* Mobile Search Button */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            {/* Login */}
            <Link
              to="/login"
              className="hidden xs:flex flex-col items-center px-2 sm:px-3 py-1 text-white hover:bg-primary-dark rounded transition-colors min-w-[50px] sm:min-w-[70px]"
            >
              <User size={16} sm:size={18} />
              <span className="text-[10px] sm:text-xs font-semibold mt-0.5 hidden sm:block">Login</span>
            </Link>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative flex flex-col items-center px-2 sm:px-3 py-1 text-white hover:bg-primary-dark rounded transition-colors"
            >
              <Heart size={16} sm:size={18} />
              <span className="text-[10px] sm:text-xs font-semibold mt-0.5 hidden sm:block">Wishlist</span>
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-sale text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex flex-col items-center px-2 sm:px-3 py-1 text-white hover:bg-primary-dark rounded transition-colors"
            >
              <ShoppingCart size={16} sm:size={18} />
              <span className="text-[10px] sm:text-xs font-semibold mt-0.5 hidden sm:block">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden text-white px-2"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Category Bar */}
      <div className="bg-primary-dark hidden sm:block border-t border-blue-700">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex items-center gap-0 overflow-x-auto scrollbar-hidden">
            {navCategories.map((cat) => (
              <Link
                key={cat.name}
                to={`/products?category=${cat.slug}`}
                className="shrink-0 text-white/90 hover:text-white hover:bg-blue-700/40 text-sm font-medium px-4 py-2.5 transition-colors whitespace-nowrap"
              >
                {cat.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="sm:hidden bg-white shadow-lg border-t border-edge z-50">
          <div className="px-4 py-3 border-b border-edge">
            <Link to="/login" className="flex items-center gap-2 text-dark font-semibold" onClick={() => setMobileOpen(false)}>
              <User size={18} className="text-primary" /> Login / Sign Up
            </Link>
          </div>
          <nav className="px-4 py-2">
            {navCategories.map((cat) => (
              <Link
                key={cat.name}
                to={`/products?category=${cat.slug}`}
                className="block py-2.5 text-dark text-sm border-b border-edge/50 last:border-none hover:text-primary transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
