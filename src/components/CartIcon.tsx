import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const CartIcon: React.FC = () => {
  const { state } = useCart();

  return (
    <Link 
      to="/cart" 
      className="relative p-2 text-gray-700 hover:text-emerald-600 transition-colors"
    >
      <ShoppingCart className="h-6 w-6" />
      {state.itemCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
          {state.itemCount > 99 ? '99+' : state.itemCount}
        </span>
      )}
    </Link>
  );
};

export default CartIcon;