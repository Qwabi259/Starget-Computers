import { Link } from 'react-router-dom';
import { MapPin, Clock, Tag } from 'lucide-react';
import { Product } from '../lib/types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();
  const hasDiscount = product.discount_price && product.discount_price < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discount_price!) / product.price) * 100)
    : 0;
  const imageUrl = product.images?.[0] || 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=400';

  return (
    <div
      className="bg-white rounded-xl border border-gray-100 overflow-hidden card-hover group"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {hasDiscount && (
              <span className="bg-error-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                -{discountPercent}%
              </span>
            )}
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
              product.condition === 'New' ? 'bg-success-500 text-white' : 'bg-accent-400 text-gray-900'
            }`}>
              {product.condition}
            </span>
          </div>
          {product.is_featured && (
            <span className="absolute top-2 right-2 bg-primary-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
              <Tag size={10} /> Featured
            </span>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="p-3">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 hover:text-primary-600 transition-colors leading-tight mb-1">
            {product.name}
          </h3>
        </Link>
        {product.brand && (
          <p className="text-xs text-gray-500 mb-1">{product.brand}</p>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-lg font-bold text-primary-600">
            GH&#8373;{(product.discount_price || product.price).toLocaleString()}
          </span>
          {hasDiscount && (
            <span className="text-xs text-gray-400 line-through">
              GH&#8373;{product.price.toLocaleString()}
            </span>
          )}
        </div>

        {/* Meta */}
        <div className="flex items-center gap-3 text-[11px] text-gray-500 mb-3">
          {product.location && (
            <span className="flex items-center gap-0.5">
              <MapPin size={10} /> {product.location.split(',')[0]}
            </span>
          )}
          <span className="flex items-center gap-0.5">
            <Clock size={10} /> {new Date(product.created_at).toLocaleDateString()}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-1.5">
          <button
            onClick={() => addToCart(product)}
            className="flex-1 bg-primary-50 hover:bg-primary-100 text-primary-600 text-xs font-semibold py-2 rounded-lg transition-colors"
          >
            Add to Cart
          </button>
          <a
            href={`https://wa.me/233557610988?text=${encodeURIComponent(`Hello Starget Computers, I am interested in: ${product.name}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] text-xs font-semibold py-2 px-3 rounded-lg transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
