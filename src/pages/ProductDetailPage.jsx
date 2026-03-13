import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Heart, ShoppingCart, Zap, Shield, RefreshCw, Truck, ChevronRight, Minus, Plus } from 'lucide-react';
import { products } from '../data/mockData';
import { useCart } from '../context/CartContext';
import ProductSection from '../components/home/ProductSection';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          size={14}
          fill={i <= Math.round(rating) ? '#FF9800' : 'none'}
          className={i <= Math.round(rating) ? 'text-warning' : 'text-edge'}
        />
      ))}
    </div>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-2xl font-bold text-dark mb-4">Product not found</p>
        <Link to="/" className="text-primary hover:underline">Back to Home</Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  // Generate variant images
  const images = Array.from({ length: 4 }, (_, i) =>
    `${product.image}?seed=${product.id}-${i}&sig=${i}`
  );
  // Fix: use a proper picsum seed approach
  const variantImages = [
    product.image,
    `https://picsum.photos/seed/${product.id}b/300/300`,
    `https://picsum.photos/seed/${product.id}c/300/300`,
    `https://picsum.photos/seed/${product.id}d/300/300`,
  ];

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 8);

  const savings = product.originalPrice - product.price;

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-xs text-muted mb-4 flex-wrap">
        <Link to="/" className="hover:text-primary">Home</Link>
        <ChevronRight size={12} />
        <Link to={`/products?category=${product.category}`} className="hover:text-primary capitalize">{product.category}</Link>
        <ChevronRight size={12} />
        <span className="text-dark line-clamp-1">{product.name}</span>
      </nav>

      <div className="bg-white rounded-sm shadow-sm border border-edge p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-1">
            <div className="flex gap-3">
              {/* Thumbnails */}
              <div className="hidden sm:flex flex-col gap-2">
                {variantImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-14 h-14 rounded border-2 overflow-hidden transition-all ${selectedImage === i ? 'border-primary' : 'border-edge hover:border-primary/50'}`}
                  >
                    <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* Main Image */}
              <div className="flex-1 aspect-square border border-edge rounded-sm overflow-hidden bg-gray-50">
                <img
                  src={variantImages[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Action Buttons (mobile/sticky-like area) */}
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => { addToCart(product, quantity); }}
                disabled={!product.inStock}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-sm text-sm font-bold transition-all active:scale-95 ${
                  inCart ? 'bg-success/10 text-success border-2 border-success'
                  : product.inStock ? 'bg-accent text-white hover:bg-accent-dark shadow-md'
                  : 'bg-edge text-muted cursor-not-allowed'
                }`}
              >
                <ShoppingCart size={16} />
                {inCart ? 'Go to Cart' : 'Add to Cart'}
              </button>
              <button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-sm text-sm font-bold bg-primary text-white hover:bg-primary-dark transition-all active:scale-95 shadow-md disabled:bg-edge disabled:text-muted disabled:cursor-not-allowed"
              >
                <Zap size={16} />
                Buy Now
              </button>
            </div>
          </div>

          {/* Middle: Product Info */}
          <div className="lg:col-span-1">
            <p className="text-muted text-xs font-semibold uppercase tracking-wider">{product.brand}</p>
            <h1 style={{ fontFamily: 'Urbanist, sans-serif' }} className="text-dark text-xl font-bold leading-snug mt-1 mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center gap-1 bg-success text-white text-sm font-semibold px-2.5 py-1 rounded-sm">
                {product.rating} <Star size={12} fill="currentColor" />
              </span>
              <StarRating rating={product.rating} />
              <span className="text-muted text-sm">{product.reviewCount.toLocaleString('en-IN')} ratings</span>
            </div>

            <div className="border-t border-edge pt-4">
              {/* Price */}
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-dark text-3xl font-bold">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-muted text-base line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-success font-bold text-base">{product.discount}% off</span>
                  </>
                )}
              </div>
              {savings > 0 && (
                <p className="text-success text-sm mt-1">
                  You save: ₹{savings.toLocaleString('en-IN')}
                </p>
              )}
            </div>

            {/* Description */}
            <p className="text-dark/80 text-sm leading-relaxed mt-4">{product.description}</p>

            {/* Sizes (if applicable) */}
            {product.sizes && (
              <div className="mt-4">
                <p className="text-sm font-semibold text-dark mb-2">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button key={size} className="border border-edge px-3 py-1.5 text-sm text-dark rounded-sm hover:border-primary hover:text-primary transition-colors">
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors (if applicable) */}
            {product.colors && (
              <div className="mt-4">
                <p className="text-sm font-semibold text-dark mb-2">Color</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => (
                    <button key={color} className="border border-edge px-3 py-1.5 text-xs text-dark rounded-sm hover:border-primary hover:text-primary transition-colors">
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty */}
            <div className="mt-4 flex items-center gap-3">
              <p className="text-sm font-semibold text-dark">Quantity</p>
              <div className="flex items-center border border-edge rounded-sm overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-shopbg transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="px-4 py-2 text-sm font-bold border-x border-edge min-w-[40px] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                  className="px-3 py-2 hover:bg-shopbg transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Wishlist */}
            <button
              onClick={() => toggleWishlist(product)}
              className={`mt-4 flex items-center gap-2 text-sm font-semibold transition-colors ${inWishlist ? 'text-sale' : 'text-muted hover:text-sale'}`}
            >
              <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
              {inWishlist ? 'Saved to Wishlist' : 'Save to Wishlist'}
            </button>
          </div>

          {/* Right: Delivery & Offers */}
          <div className="lg:col-span-1 space-y-4">
            {/* Delivery */}
            <div className="bg-shopbg rounded-sm p-4 border border-edge">
              <h3 className="text-sm font-bold text-dark mb-3">Delivery & Services</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Truck size={16} className="text-success mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-dark">Free Delivery</p>
                    <p className="text-xs text-muted">Delivery by Tomorrow if ordered in 4 hrs</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <RefreshCw size={16} className="text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-dark">7 Days Return</p>
                    <p className="text-xs text-muted">Easy returns within 7 days</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield size={16} className="text-warning mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-dark">1 Year Warranty</p>
                    <p className="text-xs text-muted">Manufacturer warranty included</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Offers */}
            <div className="bg-white rounded-sm p-4 border border-edge">
              <h3 className="text-sm font-bold text-dark mb-3">Available Offers</h3>
              <ul className="space-y-2.5">
                {[
                  { icon: '💳', text: '10% off on HDFC Bank Cards. T&C apply.' },
                  { icon: '🏦', text: 'No cost EMI from ₹' + Math.round(product.price / 6).toLocaleString('en-IN') + '/month' },
                  { icon: '🎁', text: 'Extra 5% off on app purchase' },
                  { icon: '🔄', text: 'Get up to ₹5,000 off on exchange' },
                ].map((offer, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-dark">
                    <span className="text-base leading-none">{offer.icon}</span>
                    <span>{offer.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specs */}
            {product.specs && (
              <div className="bg-white rounded-sm p-4 border border-edge">
                <h3 className="text-sm font-bold text-dark mb-3">Specifications</h3>
                <table className="w-full text-xs">
                  <tbody>
                    {Object.entries(product.specs).map(([key, val]) => (
                      <tr key={key} className="border-b border-edge last:border-none">
                        <td className="py-1.5 pr-3 text-muted font-medium w-2/5">{key}</td>
                        <td className="py-1.5 text-dark">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="mt-4">
          <ProductSection
            title="Similar Products"
            subtitle={`More from ${product.category}`}
            products={related}
            viewAllLink={`/products?category=${product.category}`}
            accentColor="#1560BD"
          />
        </div>
      )}
    </div>
  );
}
