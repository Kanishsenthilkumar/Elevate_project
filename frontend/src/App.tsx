import { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { CategoryNavigation } from './components/CategoryNavigation';
import { ProductCard } from './components/ProductCard';
import { AuthModal } from './components/AuthModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ProfileModal } from './components/ProfileModal';
import { LocationModal } from './components/LocationModal';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider, useCart } from './contexts/CartContext';
import { WishlistProvider } from './contexts/WishlistContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { productAPI } from './services/api';
import { Sparkles } from 'lucide-react';
import { ProductDetail } from './pages/ProductDetail';
import { Orders } from './pages/Orders';
import LuxuryHomepage from './pages/LuxuryHomepage';
import { Wishlist } from './pages/Wishlist';
import { Settings } from './pages/Settings';
import { WishlistDrawer } from './components/WishlistDrawer';

interface Product {
  _id: string;
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  status: string;
  featured?: boolean;
}

interface Category {
  id: string;
  name: string;
}

function AppContent() {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const location = useLocation();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [showWishlistDrawer, setShowWishlistDrawer] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  
  // Delivery location state
  const [deliveryLocation, setDeliveryLocation] = useState(() => {
    const saved = localStorage.getItem('deliveryLocation');
    return saved ? JSON.parse(saved) : { city: 'Chennai', pincode: '600009' };
  });

  const handleLocationUpdate = (city: string, pincode: string) => {
    const newLocation = { city, pincode };
    setDeliveryLocation(newLocation);
    localStorage.setItem('deliveryLocation', JSON.stringify(newLocation));
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // Update products when category changes
  useEffect(() => {
    if (selectedCategory) {
      fetchProductsByCategory(selectedCategory);
    } else {
      fetchProducts();
    }
  }, [selectedCategory]);

  // Check if we need to open checkout modal from navigation state
  useEffect(() => {
    if (location.state?.openCheckout) {
      setShowCheckoutModal(true);
      // Clear the state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const fetchProducts = async () => {
    // Only show loading on initial load, not on refetch
    if (products.length === 0) {
      setLoading(true);
    }
    try {
      const productsData = await productAPI.getProducts();
      console.log('📦 Products from API:', productsData);
      // Transform MongoDB data to match your frontend structure
      const transformedProducts = productsData.map((product: any) => ({
        ...product,
        id: product._id, // Map _id to id for frontend compatibility
        image_url: product.images?.[0] || '/api/placeholder/300/300', // Use first image or placeholder
        stock: product.inventoryCount || 0 // Map inventoryCount to stock
      }));
      console.log('✅ Setting products:', transformedProducts.length, transformedProducts);
      setProducts(transformedProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
      // Don't clear products on error, keep showing what we have
      if (products.length === 0) {
        setProducts([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchProductsByCategory = async (categoryIdOrName: string) => {
    try {
      // Check if it's a MongoDB ObjectId (24 hex characters) or category name
      const isObjectId = /^[0-9a-fA-F]{24}$/.test(categoryIdOrName);
      
      const filters = isObjectId 
        ? { categoryId: categoryIdOrName }
        : { category: categoryIdOrName };
        
      const productsData = await productAPI.getProducts(filters);
      const transformedProducts = productsData.map((product: any) => ({
        ...product,
        id: product._id,
        image_url: product.images?.[0] || '/api/placeholder/300/300',
        stock: product.inventoryCount || 0
      }));
      setProducts(transformedProducts);
    } catch (error) {
      console.error('Error fetching products by category:', error);
    }
  };

  const fetchCategories = async () => {
    try {
      const categoriesData = await productAPI.getCategories();
      // Transform categories - API now returns objects with _id, name, slug
      const transformedCategories = categoriesData.map((cat: any) => ({
        id: cat._id || cat.id,
        name: cat.name,
        slug: cat.slug || cat.name.toLowerCase()
      }));
      setCategories(transformedCategories);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories([]);
    }
  };

  const handleAddToCart = async (productId: string) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    await addToCart(productId, 1);
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const featuredProducts = products.filter((p) => p.featured);

  return (
    <div className="min-h-screen bg-theme-bg-primary transition-colors duration-300">
      <Header
        onCartClick={() => setShowCartDrawer(true)}
        onWishlistClick={() => setShowWishlistDrawer(true)}
        onAuthClick={() => setShowAuthModal(true)}
        onProfileClick={() => setShowProfileModal(true)}
        onLocationClick={() => setShowLocationModal(true)}
        onSearchChange={setSearchQuery}
        searchQuery={searchQuery}
        location={deliveryLocation}
      />
      
      <CategoryNavigation onCategorySelect={setSelectedCategory} />

      <Routes>
        <Route path="/orders" element={<Orders />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/luxury" element={<LuxuryHomepage />} />
        <Route path="/" element={
      <main>
        <section className="relative py-32 overflow-hidden bg-gradient-to-br from-theme-bg-primary via-theme-bg-secondary to-theme-bg-tertiary text-theme-text-primary">
          <div className="absolute inset-0 opacity-20 dark:opacity-30">
            <div className="absolute top-20 left-20 w-96 h-96 bg-theme-accent rounded-full blur-[120px]" />
            <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-theme-accent-hover rounded-full blur-[150px]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 mb-8 px-6 py-3 bg-theme-bg-secondary/80 backdrop-blur-md rounded-full border border-theme-border shadow-luxury-soft">
                <Sparkles className="w-5 h-5 text-theme-accent" />
                <span className="text-sm font-body font-medium text-theme-text-primary tracking-wide">PREMIUM COLLECTION 2025</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-display font-bold mb-8 tracking-tight">
                <span className="bg-gradient-to-r from-theme-text-primary via-theme-accent to-theme-accent-hover bg-clip-text text-transparent">
                  Discover the Art of Luxury
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-theme-text-secondary mb-12 font-body font-light max-w-3xl mx-auto leading-relaxed">
                Experience timeless elegance with our curated collection of premium products,
                designed for those who appreciate the finer things in life.
              </p>
              <button
                onClick={() =>
                  document
                    .getElementById('products')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="group bg-theme-accent hover:bg-theme-accent-hover text-white px-10 py-5 rounded-full font-semibold text-lg hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] transition-all duration-300 hover:scale-105 inline-flex items-center gap-3"
              >
                Explore Collection
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </button>
            </div>
          </div>
        </section>

        {featuredProducts.length > 0 && (
          <section className="py-16 bg-theme-bg-tertiary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-display font-light text-theme-text-primary mb-8 text-center">
                Featured Products
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredProducts.slice(0, 3).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={() => handleAddToCart(product.id)}
                    isAuthenticated={!!user}
                    onAuthRequired={() => setShowAuthModal(true)}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="products" className="py-16 bg-theme-bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {loading ? (
              <div className="text-center py-16">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-theme-accent" />
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-theme-text-secondary font-body">No products found. Add products through the admin panel.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={() => handleAddToCart(product.id)}
                    isAuthenticated={!!user}
                    onAuthRequired={() => setShowAuthModal(true)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer className="bg-theme-bg-tertiary text-theme-text-primary py-12 border-t border-theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-display font-light mb-2">
            <span className="text-theme-text-primary">LUX</span>
            <span className="text-theme-accent">3</span>
          </h3>
          <p className="text-theme-text-secondary text-sm font-body">Premium shopping experience</p>
        </div>
      </footer>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      <CartDrawer
        isOpen={showCartDrawer}
        onClose={() => setShowCartDrawer(false)}
        onCheckout={() => setShowCheckoutModal(true)}
      />
      <WishlistDrawer
        isOpen={showWishlistDrawer}
        onClose={() => setShowWishlistDrawer(false)}
        onAuthRequired={() => setShowAuthModal(true)}
      />
      <CheckoutModal
        isOpen={showCheckoutModal}
        onClose={() => setShowCheckoutModal(false)}
        onSuccess={() => {
          setShowSuccessMessage(true);
          setTimeout(() => setShowSuccessMessage(false), 5000);
        }}
      />
      <ProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
      />
      <LocationModal
        isOpen={showLocationModal}
        onClose={() => setShowLocationModal(false)}
        currentLocation={deliveryLocation}
        onLocationUpdate={handleLocationUpdate}
      />

      {showSuccessMessage && (
        <div className="fixed bottom-8 right-8 bg-theme-accent text-white px-6 py-4 rounded-2xl shadow-luxury-hover animate-in slide-in-from-bottom duration-300 z-50">
          <p className="font-medium font-body">Order placed successfully!</p>
          <p className="text-sm opacity-90 font-body">Check your profile for order details</p>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <AppContent />
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
