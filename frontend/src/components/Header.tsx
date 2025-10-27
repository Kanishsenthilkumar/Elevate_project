import { ShoppingBag, User, LogOut, Search, MapPin, ChevronDown, Package, Globe, Heart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  onCartClick: () => void;
  onWishlistClick: () => void;
  onAuthClick: () => void;
  onProfileClick: () => void;
  onSearchChange: (query: string) => void;
  onLocationClick: () => void;
  searchQuery: string;
  location: { city: string; pincode: string };
}

export function Header({ 
  onCartClick, 
  onWishlistClick,
  onAuthClick, 
  onProfileClick, 
  onSearchChange, 
  onLocationClick,
  searchQuery,
  location 
}: HeaderProps) {
  const { user, signOut } = useAuth();
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);

  return (
    <header className="bg-theme-bg-secondary/95 border-b border-theme-border text-theme-text-primary sticky top-0 z-50 shadow-luxury-soft backdrop-blur-md transition-colors duration-300">
      {/* Top Bar */}
      <div className="border-b border-theme-border">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-16">
          <div className="flex items-center justify-between h-16 sm:h-20 lg:h-24 gap-4 lg:gap-8">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-all duration-300 hover:scale-105 mr-2 sm:mr-8">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-wider">
                <span className="text-theme-text-primary">LUX</span>
                <span className="text-theme-accent">3</span>
              </div>
            </Link>

            {/* Delivery Location */}
            <button 
              onClick={onLocationClick}
              className="hidden lg:flex items-start gap-2 lg:gap-3 hover:bg-theme-bg-tertiary px-3 lg:px-6 py-2 lg:py-4 rounded-lg transition-all duration-300 border border-transparent hover:border-theme-border-hover"
            >
              <MapPin className="w-5 h-5 lg:w-6 lg:h-6 mt-0.5 flex-shrink-0 text-theme-accent" />
              <div className="text-left">
                <div className="text-xs lg:text-sm text-theme-text-secondary">Deliver to {location.city}</div>
                <div className="text-sm lg:text-base font-semibold text-theme-text-primary">{location.pincode}</div>
              </div>
            </button>

            {/* Search Bar */}
            <div className="hidden lg:flex items-center flex-1 max-w-4xl mx-12 group">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search for luxury..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-full px-6 py-4 bg-theme-bg-tertiary border border-theme-border text-theme-text-primary placeholder:text-theme-text-secondary focus:outline-none focus:border-theme-accent focus:ring-1 focus:ring-theme-accent text-base rounded-l-lg transition-all font-body"
                />
              </div>
              <button className="bg-theme-accent hover:bg-theme-accent-hover hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] px-8 py-4 rounded-r-lg transition-all duration-300 text-white font-semibold">
                <Search className="w-6 h-6" />
              </button>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2 sm:gap-4 lg:gap-8">
              {/* Theme Toggle */}
              <div className="hidden sm:block">
                <ThemeToggle />
              </div>
              {/* Language Selector */}
              <button className="hidden lg:flex items-center gap-2 hover:bg-theme-bg-tertiary px-3 lg:px-6 py-2 lg:py-4 rounded-lg transition-all duration-300 border border-transparent hover:border-theme-border-hover group">
                <Globe className="w-4 h-4 lg:w-5 lg:h-5 text-theme-text-secondary group-hover:text-theme-accent transition-colors" />
                <span className="text-sm lg:text-base font-medium text-theme-text-primary">EN</span>
                <ChevronDown className="w-3 h-3 lg:w-4 lg:h-4 text-theme-text-secondary" />
              </button>

              {/* Account & Lists */}
              <div className="relative">
                <button
                  onClick={() => setShowAccountDropdown(!showAccountDropdown)}
                  onBlur={() => setTimeout(() => setShowAccountDropdown(false), 200)}
                  className="flex items-start gap-2 hover:bg-theme-bg-tertiary px-2 sm:px-4 lg:px-6 py-2 lg:py-4 rounded-lg transition-all duration-300 border border-transparent hover:border-theme-border-hover group"
                >
                  <User className="w-4 h-4 lg:w-5 lg:h-5 mt-0.5 text-theme-text-secondary group-hover:text-theme-accent transition-colors" />
                  <div className="text-left hidden sm:block">
                    <div className="text-xs lg:text-sm text-theme-text-secondary">
                      {user ? `Hello, ${user.fullName?.split(' ')[0]}` : 'Hello, Sign in'}
                    </div>
                    <div className="text-sm lg:text-base font-semibold flex items-center gap-1 text-theme-text-primary">
                      Account & Lists
                      <ChevronDown className="w-3 h-3 lg:w-4 lg:h-4 text-theme-text-secondary" />
                    </div>
                  </div>
                </button>

                {/* Dropdown Menu */}
                {showAccountDropdown && (
                  <div className="absolute right-0 mt-2 w-64 bg-theme-bg-secondary text-theme-text-primary rounded-xl shadow-luxury-hover border border-theme-border py-3 z-50">
                    {user ? (
                      <>
                        <button
                          onClick={() => {
                            onProfileClick();
                            setShowAccountDropdown(false);
                          }}
                          className="w-full text-left px-5 py-3 hover:bg-theme-bg-tertiary text-base transition-colors font-medium"
                        >
                          My Account
                        </button>
                        <Link
                          to="/orders"
                          className="block px-5 py-3 hover:bg-theme-bg-tertiary text-base transition-colors font-medium"
                          onClick={() => setShowAccountDropdown(false)}
                        >
                          Orders
                        </Link>
                        <button
                          onClick={() => {
                            onWishlistClick();
                            setShowAccountDropdown(false);
                          }}
                          className="w-full text-left px-5 py-3 hover:bg-theme-bg-tertiary text-base transition-colors font-medium"
                        >
                          Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
                        </button>
                        <div className="border-t border-theme-border my-2"></div>
                        <button
                          onClick={() => {
                            signOut();
                            setShowAccountDropdown(false);
                          }}
                          className="w-full text-left px-5 py-3 hover:bg-theme-bg-tertiary text-base text-red-600 transition-colors font-medium"
                        >
                          Sign Out
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => {
                          onAuthClick();
                          setShowAccountDropdown(false);
                        }}
                        className="w-full text-left px-5 py-3 hover:bg-theme-bg-tertiary text-base font-semibold transition-colors"
                      >
                        Sign In
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Returns & Orders */}
              <Link
                to="/orders"
                className="hidden lg:flex flex-col items-start hover:bg-theme-bg-tertiary px-3 lg:px-6 py-2 lg:py-4 rounded-lg transition-colors"
              >
                <div className="text-xs lg:text-sm text-theme-text-secondary">Returns</div>
                <div className="text-sm lg:text-base font-semibold text-theme-text-primary">& Orders</div>
              </Link>

              {/* Wishlist */}
              <button
                onClick={onWishlistClick}
                className="relative flex items-center gap-2 lg:gap-3 hover:bg-theme-bg-tertiary px-3 sm:px-5 lg:px-7 py-2 lg:py-4 rounded-lg transition-all duration-300 border border-transparent hover:border-theme-border-hover group"
              >
                <div className="relative">
                  <Heart className={`w-6 h-6 lg:w-7 lg:h-7 transition-colors ${
                    wishlistCount > 0 ? 'text-red-500 fill-current' : 'text-theme-text-primary group-hover:text-theme-accent'
                  }`} />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs lg:text-sm rounded-full w-5 h-5 lg:w-6 lg:h-6 flex items-center justify-center font-bold shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                      {wishlistCount}
                    </span>
                  )}
                </div>
                <span className="text-sm lg:text-base font-semibold hidden sm:inline text-theme-text-primary">Wishlist</span>
              </button>

              {/* Cart */}
              <button
                onClick={onCartClick}
                className="relative flex items-center gap-2 lg:gap-3 hover:bg-theme-bg-tertiary px-3 sm:px-5 lg:px-7 py-2 lg:py-4 rounded-lg transition-all duration-300 border border-transparent hover:border-theme-border-hover group"
              >
                <div className="relative">
                  <ShoppingBag className="w-6 h-6 lg:w-7 lg:h-7 text-theme-text-primary group-hover:text-theme-accent transition-colors" />
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-theme-accent text-white text-xs lg:text-sm rounded-full w-5 h-5 lg:w-6 lg:h-6 flex items-center justify-center font-bold shadow-[0_0_10px_rgba(212,175,55,0.5)]">
                      {itemCount}
                    </span>
                  )}
                </div>
                <span className="text-sm lg:text-base font-semibold hidden sm:inline text-theme-text-primary">Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="lg:hidden border-t border-theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <input
              type="text"
              placeholder="Search LUX3"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="flex-1 px-3 sm:px-5 py-2 sm:py-3 bg-theme-bg-tertiary text-theme-text-primary rounded-lg focus:outline-none text-sm sm:text-base border border-theme-border focus:border-theme-accent"
            />
            <div className="sm:hidden">
              <ThemeToggle />
            </div>
            <button className="bg-theme-accent hover:bg-theme-accent-hover p-2 sm:p-3 rounded-lg transition-colors text-white">
              <Search className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
