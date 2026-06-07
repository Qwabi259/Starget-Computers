import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { WHATSAPP_NUMBER } from '../lib/types';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, totalItems, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-28 pb-12">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Browse our products and add items to your cart.</p>
          <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
            Shop Now <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  const whatsappItems = items.map(i => `${i.product.name} x${i.quantity} - GH₵${((i.product.discount_price || i.product.price) * i.quantity).toLocaleString()}`).join('\n');
  const whatsappMsg = encodeURIComponent(`Hello Starget Computers, I'd like to order:\n${whatsappItems}\n\nTotal: GH₵${totalPrice.toLocaleString()}`);

  return (
    <div className="min-h-screen pt-28 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart ({totalItems} items)</h1>

        <div className="space-y-4 mb-6">
          {items.map(({ product, quantity }) => {
            const price = product.discount_price || product.price;
            return (
              <div key={product.id} className="bg-white border border-gray-100 rounded-xl p-4 flex gap-4">
                <Link to={`/product/${product.id}`} className="shrink-0">
                  <img
                    src={product.images?.[0] || 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=200'}
                    alt={product.name}
                    className="w-24 h-24 rounded-lg object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${product.id}`} className="font-semibold text-sm text-gray-900 hover:text-primary-600 line-clamp-2">
                    {product.name}
                  </Link>
                  {product.brand && <p className="text-xs text-gray-500 mt-0.5">{product.brand}</p>}
                  <p className="text-lg font-bold text-primary-600 mt-1">GH&#8373;{(price * quantity).toLocaleString()}</p>
                  {product.discount_price && (
                    <p className="text-xs text-gray-400 line-through">GH&#8373;{(product.price * quantity).toLocaleString()}</p>
                  )}
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button onClick={() => removeFromCart(product.id)} className="text-gray-400 hover:text-error-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                  <div className="flex items-center border border-gray-200 rounded-lg">
                    <button onClick={() => updateQuantity(product.id, quantity - 1)} className="px-2 py-1 text-gray-600 hover:bg-gray-50">
                      <Minus size={14} />
                    </button>
                    <span className="px-3 py-1 text-sm font-medium border-x border-gray-200">{quantity}</span>
                    <button onClick={() => updateQuantity(product.id, quantity + 1)} className="px-2 py-1 text-gray-600 hover:bg-gray-50">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="bg-gray-50 rounded-xl p-6 mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Subtotal ({totalItems} items)</span>
            <span className="font-semibold text-gray-900">GH&#8373;{totalPrice.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-gray-600">Delivery</span>
            <span className="text-sm text-success-600 font-medium">Contact for details</span>
          </div>
          <div className="border-t pt-3 flex justify-between items-center">
            <span className="font-bold text-gray-900">Total</span>
            <span className="text-xl font-extrabold text-primary-600">GH&#8373;{totalPrice.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 btn-whatsapp flex items-center justify-center gap-2"
          >
            Buy Now via WhatsApp
          </a>
          <Link to="/shop" className="btn-secondary">Continue Shopping</Link>
        </div>

        <button onClick={clearCart} className="mt-4 text-sm text-gray-500 hover:text-error-500 transition-colors">
          Clear Cart
        </button>
      </div>
    </div>
  );
}
