import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../../hooks/redux';
import { ShoppingCart } from 'lucide-react';

export const CartButton: React.FC = () => {
  const { itemCount } = useAppSelector((state) => state.cart);
  const [isAnimating, setIsAnimating] = useState(false);

  // Animate when cart count changes
  React.useEffect(() => {
    if (itemCount > 0) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 300);
      return () => clearTimeout(timer);
    }
  }, [itemCount]);

  return (
    <Link
      to="/cart"
      className="relative p-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all group"
    >
      <ShoppingCart className="w-6 h-6" />
      
      {/* Cart Count Badge */}
      {itemCount > 0 && (
        <span
          className={`absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center transform transition-transform ${
            isAnimating ? 'scale-125' : 'scale-100'
          }`}
        >
          {itemCount > 99 ? '99+' : itemCount}
        </span>
      )}
      
      {/* Hover effect */}
      <div className="absolute inset-0 bg-blue-600 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity" />
    </Link>
  );
};