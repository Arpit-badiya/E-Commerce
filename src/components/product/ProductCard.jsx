import { Heart, ShoppingCart, Star, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

function formatPrice(price) {
  return '₹' + price.toLocaleString('en-IN');
}

export default function ProductCard({ product, size = 'md' }) {
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCart();
  const inWishlist = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  const isSmall = size === 'sm';

  return (
    <div className={`bg-white rounded-sm border border-edge hover:shadow-lg transition-all duration-200 group relative flex flex-col overflow-hidden hover:-translate-y-0.5 ${isSmall ? 'text-xs' : ''}`}>
      {/* Badge */}
      {product.badge && (
        <span className="absolute top-2 left-2 z-10 bg-sale text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide">
          {product.badge}
        </span>
      )}

      {/* Wishlist */}
      <button
        onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
        className={`absolute top-2 right-2 z-10 p-1.5 rounded-full bg-white shadow-sm border border-edge transition-all ${inWishlist ? 'text-sale' : 'text-muted hover:text-sale'}`}
        aria-label="Toggle wishlist"
      >
        <Heart size={14} fill={inWishlist ? 'currentColor' : 'none'} />
      </button>

      {/* Image */}
      <Link to={`/product/${product.id}`} className="block aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </Link>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1 gap-1">
        <Link to={`/product/${product.id}`}>
          <p className="text-xs text-muted font-medium uppercase tracking-wide">{product.brand}</p>
          <h3 className={`text-dark font-medium leading-tight line-clamp-2 hover:text-primary transition-colors mt-0.5 ${isSmall ? 'text-xs' : 'text-sm'}`}>
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-1">
          <span className="flex items-center gap-0.5 bg-success text-white text-xs font-semibold px-1.5 py-0.5 rounded-sm">
            {product.rating}
            <Star size={9} fill="currentColor" />
          </span>
          <span className="text-muted text-xs">({product.reviewCount.toLocaleString('en-IN')})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-1 flex-wrap">
          <span className={`text-dark font-bold ${isSmall ? 'text-sm' : 'text-base'}`}>
            {formatPrice(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <>
              <span className="text-muted text-xs line-through">{formatPrice(product.originalPrice)}</span>
              <span className="text-success text-xs font-bold">{product.discount}% off</span>
            </>
          )}
        </div>

        {/* Stock & delivery */}
        {!product.inStock ? (
          <p className="text-sale text-xs font-semibold">Out of Stock</p>
        ) : (
          <p className="text-success text-xs flex items-center gap-1">
            <Zap size={10} /> Free delivery
          </p>
        )}

        {/* Add to Cart */}
        <button
          onClick={() => addToCart(product)}
          disabled={!product.inStock}
          className={`mt-2 w-full flex items-center justify-center gap-2 py-2 rounded-sm text-sm font-semibold transition-all ${
            inCart
              ? 'bg-success/10 text-success border border-success'
              : product.inStock
              ? 'bg-accent text-white hover:bg-accent-dark active:scale-95'
              : 'bg-edge text-muted cursor-not-allowed'
          }`}
        >
          <ShoppingCart size={14} />
          {inCart ? 'Added to Cart' : product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
}
