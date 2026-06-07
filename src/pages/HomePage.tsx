import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Laptop, Smartphone, Monitor, Headphones, Cpu, ArrowRight, Star, Shield, Truck, RefreshCw, ChevronRight, Zap, Award } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Product, Category, Review, SERVICES } from '../lib/types';
import ProductCard from '../components/ProductCard';

const categoryIcons: Record<string, React.ReactNode> = {
  'Laptops': <Laptop size={28} />,
  'iPhones': <Smartphone size={28} />,
  'Desktops': <Monitor size={28} />,
  'Accessories': <Headphones size={28} />,
  'Computer Parts': <Cpu size={28} />,
};

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [latestProducts, setLatestProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const [featRes, latestRes, catRes, revRes] = await Promise.all([
        supabase.from('products').select('*, category:categories(*)').eq('is_featured', true).order('created_at', { ascending: false }).limit(8),
        supabase.from('products').select('*, category:categories(*)').order('created_at', { ascending: false }).limit(8),
        supabase.from('categories').select('*').order('display_order'),
        supabase.from('reviews').select('*').order('created_at', { ascending: false }).limit(6),
      ]);
      setFeaturedProducts(featRes.data || []);
      setLatestProducts(latestRes.data || []);
      setCategories(catRes.data || []);
      setReviews(revRes.data || []);
      setLoading(false);
    }
    fetchData();
  }, []);

  const defaultReviews: Review[] = [
    { id: '1', name: 'Kwame Asante', rating: 5, comment: 'Got a great laptop at an unbeatable price. Very professional service!', product_id: null, created_at: new Date().toISOString() },
    { id: '2', name: 'Ama Mensah', rating: 4, comment: 'My iPhone was repaired same day. Quality work and fair pricing.', product_id: null, created_at: new Date().toISOString() },
    { id: '3', name: 'Kofi Boateng', rating: 5, comment: 'Swapped my old desktop for a better one. Smooth transaction!', product_id: null, created_at: new Date().toISOString() },
    { id: '4', name: 'Adwoa Darko', rating: 5, comment: 'Best computer shop in Madina. Highly recommend Starget!', product_id: null, created_at: new Date().toISOString() },
  ];

  const displayReviews = reviews.length > 0 ? reviews : defaultReviews;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative gradient-dark overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-primary-500/20 text-primary-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                <Zap size={12} /> Ghana's Trusted Tech Marketplace
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
                Computers &
                <span className="text-gradient bg-gradient-to-r from-primary-300 to-primary-500 bg-clip-text"> Accessories</span>
              </h1>
              <p className="text-gray-300 text-lg mb-8 max-w-lg leading-relaxed">
                Sell | Buy | Swap | Repair. Quality laptops, iPhones, desktops, and accessories at the best prices in Ghana.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <Link to="/shop" className="btn-primary flex items-center gap-2">
                  Shop Now <ArrowRight size={16} />
                </Link>
                <a href="https://wa.me/233557610988" target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex items-center gap-2">
                  WhatsApp Us
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Products', value: '500+' },
                  { label: 'Happy Clients', value: '2K+' },
                  { label: 'Locations', value: '4' },
                ].map(stat => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero images */}
            <div className="hidden lg:grid grid-cols-2 gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-2xl animate-float">
                  <img src="https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Laptop" className="w-full h-48 object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-2xl animate-float" style={{ animationDelay: '0.5s' }}>
                  <img src="https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Gaming" className="w-full h-36 object-cover" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-2xl animate-float" style={{ animationDelay: '0.7s' }}>
                  <img src="https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=400" alt="iPhone" className="w-full h-36 object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-2xl animate-float" style={{ animationDelay: '0.9s' }}>
                  <img src="https://images.pexels.com/photos/3266700/pexels-photo-3266700.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Keyboard" className="w-full h-48 object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-primary-600 py-4 overflow-hidden">
        <div className="flex items-center gap-8 animate-marquee whitespace-nowrap">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 text-white text-sm font-semibold">
              <span className="flex items-center gap-2"><Zap size={14} /> UP TO 25% DISCOUNT</span>
              <span className="text-primary-200">|</span>
              <span>FREE DIAGNOSTICS ON REPAIRS</span>
              <span className="text-primary-200">|</span>
              <span>BUY | SELL | SWAP | REPAIR</span>
              <span className="text-primary-200">|</span>
              <span>WHATSAPP: 0557610988</span>
              <span className="text-primary-200">|</span>
            </div>
          ))}
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-8 border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: <Truck size={20} />, title: 'Fast Delivery', desc: 'Across Ghana' },
              { icon: <Shield size={20} />, title: 'Warranty', desc: 'On all products' },
              { icon: <RefreshCw size={20} />, title: 'Swap Deals', desc: 'Trade & upgrade' },
              { icon: <Award size={20} />, title: 'Trusted', desc: '2K+ happy clients' },
            ].map(badge => (
              <div key={badge.title} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                  {badge.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{badge.title}</div>
                  <div className="text-xs text-gray-500">{badge.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
              <p className="text-sm text-gray-500 mt-1">Find exactly what you need</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.slug}`}
                className="group bg-white border border-gray-100 rounded-xl p-5 text-center card-hover animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-3 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                  {categoryIcons[cat.name] || <Cpu size={28} />}
                </div>
                <h3 className="font-semibold text-sm text-gray-900 group-hover:text-primary-600 transition-colors">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
              <p className="text-sm text-gray-500 mt-1">Hand-picked deals for you</p>
            </div>
            <Link to="/shop?featured=true" className="text-primary-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl overflow-hidden">
                  <div className="aspect-[4/3] skeleton" />
                  <div className="p-3 space-y-2">
                    <div className="h-4 skeleton rounded" />
                    <div className="h-6 skeleton rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {featuredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Latest Arrivals */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Latest Arrivals</h2>
              <p className="text-sm text-gray-500 mt-1">Fresh stock just landed</p>
            </div>
            <Link to="/shop" className="text-primary-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl overflow-hidden">
                  <div className="aspect-[4/3] skeleton" />
                  <div className="p-3 space-y-2">
                    <div className="h-4 skeleton rounded" />
                    <div className="h-6 skeleton rounded w-2/3" />
                  </div>
                </div>
                ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {latestProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Repair Services */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Repair Services</h2>
            <p className="text-sm text-gray-500 max-w-md mx-auto">Professional repair services for all your devices. Fast turnaround, quality parts.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SERVICES.map((service, i) => (
              <Link
                key={service.name}
                to="/repairs"
                className="bg-white rounded-xl p-5 text-center card-hover group animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-3 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                  {service.icon === 'Laptop' && <Laptop size={22} />}
                  {service.icon === 'Smartphone' && <Smartphone size={22} />}
                  {service.icon === 'Cpu' && <Cpu size={22} />}
                  {service.icon === 'Monitor' && <Monitor size={22} />}
                  {service.icon === 'HardDrive' && <Cpu size={22} />}
                </div>
                <h3 className="font-semibold text-xs text-gray-900 group-hover:text-primary-600 transition-colors">{service.name}</h3>
                <p className="text-[10px] text-gray-500 mt-1 line-clamp-2">{service.desc}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/repairs" className="btn-primary inline-flex items-center gap-2">
              Request Repair <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Customer Reviews</h2>
            <p className="text-sm text-gray-500">What our customers say about us</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {displayReviews.map((review, i) => (
              <div key={review.id} className="bg-white border border-gray-100 rounded-xl p-5 card-hover animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={14} className={s < review.rating ? 'fill-accent-400 text-accent-400' : 'text-gray-200'} />
                  ))}
                </div>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">"{review.comment}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-gray-900">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 gradient-dark">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Upgrade?</h2>
          <p className="text-gray-300 mb-8">Whether you're buying, selling, swapping, or repairing - we've got you covered.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/shop" className="btn-primary">Browse Products</Link>
            <a href="https://wa.me/233557610988" target="_blank" rel="noopener noreferrer" className="btn-whatsapp">WhatsApp Us</a>
            <Link to="/contact" className="btn-secondary border-white text-white hover:bg-white/10">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
