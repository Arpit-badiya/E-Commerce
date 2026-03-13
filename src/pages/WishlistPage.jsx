import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/product/ProductCard';

export default function WishlistPage() {
  const { wishlist } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 style={{ fontFamily: 'Urbanist, sans-serif' }} className="text-xl font-bold text-dark mb-4">
        My Wishlist ({wishlist.length})
      </h1>

      {wishlist.length === 0 ? (
        <div className="bg-white border border-edge rounded-sm py-24 flex flex-col items-center gap-6 text-center">
          <Heart size={72} className="text-edge" />
          <h2 className="text-xl font-semibold text-dark">Your wishlist is empty</h2>
          <p className="text-muted text-sm">Save items you love to your wishlist.</p>
          <Link
            to="/"
            className="bg-primary text-white px-8 py-3 rounded-sm font-bold text-sm hover:bg-primary-dark transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {wishlist.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
