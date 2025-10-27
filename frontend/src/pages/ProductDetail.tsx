import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Star, Truck, Shield, RefreshCw, X, ZoomIn, ZoomOut, Camera, Upload, ThumbsUp, ThumbsDown, MoreHorizontal } from 'lucide-react';
import { productsApi } from '../lib/api';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { ProductCard } from '../components/ProductCard';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  inventoryCount: number;
  category?: string;
  categoryId?: string;
  tags?: string[];
  sku: string;
}

interface Review {
  _id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  images?: string[];
  helpful: number;
  notHelpful: number;
  createdAt: string;
  verified: boolean;
}

interface ReviewForm {
  rating: number;
  title: string;
  comment: string;
  images: File[];
}

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showImageModal, setShowImageModal] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  
  // Similar products state
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [similarLoading, setSimilarLoading] = useState(false);
  
  // Reviews state
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState<ReviewForm>({
    rating: 5,
    title: '',
    comment: '',
    images: []
  });
  const [previewImages, setPreviewImages] = useState<string[]>([]);

  useEffect(() => {
    if (id) {
      fetchProduct(id);
      fetchReviews(id);
    }
  }, [id]);

  const fetchProduct = async (productId: string) => {
    setLoading(true);
    try {
      const data = await productsApi.getById(productId);
      setProduct(data);
      // Fetch similar products based on category
      if (data.categoryId) {
        fetchSimilarProducts(data.categoryId, productId);
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSimilarProducts = async (categoryId: string, currentProductId: string) => {
    setSimilarLoading(true);
    try {
      const allProducts = await productsApi.getAll();
      const similarProducts = allProducts
        .filter((p: Product) => p.categoryId === categoryId && p._id !== currentProductId)
        .slice(0, 8); // Show max 8 similar products
      setSimilarProducts(similarProducts);
    } catch (error) {
      console.error('Error fetching similar products:', error);
    } finally {
      setSimilarLoading(false);
    }
  };

  const fetchReviews = async (productId: string) => {
    setReviewsLoading(true);
    try {
      // Generate product-specific reviews based on product ID and details
      const mockReviews = generateProductSpecificReviews(productId, product);
      setReviews(mockReviews);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setReviewsLoading(false);
    }
  };

  const generateProductSpecificReviews = (productId: string, productData: Product | null): Review[] => {
    if (!productData) return [];

    // Create a seed based on product ID for consistent but unique reviews
    const seed = productId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const random = (min: number, max: number) => {
      const x = Math.sin(seed * 9.8) * 10000;
      return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
    };

    const reviewerNames = [
      'Sarah Johnson', 'Michael Chen', 'Emily Rodriguez', 'David Kim', 'Jessica Brown',
      'Alex Wilson', 'Maria Garcia', 'James Smith', 'Lisa Wang', 'Robert Taylor',
      'Anna Martinez', 'Chris Lee', 'Rachel Green', 'Tom Anderson', 'Sophie Miller'
    ];

    const avatars = [
      'https://images.unsplash.com/photo-1494790108755-2616b169f65a?w=40&h=40&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=40&h=40&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face'
    ];

    // Product-specific review templates based on price range and category
    const getReviewTemplates = () => {
      const isExpensive = productData.price > 1000;
      const isLuxury = productData.category?.toLowerCase().includes('luxury') || 
                      productData.name.toLowerCase().includes('premium') ||
                      productData.tags?.some(tag => ['luxury', 'premium', 'high-end'].includes(tag.toLowerCase()));

      if (isLuxury || isExpensive) {
        return {
          positive: [
            { title: 'Outstanding quality!', comment: `This ${productData.name.toLowerCase()} exceeded my expectations. The craftsmanship is impeccable and worth every penny.` },
            { title: 'Luxury at its finest', comment: `The attention to detail in this product is remarkable. Feels premium and looks stunning.` },
            { title: 'Worth the investment', comment: `Initially hesitant about the price, but the quality justifies the cost. Absolutely love it!` },
            { title: 'Impressive build quality', comment: `The materials used are top-notch. You can immediately tell this is a premium product.` }
          ],
          neutral: [
            { title: 'Good but pricey', comment: `The product is well-made but quite expensive. Good quality overall, though.` },
            { title: 'Decent luxury item', comment: `Nice product with good features. The price point is high but reasonable for the quality.` }
          ]
        };
      } else {
        return {
          positive: [
            { title: 'Great value for money!', comment: `Really happy with this purchase. The ${productData.name.toLowerCase()} works perfectly and looks great.` },
            { title: 'Excellent product', comment: `Exactly what I was looking for. Good quality and fast shipping. Highly recommend!` },
            { title: 'Very satisfied', comment: `The product matches the description perfectly. Great quality for the price.` },
            { title: 'Perfect choice', comment: `Love this ${productData.name.toLowerCase()}! It has everything I needed and more.` }
          ],
          neutral: [
            { title: 'Good product overall', comment: `Solid product with good features. Works as expected, no major complaints.` },
            { title: 'Does the job', comment: `Functional and well-built. Good value for what you pay.` }
          ]
        };
      }
    };

    const templates = getReviewTemplates();
    const allTemplates = [...templates.positive, ...templates.neutral];
    const numReviews = random(2, 6); // Generate 2-6 reviews per product
    const reviews: Review[] = [];

    for (let i = 0; i < numReviews; i++) {
      const templateIndex = (seed + i) % allTemplates.length;
      const template = allTemplates[templateIndex];
      const nameIndex = (seed + i * 3) % reviewerNames.length;
      const avatarIndex = (seed + i * 7) % avatars.length;
      
      // Bias toward positive ratings for luxury/expensive items
      const isExpensive = productData.price > 1000;
      const ratingBias = isExpensive ? 1 : 0;
      const baseRating = random(3, 5) + ratingBias;
      const rating = Math.min(5, baseRating);

      const daysAgo = random(1, 90);
      const reviewDate = new Date();
      reviewDate.setDate(reviewDate.getDate() - daysAgo);

      reviews.push({
        _id: `${productId}-review-${i}`,
        userId: `user-${seed + i}`,
        userName: reviewerNames[nameIndex],
        userAvatar: avatars[avatarIndex],
        rating,
        title: template.title,
        comment: template.comment,
        images: random(1, 10) > 7 ? [productData.images[0]] : [], // 30% chance of having images
        helpful: random(1, 20),
        notHelpful: random(0, 3),
        createdAt: reviewDate.toISOString(),
        verified: random(1, 10) > 3 // 70% chance of being verified
      });
    }

    // Sort by most recent first
    return reviews.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  };

  const handleAddToCart = async () => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }
    if (!product) return;

    await addToCart(product._id, quantity);
    alert('Added to cart!');
  };

  const handleBuyNow = async () => {
    if (!user) {
      alert('Please login to purchase');
      return;
    }
    if (!product) return;

    await addToCart(product._id, quantity);
    // Navigate back to home and trigger checkout
    navigate('/', { state: { openCheckout: true } });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length + reviewForm.images.length > 5) {
      alert('You can upload maximum 5 images');
      return;
    }

    const newImages = [...reviewForm.images, ...files];
    setReviewForm({ ...reviewForm, images: newImages });

    // Create preview URLs
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImages(prev => [...prev, e.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    const newImages = reviewForm.images.filter((_, i) => i !== index);
    const newPreviews = previewImages.filter((_, i) => i !== index);
    setReviewForm({ ...reviewForm, images: newImages });
    setPreviewImages(newPreviews);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to write a review');
      return;
    }

    try {
      // In a real app, this would upload images and submit to API
      console.log('Submitting review:', reviewForm);
      alert('Review submitted successfully!');
      
      // Reset form
      setReviewForm({ rating: 5, title: '', comment: '', images: [] });
      setPreviewImages([]);
      setShowReviewForm(false);
      
      // Refresh reviews
      if (id) {
        fetchReviews(id);
      }
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Error submitting review. Please try again.');
    }
  };

  const handleReviewHelpful = (reviewId: string, helpful: boolean) => {
    // In a real app, this would call the API
    console.log(`Marking review ${reviewId} as ${helpful ? 'helpful' : 'not helpful'}`);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderStars = (rating: number, interactive = false, onRate?: (rating: number) => void) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <button
            key={i}
            onClick={() => interactive && onRate && onRate(i + 1)}
            className={`${interactive ? 'cursor-pointer hover:scale-110' : ''} transition-transform`}
            disabled={!interactive}
          >
            <Star
              size={interactive ? 24 : 16}
              className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
            />
          </button>
        ))}
      </div>
    );
  };

  const openImageModal = () => {
    console.log('Opening image modal...'); // Debug log
    setShowImageModal(true);
    setZoomLevel(1);
  };

  const closeImageModal = () => {
    setShowImageModal(false);
    setZoomLevel(1);
  };

  const zoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.5, 3));
  };

  const zoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.5, 0.5));
  };

  // Keyboard navigation for image modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!showImageModal) return;

      switch (e.key) {
        case 'Escape':
          closeImageModal();
          break;
        case 'ArrowLeft':
          if (product?.images && product.images.length > 1) {
            setSelectedImage(prev => prev > 0 ? prev - 1 : product.images.length - 1);
          }
          break;
        case 'ArrowRight':
          if (product?.images && product.images.length > 1) {
            setSelectedImage(prev => prev < product.images.length - 1 ? prev + 1 : 0);
          }
          break;
        case '+':
        case '=':
          e.preventDefault();
          zoomIn();
          break;
        case '-':
          e.preventDefault();
          zoomOut();
          break;
      }
    };

    if (showImageModal) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [showImageModal, product]);

  // Reset zoom when switching images
  useEffect(() => {
    if (showImageModal) {
      setZoomLevel(1);
    }
  }, [selectedImage, showImageModal]);

  if (loading) {
    return (
      <div className="min-h-screen bg-theme-bg-primary flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-theme-accent" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-theme-bg-primary flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-light text-theme-text-primary mb-4">Product not found</h2>
          <button
            onClick={() => navigate('/')}
            className="text-theme-accent hover:text-theme-accent-hover flex items-center gap-2 mx-auto transition-colors"
          >
            <ArrowLeft size={20} />
            Back to products
          </button>
        </div>
      </div>
    );
  }

  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-theme-bg-primary">
      {/* Header with back button */}
      <div className="bg-theme-bg-secondary border-b border-theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-theme-text-secondary hover:text-theme-text-primary transition-colors"
          >
            <ArrowLeft size={20} />
            Back to products
          </button>
        </div>
      </div>

      {/* Product details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image gallery */}
          <div className="space-y-4">
            {/* Main image */}
            <div 
              className="aspect-square bg-theme-bg-tertiary rounded-2xl overflow-hidden border-2 border-theme-border cursor-pointer group relative hover:shadow-2xl hover:border-theme-accent transition-all duration-300"
              onClick={() => {
                console.log('Image container clicked, showImageModal:', showImageModal);
                openImageModal();
              }}
            >
              <img
                src={product.images[selectedImage] || '/api/placeholder/600/600'}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 pointer-events-none"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="bg-white/95 backdrop-blur-sm rounded-full p-4 shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                  <ZoomIn size={28} className="text-gray-900" />
                </div>
              </div>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-black/80 text-white text-sm px-3 py-2 rounded-lg shadow-lg">
                  🔍 Click to view larger
                </div>
              </div>
            </div>

            {/* Thumbnail images */}
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    onDoubleClick={() => {
                      setSelectedImage(idx);
                      openImageModal();
                    }}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer group relative ${
                      selectedImage === idx
                        ? 'border-theme-accent'
                        : 'border-theme-border hover:border-theme-accent/60'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <ZoomIn size={16} className="text-white drop-shadow" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div className="space-y-6">
            {/* Category & SKU */}
            <div className="flex items-center gap-4 text-sm text-theme-text-secondary">
              {product.category && (
                <span className="bg-theme-accent/20 text-theme-accent px-3 py-1 rounded-full">{product.category}</span>
              )}
              <span>SKU: {product.sku}</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl font-light text-theme-text-primary">{product.name}</h1>

            {/* Rating (placeholder) */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm text-theme-text-secondary">(4.8 out of 5)</span>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-light text-theme-accent">
                  ₹{product.price.toFixed(2)}
                </span>
                {product.compareAtPrice && (
                  <>
                    <span className="text-2xl text-theme-text-secondary line-through">
                      ₹{product.compareAtPrice.toFixed(2)}
                    </span>
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-medium">
                      {discount}% OFF
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm text-theme-text-secondary">Inclusive of all taxes</p>
            </div>

            {/* Stock status */}
            <div className="flex items-center gap-2">
              {product.inventoryCount > 0 ? (
                <span className="text-green-400 font-medium">In Stock ({product.inventoryCount} available)</span>
              ) : (
                <span className="text-red-400 font-medium">Out of Stock</span>
              )}
            </div>

            {/* Quantity selector */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-theme-text-primary">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-theme-border hover:bg-theme-accent/10 text-theme-text-primary transition-colors"
                >
                  -
                </button>
                <span className="text-lg font-medium w-12 text-center text-theme-text-primary">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.inventoryCount, quantity + 1))}
                  disabled={quantity >= product.inventoryCount}
                  className="w-10 h-10 rounded-lg border border-theme-border hover:bg-theme-accent/10 text-theme-text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                disabled={product.inventoryCount === 0}
                className="flex-1 flex items-center justify-center gap-2 bg-transparent border-2 border-theme-accent text-theme-accent py-4 rounded-lg font-medium hover:bg-theme-accent/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.inventoryCount === 0}
                className="flex-1 bg-theme-accent hover:bg-theme-accent-hover text-white py-4 rounded-lg font-medium hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Buy Now
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-theme-border">
              <div className="text-center">
                <Truck className="w-8 h-8 mx-auto mb-2 text-theme-accent" />
                <p className="text-xs text-theme-text-secondary">Free Shipping</p>
              </div>
              <div className="text-center">
                <Shield className="w-8 h-8 mx-auto mb-2 text-theme-accent" />
                <p className="text-xs text-theme-text-secondary">Secure Payment</p>
              </div>
              <div className="text-center">
                <RefreshCw className="w-8 h-8 mx-auto mb-2 text-theme-accent" />
                <p className="text-xs text-theme-text-secondary">Easy Returns</p>
              </div>
            </div>

            {/* Description */}
            <div className="pt-6 border-t border-theme-border space-y-4">
              <h2 className="text-2xl font-light text-theme-text-primary">Product Description</h2>
              <p className="text-theme-text-secondary leading-relaxed">{product.description}</p>
            </div>

            {/* Tags */}
            {product.tags && product.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-6 border-t border-theme-border">
                {product.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-theme-accent/10 text-theme-accent px-3 py-1 rounded-full text-sm border border-theme-border"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Similar Products Section */}
      {similarProducts.length > 0 && (
        <div className="bg-theme-bg-secondary py-16 border-t border-theme-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-light text-theme-text-primary mb-4">You might also like</h2>
              <p className="text-theme-text-secondary">Discover more products from our luxury collection</p>
            </div>
            
            {similarLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-theme-bg-tertiary animate-pulse rounded-lg h-80 border border-theme-border" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {similarProducts.map((similarProduct) => (
                  <ProductCard
                    key={similarProduct._id}
                    product={{
                      id: similarProduct._id,
                      name: similarProduct.name,
                      price: similarProduct.price,
                      image_url: similarProduct.images[0] || '/api/placeholder/300/300',
                      description: similarProduct.description,
                      stock: similarProduct.inventoryCount
                    }}
                    onAddToCart={() => addToCart(similarProduct._id, 1)}
                    isAuthenticated={!!user}
                    onAuthRequired={() => alert('Please login to add to cart')}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Reviews Section */}
      <div className="bg-theme-bg-primary py-16 border-t border-theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Reviews Header */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-light text-theme-text-primary">Customer Reviews</h2>
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="bg-theme-accent hover:bg-theme-accent-hover text-white px-6 py-3 rounded-lg font-medium hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
              >
                Write a Review
              </button>
            </div>

            {/* Review Summary */}
            <div className="bg-theme-bg-secondary rounded-xl p-8 shadow-sm border border-theme-border">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-5xl font-light text-theme-accent">4.6</div>
                    <div>
                      {renderStars(5)}
                      <p className="text-theme-text-secondary mt-1">{reviews.length} reviews</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {[5, 4, 3, 2, 1].map(rating => (
                      <div key={rating} className="flex items-center gap-3">
                        <span className="text-sm text-theme-text-secondary w-8">{rating}★</span>
                        <div className="flex-1 bg-theme-bg-tertiary rounded-full h-2">
                          <div 
                            className="bg-theme-accent h-2 rounded-full" 
                            style={{ width: `${rating === 5 ? 70 : rating === 4 ? 20 : 5}%` }}
                          />
                        </div>
                        <span className="text-sm text-theme-text-secondary w-12">
                          {rating === 5 ? '70%' : rating === 4 ? '20%' : '5%'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-theme-text-secondary">
                    <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">✓ Verified Purchase</span>
                    <span>{Math.floor(reviews.length * 0.8)} verified purchases</span>
                  </div>
                  <div className="text-sm text-theme-text-secondary">
                    <p>• Quality: 4.8/5</p>
                    <p>• Value: 4.5/5</p>
                    <p>• Shipping: 4.9/5</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Review Form */}
          {showReviewForm && (
            <div className="bg-theme-bg-secondary rounded-xl p-8 shadow-sm mb-8 border border-theme-border">
              <h3 className="text-xl font-medium text-theme-text-primary mb-6">Write Your Review</h3>
              <form onSubmit={handleSubmitReview} className="space-y-6">
                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-theme-text-primary mb-2">Rating</label>
                  {renderStars(reviewForm.rating, true, (rating) => 
                    setReviewForm({ ...reviewForm, rating })
                  )}
                </div>

                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-theme-text-primary mb-2">Title</label>
                  <input
                    type="text"
                    value={reviewForm.title}
                    onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                    className="w-full px-4 py-2 bg-theme-bg-tertiary border border-theme-border text-theme-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent focus:border-theme-accent placeholder:text-theme-text-tertiary"
                    placeholder="Summarize your review"
                    required
                  />
                </div>

                {/* Comment */}
                <div>
                  <label className="block text-sm font-medium text-theme-text-primary mb-2">Review</label>
                  <textarea
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 bg-theme-bg-tertiary border border-theme-border text-theme-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent focus:border-theme-accent placeholder:text-theme-text-tertiary"
                    placeholder="Share your thoughts about this product"
                    required
                  />
                </div>

                {/* Photo Upload */}
                <div>
                  <label className="block text-sm font-medium text-theme-text-primary mb-2">Photos (Optional)</label>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 bg-theme-accent/10 hover:bg-theme-accent/20 text-theme-accent px-4 py-2 rounded-lg cursor-pointer transition-colors border border-theme-border">
                      <Camera size={20} />
                      <span>Add Photos</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                    <span className="text-xs text-theme-text-secondary">Up to 5 photos, max 5MB each</span>
                  </div>
                  
                  {/* Preview Images */}
                  {previewImages.length > 0 && (
                    <div className="flex gap-3 mt-4 flex-wrap">
                      {previewImages.map((preview, index) => (
                        <div key={index} className="relative">
                          <img
                            src={preview}
                            alt={`Preview ${index + 1}`}
                            className="w-20 h-20 object-cover rounded-lg border"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit Buttons */}
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="bg-theme-accent hover:bg-theme-accent-hover text-white px-8 py-3 rounded-lg font-medium hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
                  >
                    Submit Review
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(false)}
                    className="bg-theme-bg-tertiary text-theme-text-primary px-8 py-3 rounded-lg font-medium hover:bg-theme-bg-primary transition-colors border border-theme-border"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Reviews List */}
          <div className="space-y-6">
            {reviewsLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="bg-theme-bg-secondary p-6 rounded-xl animate-pulse border border-theme-border">
                    <div className="h-4 bg-theme-bg-tertiary rounded w-1/4 mb-4"></div>
                    <div className="h-20 bg-theme-bg-tertiary rounded"></div>
                  </div>
                ))}
              </div>
            ) : (
              reviews.map((review) => (
                <div key={review._id} className="bg-theme-bg-secondary rounded-xl p-8 shadow-sm border border-theme-border">
                  <div className="flex items-start gap-6">
                    {/* User Avatar */}
                    <div className="flex-shrink-0">
                      {review.userAvatar ? (
                        <img
                          src={review.userAvatar}
                          alt={review.userName}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-theme-accent/20 rounded-full flex items-center justify-center">
                          <span className="text-theme-accent font-medium">
                            {review.userName.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h4 className="font-medium text-theme-text-primary">{review.userName}</h4>
                            {review.verified && (
                              <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">✓ Verified</span>
                            )}
                          </div>
                          <div className="flex items-center gap-3">
                            {renderStars(review.rating)}
                            <span className="text-sm text-theme-text-secondary">{formatDate(review.createdAt)}</span>
                          </div>
                        </div>
                        <button className="text-theme-text-secondary hover:text-theme-text-primary">
                          <MoreHorizontal size={20} />
                        </button>
                      </div>

                      {/* Review Content */}
                      <h5 className="font-medium text-theme-text-primary mb-2">{review.title}</h5>
                      <p className="text-theme-text-secondary leading-relaxed mb-4">{review.comment}</p>

                      {/* Review Images */}
                      {review.images && review.images.length > 0 && (
                        <div className="flex gap-3 mb-4 flex-wrap">
                          {review.images.map((image, index) => (
                            <img
                              key={index}
                              src={image}
                              alt={`Review photo ${index + 1}`}
                              className="w-24 h-24 object-cover rounded-lg border cursor-pointer hover:scale-105 transition-transform"
                              onClick={() => {
                                // Could open image in modal
                                console.log('Open review image:', image);
                              }}
                            />
                          ))}
                        </div>
                      )}

                      {/* Helpful Buttons */}
                      <div className="flex items-center gap-6 pt-4 border-t border-theme-border">
                        <button
                          onClick={() => handleReviewHelpful(review._id, true)}
                          className="flex items-center gap-2 text-theme-text-secondary hover:text-theme-accent transition-colors"
                        >
                          <ThumbsUp size={16} />
                          <span className="text-sm">Helpful ({review.helpful})</span>
                        </button>
                        <button
                          onClick={() => handleReviewHelpful(review._id, false)}
                          className="flex items-center gap-2 text-theme-text-secondary hover:text-theme-accent transition-colors"
                        >
                          <ThumbsDown size={16} />
                          <span className="text-sm">Not helpful ({review.notHelpful})</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Amazon-Style Image Modal */}
      {showImageModal && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center"
          style={{ zIndex: 9999 }}
          onClick={closeImageModal}
        >
          {/* Modal Container */}
          <div className="relative max-w-4xl max-h-screen p-8">
            
            {/* Close Button - Top Right */}
            <button
              onClick={closeImageModal}
              className="absolute top-4 right-4 bg-theme-text-primary text-theme-bg-primary rounded-full p-2 hover:bg-theme-text-secondary transition-colors"
              style={{ zIndex: 10001 }}
            >
              <X size={20} />
            </button>

            {/* Simple Image Display */}
            <div 
              className="bg-theme-bg-secondary rounded-lg p-4 max-w-4xl max-h-[80vh] flex items-center justify-center border border-theme-border"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={product.images[selectedImage] || '/api/placeholder/600/600'}
                alt={product.name}
                className="max-w-full max-h-full object-contain"
                style={{
                  maxWidth: '80vw',
                  maxHeight: '80vh'
                }}
              />
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
