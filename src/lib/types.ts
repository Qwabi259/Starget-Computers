export interface Product {
  id: string;
  name: string;
  brand: string;
  category_id: string | null;
  price: number;
  discount_price: number | null;
  description: string;
  specifications: Record<string, string>;
  images: string[];
  quantity: number;
  condition: 'New' | 'Used' | 'Refurbished';
  location: string;
  whatsapp_number: string;
  is_featured: boolean;
  created_at: string;
  category?: Category;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  display_order: number;
  created_at: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image_url: string;
  link_url: string;
  is_active: boolean;
  display_order: number;
  created_at: string;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  product_id: string | null;
  quantity: number;
  total_price: number;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
  created_at: string;
  product?: Product;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  product_id: string | null;
  created_at: string;
}

export interface AdminUser {
  id: string;
  username: string;
  password_hash: string;
  created_at: string;
}

export const WHATSAPP_NUMBER = '233557610988';
export const WHATSAPP_DEFAULT_MSG = encodeURIComponent('Hello Starget Computers, I am interested in this product.');

export const LOCATIONS = [
  'Accra, Madina Zongo Junction',
  'Bantama Health Insurance',
  'KNUST Ayeduase Station',
  'KNUST Ayeduase New Site Supermarket Junction',
];

export const SERVICES = [
  { name: 'Laptop Repair', icon: 'Laptop', desc: 'Professional laptop diagnostics and repair for all brands.' },
  { name: 'Phone Repair', icon: 'Smartphone', desc: 'Screen replacement, battery swap, and more for iPhones & Androids.' },
  { name: 'Hardware Upgrade', icon: 'Cpu', desc: 'RAM, SSD, GPU upgrades to boost performance.' },
  { name: 'Software Installation', icon: 'Monitor', desc: 'OS installation, drivers, and productivity software setup.' },
  { name: 'Data Recovery', icon: 'HardDrive', desc: 'Recover lost files from damaged drives and devices.' },
  { name: 'Screen Replacement', icon: 'Monitor', desc: 'Laptop and phone screen replacement with OEM parts.' },
];

export const PRODUCT_CONDITIONS = ['New', 'Used', 'Refurbished'] as const;
