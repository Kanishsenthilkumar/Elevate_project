import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  isActive: boolean;
}

interface CategoryNavigationProps {
  onCategorySelect?: (category: string) => void;
}

export function CategoryNavigation({ onCategorySelect }: CategoryNavigationProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    // Update selected category based on URL
    const searchParams = new URLSearchParams(location.search);
    const categoryFromUrl = searchParams.get('category') || 'All';
    setSelectedCategory(categoryFromUrl);
  }, [location.search]);

  const fetchCategories = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/categories');
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = (categoryName: string, categoryId?: string) => {
    setSelectedCategory(categoryName);
    
    // Update URL with category parameter
    const searchParams = new URLSearchParams(location.search);
    if (categoryName === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', categoryName);
    }
    
    const newUrl = location.pathname + (searchParams.toString() ? `?${searchParams.toString()}` : '');
    navigate(newUrl);
    
    // Notify parent component with categoryId for proper filtering
    if (onCategorySelect) {
      if (categoryName === 'All') {
        onCategorySelect('');
      } else {
        // Pass the categoryId for proper backend filtering
        onCategorySelect(categoryId || categoryName);
      }
    }
  };

  const scrollContainer = (direction: 'left' | 'right') => {
    const container = document.getElementById('category-nav');
    if (container) {
      const scrollAmount = 200;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (loading) {
    return (
      <div className="bg-theme-bg-tertiary border-b border-theme-border">
        <div className="max-w-[1920px] mx-auto px-8 sm:px-12 lg:px-16">
          <div className="flex items-center justify-center py-4">
            <div className="animate-pulse text-theme-text-secondary font-body">Loading categories...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-theme-bg-tertiary/95 border-b border-theme-border sticky top-[6rem] z-40 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-[1920px] mx-auto px-8 sm:px-12 lg:px-16">
        <div className="relative flex items-center py-4">
          {/* Left Scroll Button */}
          <button
            onClick={() => scrollContainer('left')}
            className="hidden md:flex items-center justify-center w-10 h-10 bg-theme-bg-secondary/80 hover:bg-theme-bg-secondary border border-theme-border hover:border-theme-border-hover rounded-full transition-all duration-300 mr-4 z-10 shadow-luxury-soft"
          >
            <ChevronLeft className="w-5 h-5 text-theme-text-primary" />
          </button>

          {/* Categories Container */}
          <div
            id="category-nav"
            className="flex-1 overflow-x-auto scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex items-center gap-2 pb-1">
              {/* All Categories Button */}
              <button
                onClick={() => handleCategoryClick('All')}
                className={`flex-shrink-0 px-6 py-3 rounded-full font-display font-medium text-base transition-all duration-300 border-2 ${
                  selectedCategory === 'All'
                    ? 'bg-theme-accent text-white border-theme-accent shadow-[0_0_20px_rgba(212,175,55,0.4)] transform scale-105'
                    : 'bg-theme-bg-secondary text-theme-text-primary border-theme-border hover:bg-theme-accent/10 hover:border-theme-accent hover:text-theme-accent hover:scale-105'
                }`}
              >
                All Products
              </button>

              {/* Category Buttons */}
              {categories.map((category) => (
                <button
                  key={category._id}
                  onClick={() => handleCategoryClick(category.name, category._id)}
                  className={`flex-shrink-0 px-6 py-3 rounded-full font-display font-medium text-base transition-all duration-300 border-2 ${
                    selectedCategory === category.name
                      ? 'bg-theme-accent text-white border-theme-accent shadow-[0_0_20px_rgba(212,175,55,0.4)] transform scale-105'
                      : 'bg-theme-bg-secondary text-theme-text-primary border-theme-border hover:bg-theme-accent/10 hover:border-theme-accent hover:text-theme-accent hover:scale-105'
                  }`}
                  title={category.description}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Right Scroll Button */}
          <button
            onClick={() => scrollContainer('right')}
            className="hidden md:flex items-center justify-center w-10 h-10 bg-theme-bg-secondary/80 hover:bg-theme-bg-secondary border border-theme-border hover:border-theme-border-hover rounded-full transition-all duration-300 ml-4 z-10 shadow-luxury-soft"
          >
            <ChevronRight className="w-5 h-5 text-theme-text-primary" />
          </button>
        </div>
      </div>

      {/* Custom styles for hiding scrollbar */}
      <style dangerouslySetInnerHTML={{
        __html: `
          #category-nav {
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none; /* Firefox */
            -ms-overflow-style: none; /* Internet Explorer 10+ */
          }
          #category-nav::-webkit-scrollbar {
            display: none; /* Safari and Chrome */
          }
        `
      }} />
    </div>
  );
}