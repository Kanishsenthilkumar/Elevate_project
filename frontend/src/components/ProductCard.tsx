import { ShoppingCart, Heart } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../contexts/WishlistContext';

interface Product {
  id: string;
  name: string;
  price: number;
  image_url: string;
  description: string;
  stock: number;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
  isAuthenticated: boolean;
  onAuthRequired: () => void;
}

export function ProductCard({ product, onAddToCart, isAuthenticated, onAuthRequired }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent navigation when clicking Add to Cart
    if (!isAuthenticated) {
      onAuthRequired();
      return;
    }
    onAddToCart(product.id);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent navigation when clicking wishlist
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const inWishlist = isInWishlist(product.id);

  return (
    <div
      className="group relative bg-theme-bg-secondary rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-luxury-hover cursor-pointer h-full flex flex-col border border-theme-border hover:border-theme-border-hover"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="relative aspect-square overflow-hidden bg-theme-bg-tertiary rounded-2xl">
        <img
          src={product.image_url}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        <div
          className={`absolute inset-0 bg-theme-accent/10 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Wishlist Heart Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-2 sm:top-4 right-2 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md transition-all hover:scale-110 ${
            inWishlist ? 'text-red-500' : 'text-theme-text-tertiary hover:text-red-500'
          }`}
        >
          <Heart className={`w-4 h-4 sm:w-5 sm:h-5 transition-all ${
            inWishlist ? 'fill-current scale-110' : ''
          }`} />
        </button>

        {/* Mobile-first Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 sm:gap-2 px-3 sm:px-6 py-2 sm:py-3 bg-theme-accent text-white rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
            isHovered || window.innerWidth < 768 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          } ${product.stock === 0 ? 'bg-theme-text-tertiary cursor-not-allowed' : 'hover:bg-theme-accent-hover hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:scale-105'}`}
        >
          <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="hidden sm:inline">{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
          <span className="sm:hidden">{product.stock === 0 ? 'Out' : 'Add'}</span>
        </button>
      </div>

      <div className="p-4 sm:p-6 flex-1 flex flex-col">
        <h3 className="text-base sm:text-lg font-display font-medium text-theme-text-primary mb-2 line-clamp-2 leading-relaxed">{product.name}</h3>
        <p className="text-xs sm:text-sm text-theme-text-secondary mb-3 sm:mb-4 line-clamp-2 flex-1 font-body">{product.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg sm:text-xl font-display font-semibold text-theme-accent">
            ₹{product.price.toFixed(2)}
          </span>
          <span className="text-xs sm:text-sm text-theme-text-tertiary font-body">
            <span className="hidden sm:inline">{product.stock} in stock</span>
            <span className="sm:hidden">{product.stock}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
