#!/bin/bash

echo "🧪 Testing Product System..."
echo "============================\n"

# Test Admin API (port 3000)
echo "📍 Testing Admin API (http://localhost:3000/api/products)"
ADMIN_RESPONSE=$(curl -s http://localhost:3000/api/products)
echo "Response: $ADMIN_RESPONSE\n"

# Test Backend API (port 5001)
echo "📍 Testing Backend API (http://localhost:5001/api/products)"
BACKEND_RESPONSE=$(curl -s http://localhost:5001/api/products)
echo "Response: $BACKEND_RESPONSE\n"

# Add sample products via Admin API
echo "➕ Adding sample products via Admin API..."

# Product 1
echo "\n1️⃣  Adding Premium Leather Wallet..."
curl -s -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Premium Leather Wallet",
    "slug": "premium-leather-wallet",
    "description": "Handcrafted genuine leather wallet with multiple card slots and RFID protection. Perfect for everyday use.",
    "price": 49.99,
    "compareAtPrice": 79.99,
    "sku": "WALLET-001",
    "inventoryCount": 50,
    "category": "Accessories",
    "images": ["https://images.unsplash.com/photo-1627123424574-724758594e93"],
    "tags": ["leather", "wallet", "accessories"],
    "isActive": true
  }' | jq '.'

# Product 2
echo "\n2️⃣  Adding Wireless Bluetooth Headphones..."
curl -s -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Wireless Bluetooth Headphones",
    "slug": "wireless-bluetooth-headphones",
    "description": "High-quality wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality.",
    "price": 199.99,
    "compareAtPrice": 299.99,
    "sku": "HEADPHONE-001",
    "inventoryCount": 30,
    "category": "Electronics",
    "images": ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e"],
    "tags": ["electronics", "audio", "wireless"],
    "isActive": true
  }' | jq '.'

# Product 3
echo "\n3️⃣  Adding Organic Cotton T-Shirt..."
curl -s -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Organic Cotton T-Shirt",
    "slug": "organic-cotton-tshirt",
    "description": "Comfortable, eco-friendly organic cotton t-shirt. Soft fabric and perfect fit for casual wear.",
    "price": 29.99,
    "compareAtPrice": 45.00,
    "sku": "TSHIRT-001",
    "inventoryCount": 100,
    "category": "Fashion",
    "images": ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"],
    "tags": ["fashion", "clothing", "organic"],
    "isActive": true
  }' | jq '.'

# Product 4
echo "\n4️⃣  Adding Luxury Scented Candle Set..."
curl -s -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Luxury Scented Candle Set",
    "slug": "luxury-scented-candle-set",
    "description": "Set of 3 premium scented candles in elegant glass jars. Perfect for creating a relaxing atmosphere at home.",
    "price": 39.99,
    "compareAtPrice": 59.99,
    "sku": "CANDLE-SET-001",
    "inventoryCount": 75,
    "category": "Home",
    "images": ["https://images.unsplash.com/photo-1602874801006-808d1d932212"],
    "tags": ["home", "candles", "luxury"],
    "isActive": true
  }' | jq '.'

echo "\n\n✅ Products added! Checking results..."

# Check Admin API again
echo "\n📋 Products in Admin API:"
curl -s http://localhost:3000/api/products | jq 'length'

# Check Backend API
echo "\n📋 Products in Backend API:"
curl -s http://localhost:5001/api/products | jq 'length'

echo "\n✨ Done! Check http://localhost:5173 to see products in frontend"
