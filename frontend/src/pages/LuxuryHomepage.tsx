import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Sparkles, Truck, Gift } from 'lucide-react';

interface Category {
  title: string;
  caption: string;
  image: string;
  link: string;
}

const LuxuryHomepage: React.FC = () => {
  const categories: Category[] = [
    {
      title: "Beauty & Wellness",
      caption: "Glow with Grace.",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop",
      link: "/category/beauty-wellness"
    },
    {
      title: "Designer Handbags", 
      caption: "Carry Confidence.",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=400&fit=crop",
      link: "/category/designer-handbags"
    },
    {
      title: "Fine Jewellery",
      caption: "Shine Beyond Time.", 
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=400&fit=crop",
      link: "/category/fine-jewelry"
    },
    {
      title: "Home & Décor",
      caption: "Curate Your Space.",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop", 
      link: "/category/home-decor"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-[#F4EDE4] to-[#E8DCC4]">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-serif text-[#8B6F47] mb-6 tracking-wide">
            LUX3
          </h1>
          <p className="text-2xl md:text-3xl text-[#6B5B73] mb-12 font-light italic">
            "Where Luxury Meets Timeless Style"
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              to="/products"
              className="px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#F7DC6F] text-white rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 font-medium"
            >
              Explore the Collection
            </Link>
            <Link 
              to="/products"
              className="px-8 py-4 border-2 border-[#8B6F47] text-[#8B6F47] rounded-full hover:bg-[#8B6F47] hover:text-white transition-all duration-300 font-medium"
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#8B6F47] rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#8B6F47] rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* 2. Featured Offer Section */}
      <section className="py-16 bg-[#F8F3E9] border-y border-[#E8DCC4]">
        <div className="max-w-6xl mx-auto text-center px-4">
          <div className="inline-block">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4AF37]"></div>
              <Sparkles className="h-6 w-6 text-[#D4AF37]" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4AF37]"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-[#8B6F47] mb-4">
              Exclusive Autumn Edit
            </h2>
            <p className="text-xl text-[#6B5B73] mb-2">
              Up to 30% Off Select Styles
            </p>
            <p className="text-sm text-[#8B6F47] font-light">
              Complimentary Shipping on All Orders Over ₹10,000
            </p>
          </div>
        </div>
      </section>

      {/* 3. Highlighted Categories */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-[#8B6F47] text-center mb-16">
            Discover by Collection
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {categories.map((category, index) => (
              <Link 
                key={index}
                to={category.link}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-500"
              >
                <div className="aspect-[4/3] relative">
                  <img 
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80"></div>
                  
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-2xl font-serif mb-2">{category.title}</h3>
                    <p className="text-sm font-light italic opacity-90">{category.caption}</p>
                  </div>
                  
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <ChevronRight className="h-5 w-5 text-white" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LUX3 Experience Section */}
      <section className="py-20 bg-gradient-to-r from-[#F8F3E9] to-[#F4EDE4]">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-serif text-[#8B6F47] mb-8">
            The LUX3 Experience
          </h2>
          <p className="text-xl text-[#6B5B73] leading-relaxed mb-12 max-w-3xl mx-auto">
            At LUX3, we curate moments of sophistication — timeless fashion, crafted beauty, and elevated living. Every piece tells a story of refinement.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#F7DC6F] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-medium text-[#8B6F47] mb-2">Curated Luxury</h3>
              <p className="text-sm text-[#6B5B73]">Handpicked pieces from world-renowned designers</p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#F7DC6F] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-medium text-[#8B6F47] mb-2">Free Express Shipping</h3>
              <p className="text-sm text-[#6B5B73]">Complimentary delivery on orders over ₹10,000</p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#F7DC6F] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Gift className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-medium text-[#8B6F47] mb-2">Exquisite Packaging</h3>
              <p className="text-sm text-[#6B5B73]">Beautiful presentation worthy of luxury</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Transition to Products */}
      <section className="py-16 relative">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="inline-block">
            <h2 className="text-3xl md:text-4xl font-serif text-[#8B6F47] mb-6">
              Discover the LUX3 Collection
            </h2>
            <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-8"></div>
            
            <button 
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B6F47] to-[#A0845C] text-white rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 font-medium"
            >
              Shop the Collection
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/2 left-10 w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse hidden lg:block"></div>
        <div className="absolute top-1/3 right-16 w-3 h-3 bg-[#F7DC6F] rounded-full animate-pulse hidden lg:block"></div>
        <div className="absolute bottom-1/4 left-1/4 w-1 h-1 bg-[#8B6F47] rounded-full animate-pulse hidden lg:block"></div>
      </section>

      {/* 6. Newsletter Section */}
      <section className="py-16 bg-[#8B6F47] text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-serif mb-4">
            Join the LUX3 Circle
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Receive Exclusive Invites & Early Access
          </p>
          
          <div className="max-w-md mx-auto flex gap-2">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-l-full text-[#8B6F47] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
            <button className="px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#F7DC6F] rounded-r-full hover:shadow-lg transition-all duration-300 font-medium">
              Subscribe
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default LuxuryHomepage;