import React from 'react';
import { X, ShoppingBag, Heart, Trash2 } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthRequired?: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({ 
  isOpen, 
  onClose, 
  onAuthRequired 
}) => {
  const { wishlistItems, removeFromWishlist, clearWishlist, wishlistCount } = useWishlist();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = async (productId: string) => {
    if (!user) {
      onAuthRequired?.();
      return;
    }
    await addToCart(productId, 1);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div className={`
        fixed top-0 right-0 h-full w-full max-w-md bg-theme-bg-primary shadow-2xl 
        transform transition-transform duration-300 z-50 border-l border-theme-border
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-theme-border">
            <div className="flex items-center gap-3">
              <Heart className="w-6 h-6 text-theme-accent fill-current" />
              <h2 className="text-xl font-display font-semibold text-theme-text-primary">
                Wishlist
              </h2>
              {wishlistCount > 0 && (
                <span className="bg-theme-accent text-white text-sm px-2 py-1 rounded-full font-medium">
                  {wishlistCount}
                </span>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-theme-bg-secondary rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-theme-text-secondary" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {wishlistItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                <Heart className="w-16 h-16 text-theme-text-tertiary mb-4" />
                <h3 className="text-lg font-medium text-theme-text-secondary mb-2">
                  Your wishlist is empty
                </h3>
                <p className="text-theme-text-tertiary text-sm">
                  Save your favorite items to view them here
                </p>
              </div>
            ) : (
              <div className="p-4 space-y-4">
                {/* Clear All Button */}
                <div className="flex justify-end">
                  <button
                    onClick={clearWishlist}
                    className="text-sm text-theme-text-tertiary hover:text-theme-accent transition-colors flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear All
                  </button>
                </div>

                {/* Wishlist Items */}
                {wishlistItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-theme-bg-secondary rounded-2xl p-4 border border-theme-border hover:shadow-luxury-soft transition-all duration-300"
                  >
                    <div className="flex gap-4">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-theme-bg-tertiary flex-shrink-0">
                        <img
                          src={item.image_url || item.images?.[0] || '/api/placeholder/80/80'}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-theme-text-primary text-sm line-clamp-2 mb-1">
                          {item.name}
                        </h3>
                        <p className="text-theme-text-tertiary text-xs mb-2 line-clamp-1">
                          {item.category}
                        </p>
                        <div className="text-theme-accent font-semibold text-lg mb-3">
                          {formatPrice(item.price)}
                        </div>
                        
                        {/* Actions */}
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleAddToCart(item.id)}
                            disabled={item.stock === 0}
                            className="flex-1 bg-theme-accent hover:bg-theme-accent-hover text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                          >
                            <ShoppingBag className="w-4 h-4" />
                            {item.stock === 0 ? 'Out of Stock' : 'Add to Bag'}
                          </button>
                          <button
                            onClick={() => removeFromWishlist(item.id)}
                            className="p-2 text-theme-text-tertiary hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {wishlistItems.length > 0 && (
            <div className="border-t border-theme-border p-6">
              <button
                onClick={onClose}
                className="w-full bg-theme-bg-secondary hover:bg-theme-bg-tertiary text-theme-text-primary py-3 px-4 rounded-2xl font-medium transition-colors border border-theme-border"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};