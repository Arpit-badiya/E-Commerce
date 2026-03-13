import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import TopBanner from './components/layout/TopBanner';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-shopbg">
      <TopBanner />
      <Navbar />
      <main className="flex-1 py-2">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="*" element={
              <div className="max-w-7xl mx-auto px-4 py-24 text-center">
                <h1 style={{ fontFamily: 'Urbanist, sans-serif' }} className="text-4xl font-extrabold text-dark mb-4">404</h1>
                <p className="text-muted mb-6">Page not found</p>
                <a href="/" className="bg-primary text-white px-8 py-3 rounded-sm font-bold text-sm hover:bg-primary-dark transition-colors inline-block">
                  Back to Home
                </a>
              </div>
            } />
          </Routes>
        </Layout>
      </CartProvider>
    </BrowserRouter>
  );
}
