import React, { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { Product } from '../types';

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  className?: string;
  showQuantitySelector?: boolean;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({ 
  product, 
  quantity = 1, 
  className = "w-full bg-emerald-600 text-white py-3 px-6 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-2 font-semibold",
  showQuantitySelector = false
}) => {
  const { addToCart } = useCart();
  const [selectedQuantity, setSelectedQuantity] = useState(quantity);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product.inStock) return;
    
    addToCart(product, selectedQuantity);
    setIsAdded(true);
    
    // Reset the "added" state after 2 seconds
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const buttonClass = `${className} ${
    !product.inStock 
      ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
      : isAdded 
        ? 'bg-green-600 hover:bg-green-700' 
        : ''
  }`;

  return (
    <div className="space-y-3">
      {showQuantitySelector && product.inStock && (
        <div className="flex items-center space-x-3">
          <label className="text-sm font-medium text-gray-700">Quantity:</label>
          <select
            value={selectedQuantity}
            onChange={(e) => setSelectedQuantity(Number(e.target.value))}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
        </div>
      )}
      
      <button 
        onClick={handleAddToCart}
        disabled={!product.inStock}
        className={buttonClass}
      >
        {isAdded ? (
          <>
            <Check className="h-5 w-5" />
            <span>Added to Cart!</span>
          </>
        ) : (
          <>
            <ShoppingCart className="h-5 w-5" />
            <span>
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </span>
          </>
        )}
      </button>
    </div>
  );
};

export default AddToCartButton;