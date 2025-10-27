/*
  # Luxe E-commerce Database Schema

  ## Overview
  Creates a complete e-commerce database with products, categories, cart, orders, and user profiles.

  ## New Tables

  ### 1. `profiles`
  User profile information linked to Supabase auth
  - `id` (uuid, primary key) - Links to auth.users
  - `email` (text) - User email
  - `full_name` (text) - User's full name
  - `phone` (text, optional) - Contact phone
  - `created_at` (timestamptz) - Account creation time
  - `updated_at` (timestamptz) - Last update time

  ### 2. `categories`
  Product categories for organization
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Category name
  - `slug` (text) - URL-friendly identifier
  - `description` (text, optional) - Category description
  - `created_at` (timestamptz) - Creation time

  ### 3. `products`
  Main product catalog
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Product name
  - `slug` (text) - URL-friendly identifier
  - `description` (text) - Product description
  - `price` (numeric) - Product price
  - `image_url` (text) - Product image URL
  - `category_id` (uuid) - Links to categories
  - `stock` (integer) - Available quantity
  - `featured` (boolean) - Featured product flag
  - `created_at` (timestamptz) - Creation time
  - `updated_at` (timestamptz) - Last update time

  ### 4. `cart_items`
  Shopping cart for authenticated users
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid) - Links to auth.users
  - `product_id` (uuid) - Links to products
  - `quantity` (integer) - Item quantity
  - `created_at` (timestamptz) - Added to cart time
  - `updated_at` (timestamptz) - Last update time

  ### 5. `orders`
  Customer orders
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid) - Links to auth.users
  - `total` (numeric) - Order total
  - `status` (text) - Order status (pending, processing, shipped, delivered, cancelled)
  - `shipping_address` (jsonb) - Shipping address details
  - `created_at` (timestamptz) - Order creation time
  - `updated_at` (timestamptz) - Last update time

  ### 6. `order_items`
  Individual items within orders
  - `id` (uuid, primary key) - Unique identifier
  - `order_id` (uuid) - Links to orders
  - `product_id` (uuid) - Links to products
  - `quantity` (integer) - Item quantity
  - `price` (numeric) - Price at time of purchase
  - `created_at` (timestamptz) - Creation time

  ## Security
  Row Level Security (RLS) enabled on all tables with appropriate policies:
  - Users can only view and modify their own profiles, cart items, and orders
  - Products and categories are publicly readable
  - Only authenticated users can create orders and cart items
  - Order items inherit permissions from parent orders
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  phone text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Categories are publicly readable"
  ON categories FOR SELECT
  TO public
  USING (true);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text NOT NULL,
  price numeric(10,2) NOT NULL CHECK (price >= 0),
  image_url text NOT NULL,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  stock integer DEFAULT 0 CHECK (stock >= 0),
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are publicly readable"
  ON products FOR SELECT
  TO public
  USING (true);

-- Create cart_items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, product_id)
);

ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own cart items"
  ON cart_items FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own cart items"
  ON cart_items FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own cart items"
  ON cart_items FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own cart items"
  ON cart_items FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  total numeric(10,2) NOT NULL CHECK (total >= 0),
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  shipping_address jsonb NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  quantity integer NOT NULL CHECK (quantity > 0),
  price numeric(10,2) NOT NULL CHECK (price >= 0),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);
CREATE INDEX IF NOT EXISTS idx_cart_items_user ON cart_items(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);

-- Insert sample categories
INSERT INTO categories (name, slug, description) VALUES
  ('Fashion', 'fashion', 'Premium fashion and apparel'),
  ('Accessories', 'accessories', 'Luxury accessories and jewelry'),
  ('Beauty', 'beauty', 'High-end beauty and skincare'),
  ('Home', 'home', 'Designer home decor')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products
INSERT INTO products (name, slug, description, price, image_url, category_id, stock, featured) 
SELECT 
  'Silk Evening Gown',
  'silk-evening-gown',
  'Elegant silk evening gown with intricate detailing. Perfect for formal occasions.',
  899.00,
  'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
  (SELECT id FROM categories WHERE slug = 'fashion'),
  15,
  true
WHERE NOT EXISTS (SELECT 1 FROM products WHERE slug = 'silk-evening-gown');

INSERT INTO products (name, slug, description, price, image_url, category_id, stock, featured) 
SELECT 
  'Diamond Pendant Necklace',
  'diamond-pendant-necklace',
  'Stunning diamond pendant necklace crafted with 18k white gold.',
  2499.00,
  'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=800',
  (SELECT id FROM categories WHERE slug = 'accessories'),
  8,
  true
WHERE NOT EXISTS (SELECT 1 FROM products WHERE slug = 'diamond-pendant-necklace');

INSERT INTO products (name, slug, description, price, image_url, category_id, stock, featured) 
SELECT 
  'Luxury Face Serum',
  'luxury-face-serum',
  'Anti-aging face serum with rare botanical extracts and gold particles.',
  349.00,
  'https://images.pexels.com/photos/3762882/pexels-photo-3762882.jpeg?auto=compress&cs=tinysrgb&w=800',
  (SELECT id FROM categories WHERE slug = 'beauty'),
  25,
  false
WHERE NOT EXISTS (SELECT 1 FROM products WHERE slug = 'luxury-face-serum');

INSERT INTO products (name, slug, description, price, image_url, category_id, stock, featured) 
SELECT 
  'Cashmere Throw Blanket',
  'cashmere-throw-blanket',
  'Ultra-soft cashmere throw blanket in neutral tones.',
  599.00,
  'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
  (SELECT id FROM categories WHERE slug = 'home'),
  12,
  false
WHERE NOT EXISTS (SELECT 1 FROM products WHERE slug = 'cashmere-throw-blanket');

INSERT INTO products (name, slug, description, price, image_url, category_id, stock, featured) 
SELECT 
  'Designer Leather Handbag',
  'designer-leather-handbag',
  'Handcrafted Italian leather handbag with gold hardware.',
  1299.00,
  'https://images.pexels.com/photos/2081199/pexels-photo-2081199.jpeg?auto=compress&cs=tinysrgb&w=800',
  (SELECT id FROM categories WHERE slug = 'accessories'),
  10,
  true
WHERE NOT EXISTS (SELECT 1 FROM products WHERE slug = 'designer-leather-handbag');

INSERT INTO products (name, slug, description, price, image_url, category_id, stock, featured) 
SELECT 
  'Tailored Wool Suit',
  'tailored-wool-suit',
  'Bespoke wool suit with perfect tailoring and premium fabric.',
  1899.00,
  'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800',
  (SELECT id FROM categories WHERE slug = 'fashion'),
  6,
  false
WHERE NOT EXISTS (SELECT 1 FROM products WHERE slug = 'tailored-wool-suit');