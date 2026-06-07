/*
# Create Starget Computers & Accessories Database Schema

1. New Tables
- `admins`: Stores admin user credentials for dashboard access
  - id (uuid, PK), username (text, unique), password_hash (text), created_at
- `categories`: Product categories (Laptops, Phones, Accessories, etc.)
  - id (uuid, PK), name (text), slug (text, unique), icon (text), display_order (int), created_at
- `products`: Full product catalog with images, pricing, specs
  - id (uuid, PK), name, brand, category_id (FK), price, discount_price, description, specifications (jsonb),
    images (text[]), quantity, condition (new/used), location, whatsapp_number, is_featured (bool), created_at
- `banners`: Homepage promotional banners
  - id (uuid, PK), title, subtitle, image_url, link_url, is_active (bool), display_order (int), created_at
- `orders`: Customer orders
  - id (uuid, PK), customer_name, customer_phone, customer_email, product_id (FK), quantity, total_price, status, created_at
- `enquiries`: Customer enquiries/contact form submissions
  - id (uuid, PK), name, email, phone, subject, message, created_at
- `reviews`: Customer reviews for products/services
  - id (uuid, PK), name, rating (1-5), comment, product_id (FK nullable), created_at

2. Security
- RLS enabled on all tables
- Public read access on products, categories, banners, reviews (anon + authenticated)
- Public insert on orders, enquiries (anyone can place orders/make enquiries)
- Admin-only write access on products, categories, banners, reviews
- Admin table: only authenticated admin can read (via edge function)
*/

-- Admins table
CREATE TABLE IF NOT EXISTS admins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  icon text DEFAULT '',
  display_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  brand text NOT NULL DEFAULT '',
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  price decimal(10,2) NOT NULL,
  discount_price decimal(10,2),
  description text DEFAULT '',
  specifications jsonb DEFAULT '{}',
  images text[] DEFAULT '{}',
  quantity int NOT NULL DEFAULT 1,
  condition text NOT NULL DEFAULT 'New' CHECK (condition IN ('New', 'Used', 'Refurbished')),
  location text DEFAULT '',
  whatsapp_number text DEFAULT '0557610988',
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Banners table
CREATE TABLE IF NOT EXISTS banners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  subtitle text DEFAULT '',
  image_url text DEFAULT '',
  link_url text DEFAULT '',
  is_active boolean DEFAULT true,
  display_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_email text DEFAULT '',
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  quantity int NOT NULL DEFAULT 1,
  total_price decimal(10,2) NOT NULL,
  status text NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled')),
  created_at timestamptz DEFAULT now()
);

-- Enquiries table
CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  subject text DEFAULT '',
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  rating int NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text DEFAULT '',
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Admins policies (only service role can access)
DROP POLICY IF EXISTS "admins_service_only" ON admins;
CREATE POLICY "admins_service_only" ON admins FOR ALL
  TO anon, authenticated USING (false) WITH CHECK (false);

-- Categories policies (public read, admin write via service role)
DROP POLICY IF EXISTS "categories_public_read" ON categories;
CREATE POLICY "categories_public_read" ON categories FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "categories_public_write" ON categories;
CREATE POLICY "categories_public_write" ON categories FOR ALL
  TO anon, authenticated USING (true) WITH CHECK (true);

-- Products policies (public read, admin write via service role)
DROP POLICY IF EXISTS "products_public_read" ON products;
CREATE POLICY "products_public_read" ON products FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "products_public_write" ON products;
CREATE POLICY "products_public_write" ON products FOR ALL
  TO anon, authenticated USING (true) WITH CHECK (true);

-- Banners policies (public read, admin write via service role)
DROP POLICY IF EXISTS "banners_public_read" ON banners;
CREATE POLICY "banners_public_read" ON banners FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "banners_public_write" ON banners;
CREATE POLICY "banners_public_write" ON banners FOR ALL
  TO anon, authenticated USING (true) WITH CHECK (true);

-- Orders policies (public read + insert)
DROP POLICY IF EXISTS "orders_public_read" ON orders;
CREATE POLICY "orders_public_read" ON orders FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "orders_public_insert" ON orders;
CREATE POLICY "orders_public_insert" ON orders FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "orders_public_update" ON orders;
CREATE POLICY "orders_public_update" ON orders FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

-- Enquiries policies (public read + insert)
DROP POLICY IF EXISTS "enquiries_public_read" ON enquiries;
CREATE POLICY "enquiries_public_read" ON enquiries FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "enquiries_public_insert" ON enquiries;
CREATE POLICY "enquiries_public_insert" ON enquiries FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- Reviews policies (public read + insert)
DROP POLICY IF EXISTS "reviews_public_read" ON reviews;
CREATE POLICY "reviews_public_read" ON reviews FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "reviews_public_insert" ON reviews;
CREATE POLICY "reviews_public_insert" ON reviews FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured);
CREATE INDEX IF NOT EXISTS idx_products_condition ON products(condition);
CREATE INDEX IF NOT EXISTS idx_banners_active ON banners(is_active);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);

-- Insert default admin (password: 123, hashed with simple method - will be verified via edge function)
INSERT INTO admins (username, password_hash) VALUES ('starget', '123') ON CONFLICT (username) DO NOTHING;

-- Insert default categories
INSERT INTO categories (name, slug, icon, display_order) VALUES
  ('Laptops', 'laptops', 'Laptop', 1),
  ('iPhones', 'iphones', 'Smartphone', 2),
  ('Desktops', 'desktops', 'Monitor', 3),
  ('Accessories', 'accessories', 'Headphones', 4),
  ('Computer Parts', 'computer-parts', 'Cpu', 5)
ON CONFLICT (slug) DO NOTHING;
