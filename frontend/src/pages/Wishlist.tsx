import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowLeft } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

export const Wishlist: React.FC = () => {
  const { wishlistItems, removeFromWishlist, clearWishlist, wishlistCount } = useWishlist();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = async (productId: string) => {
    if (!user) {
      // TODO: Show auth modal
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
    <div className="min-h-screen bg-theme-bg-primary py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link 
              to="/"
              className="p-2 hover:bg-theme-bg-secondary rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-theme-text-secondary" />
            </Link>
            <div>
              <div className="flex items-center gap-3">
                <Heart className="w-7 h-7 text-theme-accent fill-current" />
                <h1 className="text-3xl font-display font-bold text-theme-text-primary">
                  My Wishlist
                </h1>
                {wishlistCount > 0 && (
                  <span className="bg-theme-accent text-white text-sm px-3 py-1 rounded-full font-medium">
                    {wishlistCount} {wishlistCount === 1 ? 'item' : 'items'}
                  </span>
                )}
              </div>
              <p className="text-theme-text-secondary mt-1">
                Your saved favorite products
              </p>
            </div>
          </div>

          {wishlistCount > 0 && (
            <button
              onClick={clearWishlist}
              className="flex items-center gap-2 px-4 py-2 text-theme-text-tertiary hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </button>
          )}
        </div>

        {/* Content */}
        {wishlistItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-theme-bg-tertiary rounded-full flex items-center justify-center mb-6">
              <Heart className="w-12 h-12 text-theme-text-tertiary" />
            </div>
            <h2 className="text-2xl font-display font-semibold text-theme-text-secondary mb-3">
              Your wishlist is empty
            </h2>
            <p className="text-theme-text-tertiary mb-8 max-w-md">
              Discover amazing products and save your favorites by clicking the heart icon.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-theme-accent hover:bg-theme-accent-hover text-white rounded-2xl font-medium transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="bg-theme-bg-secondary rounded-3xl overflow-hidden border border-theme-border hover:shadow-luxury-soft transition-all duration-300 group"
              >
                {/* Product Image */}
                <div className="aspect-square relative overflow-hidden bg-theme-bg-tertiary">
                  <Link to={`/product/${item.id}`}>
                    <img
                      src={item.image_url || item.images?.[0] || '/api/placeholder/300/300'}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  
                  {/* Remove from Wishlist Button */}
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md transition-all hover:scale-110"
                  >
                    <Heart className="w-5 h-5 text-red-500 fill-current" />
                  </button>

                  {/* Out of Stock Badge */}
                  {item.stock === 0 && (
                    <div className="absolute bottom-4 left-4 bg-red-500 text-white text-xs px-3 py-1 rounded-full font-medium">
                      Out of Stock
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="mb-4">
                    <Link 
                      to={`/product/${item.id}`}
                      className="block"
                    >
                      <h3 className="font-medium text-theme-text-primary line-clamp-2 mb-2 hover:text-theme-accent transition-colors">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-theme-text-tertiary text-sm mb-3 line-clamp-1">
                      {item.category}
                    </p>
                    <div className="text-theme-accent font-semibold text-xl">
                      {formatPrice(item.price)}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleAddToCart(item.id)}
                      disabled={item.stock === 0}
                      className="flex-1 bg-theme-accent hover:bg-theme-accent-hover text-white py-3 px-4 rounded-2xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      {item.stock === 0 ? 'Out of Stock' : 'Add to Bag'}
                    </button>
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="p-3 text-theme-text-tertiary hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-2xl transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Actions */}
        {wishlistItems.length > 0 && (
          <div className="mt-12 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-8 py-4 bg-theme-bg-secondary hover:bg-theme-bg-tertiary text-theme-text-primary rounded-2xl font-medium transition-colors border border-theme-border"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};