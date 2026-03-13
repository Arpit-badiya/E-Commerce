import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const messages = [
  '🎉 Big Billion Days — Up to 80% OFF! Use code BILLION80',
  '🚚 Free delivery on orders above ₹499 | Same day delivery available',
  '💳 10% instant discount on HDFC & SBI Bank Cards | No min order',
  '📱 Download ShopNest App — Extra 5% off on all orders!',
];

export default function TopBanner() {
  const [visible, setVisible] = useState(true);
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx(prev => (prev + 1) % messages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div className="bg-dark text-white text-xs py-2 px-4 flex items-center justify-center gap-4 relative">
      <p className="font-medium tracking-wide animate-pulse">{messages[msgIdx]}</p>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
        aria-label="Close banner"
      >
        <X size={14} />
      </button>
    </div>
  );
}
