import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Phone, MessageCircle, ChevronLeft, ChevronRight, MapPin, Clock, Tag, Shield, Info } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Product, WHATSAPP_NUMBER } from '../lib/types';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProduct() {
      if (!id) return;
      const { data } = await supabase.from('products').select('*, category:categories(*)').eq('id', id).maybeSingle();
      if (data) {
        setProduct(data);
        // Fetch related
        if (data.category_id) {
          const { data: rel } = await supabase.from('products').select('*, category:categories(*)').eq('category_id', data.category_id).neq('id', data.id).limit(4);
          setRelated(rel || []);
        }
      }
      setLoading(false);
    }
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-28 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="aspect-[4/3] skeleton rounded-2xl" />
            <div className="space-y-4">
              <div className="h-8 skeleton rounded w-3/4" />
              <div className="h-6 skeleton rounded w-1/3" />
              <div className="h-10 skeleton rounded w-1/4" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-28 pb-12 text-center">
        <h2 className="text-xl font-bold text-gray-600">Product not found</h2>
        <Link to="/shop" className="btn-primary mt-4 inline-block">Browse Products</Link>
      </div>
    );
  }

  const images = product.images?.length > 0 ? product.images : ['https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=800'];
  const hasDiscount = product.discount_price && product.discount_price < product.price;
  const discountPercent = hasDiscount ? Math.round(((product.price - product.discount_price!) / product.price) * 100) : 0;
  const finalPrice = product.discount_price || product.price;
  const whatsappMsg = encodeURIComponent(`Hello Starget Computers, I am interested in: ${product.name} - GH₵${finalPrice.toLocaleString()}`);

  const specs = product.specifications && typeof product.specifications === 'object' ? product.specifications as Record<string, string> : {};

  return (
    <div className="min-h-screen pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-primary-600">Home</Link>
          <ChevronRight size={14} />
          <Link to="/shop" className="hover:text-primary-600">Shop</Link>
          {product.category && (
            <>
              <ChevronRight size={14} />
              <Link to={`/shop?category=${product.category.slug}`} className="hover:text-primary-600">{product.category.name}</Link>
            </>
          )}
          <ChevronRight size={14} />
          <span className="text-gray-900 font-medium truncate">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Images */}
          <div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 mb-3">
              <img src={images[currentImage]} alt={product.name} className="w-full h-full object-cover" />
              {hasDiscount && (
                <span className="absolute top-4 left-4 bg-error-500 text-white text-sm font-bold px-3 py-1 rounded-lg">
                  -{discountPercent}% OFF
                </span>
              )}
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImage(i => (i - 1 + images.length) % images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setCurrentImage(i => (i + 1) % images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${i === currentImage ? 'border-primary-600' : 'border-transparent'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="animate-fade-in-up">
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-md ${product.condition === 'New' ? 'bg-success-500 text-white' : 'bg-accent-400 text-gray-900'}`}>
                {product.condition}
              </span>
              {product.is_featured && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-primary-600 text-white flex items-center gap-1">
                  <Tag size={10} /> Featured
                </span>
              )}
              {product.quantity > 0 && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-success-50 text-success-600">In Stock</span>
              )}
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            {product.brand && <p className="text-sm text-gray-500 mb-4">Brand: <span className="font-medium text-gray-700">{product.brand}</span></p>}

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-extrabold text-primary-600">GH&#8373;{finalPrice.toLocaleString()}</span>
              {hasDiscount && (
                <span className="text-lg text-gray-400 line-through">GH&#8373;{product.price.toLocaleString()}</span>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <div className="mb-6">
                <h3 className="font-semibold text-sm text-gray-900 mb-2">Description</h3>
                <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{product.description}</p>
              </div>
            )}

            {/* Specs */}
            {Object.keys(specs).length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-sm text-gray-900 mb-2">Specifications</h3>
                <div className="bg-gray-50 rounded-lg divide-y divide-gray-100">
                  {Object.entries(specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between px-4 py-2.5 text-sm">
                      <span className="text-gray-500">{key}</span>
                      <span className="text-gray-900 font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Meta */}
            <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-500">
              {product.location && (
                <span className="flex items-center gap-1"><MapPin size={14} /> {product.location}</span>
              )}
              <span className="flex items-center gap-1"><Clock size={14} /> Posted {new Date(product.created_at).toLocaleDateString()}</span>
              <span className="flex items-center gap-1"><Shield size={14} /> Warranty Available</span>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-medium text-gray-700">Quantity:</span>
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-2 text-gray-600 hover:bg-gray-50">-</button>
                <span className="px-4 py-2 text-sm font-medium border-x border-gray-200">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="px-3 py-2 text-gray-600 hover:bg-gray-50">+</button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <div className="flex gap-3">
                <button onClick={() => { for (let i = 0; i < quantity; i++) addToCart(product); }} className="flex-1 btn-primary flex items-center justify-center gap-2">
                  <ShoppingCart size={18} /> Add to Cart
                </button>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 btn-whatsapp flex items-center justify-center gap-2"
                >
                  <MessageCircle size={18} /> WhatsApp Now
                </a>
              </div>
              <div className="flex gap-3">
                <a href="tel:0557610988" className="flex-1 btn-call flex items-center justify-center gap-2">
                  <Phone size={18} /> Call Now
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Starget Computers, I need more information about: ${product.name}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 btn-secondary flex items-center justify-center gap-2"
                >
                  <Info size={18} /> Request Info
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
