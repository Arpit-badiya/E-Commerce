import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, Truck, Shield } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const originalTotal = cartItems.reduce((s, i) => s + i.product.originalPrice * i.quantity, 0);
  const discount = originalTotal - cartTotal;
  const delivery = cartTotal >= 499 ? 0 : 40;
  const finalTotal = cartTotal + delivery;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col items-center gap-6 text-center">
        <ShoppingBag size={80} className="text-edge" />
        <h1 style={{ fontFamily: 'Urbanist, sans-serif' }} className="text-2xl font-bold text-dark">
          Your cart is empty!
        </h1>
        <p className="text-muted">Add items you love to your cart. Explore thousands of products.</p>
        <Link
          to="/"
          className="bg-primary text-white px-8 py-3 rounded-sm font-bold text-sm hover:bg-primary-dark transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 py-3 sm:py-4">
      <h1 style={{ fontFamily: 'Urbanist, sans-serif' }} className="text-lg sm:text-xl font-bold text-dark mb-3 sm:mb-4">
        My Cart ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-3">
          {cartItems.map(({ product, quantity }) => (
            <div key={product.id} className="bg-white border border-edge rounded-sm p-3 sm:p-4 flex gap-3 sm:gap-4 shadow-sm">
              <Link to={`/product/${product.id}`} className="shrink-0 w-16 sm:w-20 h-16 sm:h-20 border border-edge rounded overflow-hidden bg-gray-50">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </Link>

              <div className="flex-1 min-w-0">
                <p className="text-[10px] sm:text-xs text-muted font-medium uppercase tracking-wide">{product.brand}</p>
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-xs sm:text-sm font-semibold text-dark hover:text-primary transition-colors line-clamp-2 mt-0.5">
                    {product.name}
                  </h3>
                </Link>

                <div className="flex items-baseline gap-1.5 sm:gap-2 mt-1.5 sm:mt-2">
                  <span className="text-dark font-bold text-sm sm:text-base">₹{product.price.toLocaleString('en-IN')}</span>
                  <span className="text-muted text-[10px] sm:text-xs line-through hidden sm:inline">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                  <span className="text-success text-[10px] sm:text-xs font-bold">{product.discount}% off</span>
                </div>

                <div className="flex items-center gap-2 sm:gap-4 mt-2 sm:mt-3">
                  {/* Quantity */}
                  <div className="flex items-center border border-edge rounded-sm overflow-hidden">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="px-2 sm:px-2.5 py-1 hover:bg-shopbg transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="px-2 sm:px-3 py-1 text-xs sm:text-sm font-bold border-x border-edge min-w-[28px] sm:min-w-[36px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="px-2 sm:px-2.5 py-1 hover:bg-shopbg transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="flex items-center gap-1 text-sale text-[10px] sm:text-xs font-semibold hover:bg-sale/5 px-1.5 sm:px-2 py-1 rounded transition-colors"
                  >
                    <Trash2 size={12} /> <span className="hidden sm:inline">Remove</span>
                  </button>
                </div>
              </div>

              <div className="text-right shrink-0 hidden sm:block">
                <p className="text-dark font-bold text-sm">
                  ₹{(product.price * quantity).toLocaleString('en-IN')}
                </p>
                <p className="text-muted text-xs">{quantity} × ₹{product.price.toLocaleString('en-IN')}</p>
              </div>
            </div>
          ))}

          {/* Clear cart */}
          <button
            onClick={clearCart}
            className="text-xs text-muted hover:text-sale flex items-center gap-1 transition-colors mt-2"
          >
            <Trash2 size={12} /> Clear entire cart
          </button>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-edge rounded-sm shadow-sm sticky top-24">
            <div className="px-3 sm:px-4 py-3 border-b border-edge">
              <h2 className="text-muted text-xs sm:text-sm font-bold uppercase tracking-wider">Price Details</h2>
            </div>
            <div className="px-3 sm:px-4 py-3 sm:py-4 space-y-2 sm:space-y-3">
              <div className="flex justify-between text-xs sm:text-sm text-dark">
                <span>Price ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span>₹{originalTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm text-success">
                <span>Discount</span>
                <span>− ₹{discount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm text-dark">
                <span className="flex items-center gap-1">
                  <Truck size={13} /> Delivery
                </span>
                {delivery === 0 ? (
                  <span className="text-success font-semibold">FREE</span>
                ) : (
                  <span>₹{delivery}</span>
                )}
              </div>
              {delivery > 0 && (
                <p className="text-[10px] sm:text-xs text-muted bg-primary-light px-2 py-1.5 rounded">
                  Add ₹{(499 - cartTotal).toLocaleString('en-IN')} more for free delivery
                </p>
              )}

              <div className="border-t border-edge pt-2 sm:pt-3 flex justify-between text-dark font-bold text-sm sm:text-base">
                <span>Total</span>
                <span>₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>

              {discount > 0 && (
                <p className="text-success text-xs sm:text-sm font-semibold bg-success/10 px-2 sm:px-3 py-1.5 sm:py-2 rounded-sm flex items-center gap-1">
                  <Tag size={13} /> You save ₹{discount.toLocaleString('en-IN')}!
                </p>
              )}
            </div>

            <div className="px-3 sm:px-4 pb-3 sm:pb-4">
              <button
                onClick={() => alert('Proceeding to checkout! Backend integration coming soon.')}
                className="w-full bg-accent hover:bg-accent-dark text-white font-bold py-2.5 sm:py-3 rounded-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md text-sm"
              >
                Place Order <ArrowRight size={16} />
              </button>
            </div>

            <div className="px-3 sm:px-4 pb-3 sm:pb-4 flex items-center gap-2 text-muted text-[10px] sm:text-xs">
              <Shield size={12} className="shrink-0" />
              Safe and Secure Payments. Easy returns.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
