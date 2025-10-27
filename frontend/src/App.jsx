import React, { useState } from 'react';
import ProductDashboard from './components/ProductDashboard';
import './App.css';

function App() {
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
}

export default App;
