import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../CartContext';

export const NavbarCart = ({ onCartClick }) => {
  const { getTotalItems } = useCart();
  
  return (
    <button 
      onClick={onCartClick}
      className="relative p-3 text-gray-700 hover:text-teal-600 transition-colors"
    >
      <ShoppingCart className="w-6 h-6" />
      
      {/* Show badge only if cart has items */}
      {getTotalItems() > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
          {getTotalItems()}
        </span>
      )}
    </button>
  );
};

