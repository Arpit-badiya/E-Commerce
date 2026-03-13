import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ChevronRight } from 'lucide-react';

const footerLinks = {
  'About': [
    { label: 'About ShopNest', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Corporate Information', href: '/corporate' },
  ],
  'Help': [
    { label: 'Payments', href: '/help/payments' },
    { label: 'Shipping', href: '/help/shipping' },
    { label: 'Cancellation & Returns', href: '/help/returns' },
    { label: 'FAQ', href: '/help/faq' },
  ],
  'Policy': [
    { label: 'Return Policy', href: '/policy/returns' },
    { label: 'Terms Of Use', href: '/policy/terms' },
    { label: 'Security', href: '/policy/security' },
    { label: 'Privacy', href: '/policy/privacy' },
  ],
  'Social': [
    { label: 'Facebook', href: '#', icon: Facebook },
    { label: 'Twitter', href: '#', icon: Twitter },
    { label: 'Instagram', href: '#', icon: Instagram },
    { label: 'YouTube', href: '#', icon: Youtube },
  ],
};

const paymentIcons = ['Visa', 'Mastercard', 'UPI', 'PayTm', 'Net Banking', 'COD', 'EMI'];

export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-8">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8">
          {/* Brand col */}
          <div className="sm:col-span-2 md:col-span-1 lg:col-span-1">
            <Link to="/" className="flex flex-col leading-none mb-3 sm:mb-4">
              <span style={{ fontFamily: 'Urbanist, sans-serif' }} className="text-white text-2xl sm:text-3xl font-900 tracking-tight">
                Your<span className="text-accent">Shop</span>
              </span>
              <span className="text-gray-400 text-xs italic mt-1">Explore. Buy. Love.</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 hidden sm:block">
              India's most trusted online marketplace. Shop millions of products from top brands.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm">
                <Phone size={14} />
                <span className="hidden xs:inline">0012-020-050(Toll Free)</span>
                <span className="xs:hidden">0000-000-000</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm">
                <Mail size={14} />
                <span>support@yourshop.in</span>
              </div>
              <div className="flex items-start gap-2 text-gray-400 text-xs sm:text-sm">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span className="hidden sm:inline">Shajapur M.P.</span>
                
              
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-gray-300 font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">{section}</h3>
              <ul className="space-y-1.5 sm:space-y-2">
                {links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 text-xs sm:text-sm hover:text-white flex items-center gap-1 transition-colors group"
                    >
                      {link.icon && <link.icon size={14} />}
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Strip */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
            <span className="text-gray-400 text-xs sm:text-sm">Safe & Secure Payments:</span>
            <div className="flex flex-wrap gap-1">
              {paymentIcons.map(name => (
                <span
                  key={name}
                  className="bg-gray-700 text-gray-300 text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded font-medium border border-gray-600"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
          <p className="text-gray-500 text-xs sm:text-sm text-center sm:text-right">
            © {new Date().getFullYear()} YourShop Pvt. Ltd. — All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
