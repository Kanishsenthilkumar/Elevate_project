import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useTheme } from './contexts/ThemeContext';
import { ShoppingBagIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline';

// Import components
import LuxuryHomepage from './pages/LuxuryHomepage';
import ProductDashboard from './components/ProductDashboard';
import ProductDetail from './pages/ProductDetail';
import './App.css';

// Navigation Component
const Navigation = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isDarkMode 
        ? 'bg-slate-900/95 backdrop-blur-sm border-b border-slate-700' 
        : 'bg-white/95 backdrop-blur-sm border-b border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <h1 className={`text-2xl font-serif tracking-wide ${
              isDarkMode ? 'text-amber-400' : 'text-[#8B6F47]'
            }`}>
              LUX3
            </h1>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`font-medium transition-colors ${
                isDarkMode 
                  ? 'text-gray-300 hover:text-amber-400' 
                  : 'text-gray-700 hover:text-[#8B6F47]'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/products" 
              className={`font-medium transition-colors ${
                isDarkMode 
                  ? 'text-gray-300 hover:text-amber-400' 
                  : 'text-gray-700 hover:text-[#8B6F47]'
              }`}
            >
              Products
            </Link>
            <Link 
              to="/admin" 
              className={`font-medium transition-colors ${
                isDarkMode 
                  ? 'text-gray-300 hover:text-amber-400' 
                  : 'text-gray-700 hover:text-[#8B6F47]'
              }`}
            >
              Admin
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${
                isDarkMode 
                  ? 'text-amber-400 hover:bg-slate-800' 
                  : 'text-[#8B6F47] hover:bg-gray-100'
              }`}
            >
              {isDarkMode ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
            </button>

            {/* Shopping Bag */}
            <button className={`p-2 rounded-full transition-colors ${
              isDarkMode 
                ? 'text-gray-300 hover:text-amber-400 hover:bg-slate-800' 
                : 'text-gray-700 hover:text-[#8B6F47] hover:bg-gray-100'
            }`}>
              <ShoppingBagIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Main App Component
function AppWithRouting() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navigation />
        
        {/* Main Content with top padding for fixed nav */}
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<LuxuryHomepage />} />
            <Route path="/products" element={<ProductDashboard />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

// Admin Dashboard Component (existing functionality)
const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Luxe Admin</h1>
              <p className="text-sm text-gray-500">Product Management Dashboard</p>
            </div>
            <nav className="flex space-x-4">
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Products</a>
              <a href="#" className="text-gray-500 hover:text-gray-700">Orders</a>
              <a href="#" className="text-gray-500 hover:text-gray-700">Customers</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <ProductDashboard />
      </main>
    </div>
  );
};

export default AppWithRouting;