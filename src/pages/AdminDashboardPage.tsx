import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, Tags, Image, MessageSquare, ShoppingCart, LogOut, Plus, Pencil, Trash2, Save, X, Search, Star, Upload
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAdmin } from '../context/AdminContext';
import { Product, Category, Order, Enquiry, Banner, LOCATIONS, PRODUCT_CONDITIONS } from '../lib/types';

type Tab = 'overview' | 'products' | 'categories' | 'banners' | 'orders' | 'enquiries' | 'add-product' | 'edit-product';

export default function AdminDashboardPage() {
  const { isAdmin, logout } = useAdmin();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  useEffect(() => {
    if (!isAdmin) navigate('/admin');
  }, [isAdmin, navigate]);

  if (!isAdmin) return null;

  const handleLogout = () => { logout(); navigate('/admin'); };

  const menuItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'products', label: 'Products', icon: <Package size={18} /> },
    { id: 'add-product', label: 'Add Product', icon: <Plus size={18} /> },
    { id: 'categories', label: 'Categories', icon: <Tags size={18} /> },
    { id: 'banners', label: 'Banners', icon: <Image size={18} /> },
    { id: 'orders', label: 'Orders', icon: <ShoppingCart size={18} /> },
    { id: 'enquiries', label: 'Enquiries', icon: <MessageSquare size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-gray-900 text-white transform transition-transform lg:transform-none ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center font-bold text-sm">S</div>
            <div>
              <div className="font-bold text-sm">STARGET</div>
              <div className="text-[10px] text-gray-400">Admin Panel</div>
            </div>
          </div>
        </div>
        <nav className="p-2 space-y-1">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                tab === item.id ? 'bg-primary-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-2">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0">
        <header className="bg-white border-b px-4 py-3 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100">
            <LayoutDashboard size={20} />
          </button>
          <h1 className="text-lg font-bold text-gray-900 capitalize">{tab.replace('-', ' ')}</h1>
          <a href="/" className="text-sm text-primary-600 hover:underline">View Site</a>
        </header>

        <main className="p-4 md:p-6">
          {tab === 'overview' && <OverviewTab onNav={setTab} />}
          {tab === 'products' && <ProductsTab onEdit={(id) => { setEditingProductId(id); setTab('edit-product'); }} onAdd={() => setTab('add-product')} />}
          {tab === 'add-product' && <ProductFormTab onBack={() => setTab('products')} />}
          {tab === 'edit-product' && <ProductFormTab onBack={() => setTab('products')} editId={editingProductId || undefined} />}
          {tab === 'categories' && <CategoriesTab />}
          {tab === 'banners' && <BannersTab />}
          {tab === 'orders' && <OrdersTab />}
          {tab === 'enquiries' && <EnquiriesTab />}
        </main>
      </div>

      {/* Overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}
    </div>
  );
}

function OverviewTab({ onNav }: { onNav: (t: Tab) => void }) {
  const [stats, setStats] = useState({ products: 0, orders: 0, enquiries: 0, categories: 0 });

  useEffect(() => {
    async function load() {
      const [p, o, e, c] = await Promise.all([
        supabase.from('products').select('id', { count: 'exact', head: true }),
        supabase.from('orders').select('id', { count: 'exact', head: true }),
        supabase.from('enquiries').select('id', { count: 'exact', head: true }),
        supabase.from('categories').select('id', { count: 'exact', head: true }),
      ]);
      setStats({ products: p.count || 0, orders: o.count || 0, enquiries: e.count || 0, categories: c.count || 0 });
    }
    load();
  }, []);

  const cards = [
    { label: 'Products', value: stats.products, icon: <Package size={24} />, color: 'bg-primary-50 text-primary-600', nav: 'products' as Tab },
    { label: 'Orders', value: stats.orders, icon: <ShoppingCart size={24} />, color: 'bg-success-50 text-success-600', nav: 'orders' as Tab },
    { label: 'Enquiries', value: stats.enquiries, icon: <MessageSquare size={24} />, color: 'bg-accent-50 text-accent-600', nav: 'enquiries' as Tab },
    { label: 'Categories', value: stats.categories, icon: <Tags size={24} />, color: 'bg-purple-50 text-purple-600', nav: 'categories' as Tab },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map(c => (
          <button key={c.label} onClick={() => onNav(c.nav)} className="bg-white rounded-xl border border-gray-100 p-5 text-left card-hover">
            <div className={`w-12 h-12 rounded-xl ${c.color} flex items-center justify-center mb-3`}>{c.icon}</div>
            <div className="text-2xl font-bold text-gray-900">{c.value}</div>
            <div className="text-sm text-gray-500">{c.label}</div>
          </button>
        ))}
      </div>
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => onNav('add-product')} className="btn-primary text-sm flex items-center gap-2"><Plus size={16} /> Add Product</button>
          <button onClick={() => onNav('categories')} className="btn-secondary text-sm flex items-center gap-2"><Tags size={16} /> Manage Categories</button>
          <button onClick={() => onNav('banners')} className="btn-secondary text-sm flex items-center gap-2"><Image size={16} /> Manage Banners</button>
        </div>
      </div>
    </div>
  );
}

function ProductsTab({ onEdit, onAdd }: { onEdit: (id: string) => void; onAdd: () => void }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('products').select('*, category:categories(*)').order('created_at', { ascending: false });
      setProducts(data || []);
      setLoading(false);
    }
    load();
  }, []);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())
  );

  const deleteProduct = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    await supabase.from('products').delete().eq('id', id);
    setProducts(p => p.filter(x => x.id !== id));
  };

  const toggleFeatured = async (id: string, val: boolean) => {
    await supabase.from('products').update({ is_featured: val }).eq('id', id);
    setProducts(p => p.map(x => x.id === id ? { ...x, is_featured: val } : x));
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." className="w-full pl-9 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
        </div>
        <button onClick={onAdd} className="btn-primary text-sm flex items-center gap-2"><Plus size={16} /> Add Product</button>
      </div>

      {loading ? <div className="space-y-2">{[...Array(5)].map((_, i) => <div key={i} className="h-16 skeleton rounded-lg" />)}</div> : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-gray-500">Product</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500">Category</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500">Price</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500">Stock</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500">Condition</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500">Featured</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={p.images?.[0] || 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=100'} alt="" className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <div className="font-medium text-gray-900 line-clamp-1">{p.name}</div>
                          <div className="text-xs text-gray-500">{p.brand}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{p.category?.name || '-'}</td>
                    <td className="px-4 py-3">
                      <span className="font-medium text-gray-900">GH₵{(p.discount_price || p.price).toLocaleString()}</span>
                      {p.discount_price && <span className="text-xs text-gray-400 line-through ml-1">GH₵{p.price.toLocaleString()}</span>}
                    </td>
                    <td className="px-4 py-3">{p.quantity}</td>
                    <td className="px-4 py-3"><span className={`text-xs font-medium px-2 py-0.5 rounded ${p.condition === 'New' ? 'bg-success-50 text-success-600' : 'bg-accent-50 text-accent-600'}`}>{p.condition}</span></td>
                    <td className="px-4 py-3">
                      <button onClick={() => toggleFeatured(p.id, !p.is_featured)} className={p.is_featured ? 'text-accent-400' : 'text-gray-300'}>
                        <Star size={16} className={p.is_featured ? 'fill-current' : ''} />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => onEdit(p.id)} className="p-1.5 rounded hover:bg-gray-100 text-gray-600"><Pencil size={14} /></button>
                        <button onClick={() => deleteProduct(p.id)} className="p-1.5 rounded hover:bg-error-50 text-error-500"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && <div className="text-center py-8 text-gray-500">No products found</div>}
        </div>
      )}
    </div>
  );
}

function ProductFormTab({ onBack, editId }: { onBack: () => void; editId?: string }) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState({
    name: '', brand: '', category_id: '', price: '', discount_price: '', description: '',
    specifications: '{}', images: '', quantity: '1', condition: 'New', location: '',
    whatsapp_number: '0557610988', is_featured: false,
  });
  const [saving, setSaving] = useState(false);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    supabase.from('categories').select('*').order('display_order').then(res => setCategories(res.data || []));
    if (editId) {
      supabase.from('products').select('*').eq('id', editId).maybeSingle().then(res => {
        if (res.data) {
          const p = res.data;
          setForm({
            name: p.name, brand: p.brand, category_id: p.category_id || '', price: String(p.price),
            discount_price: p.discount_price ? String(p.discount_price) : '', description: p.description,
            specifications: JSON.stringify(p.specifications || {}), images: '', quantity: String(p.quantity),
            condition: p.condition, location: p.location, whatsapp_number: p.whatsapp_number, is_featured: p.is_featured,
          });
          setImageUrls(p.images || []);
        }
      });
    }
  }, [editId]);

  // Upload image file to Supabase Storage
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setUploadError('');

    for (const file of Array.from(files)) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setUploadError('Only image files are allowed.');
        setUploading(false);
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setUploadError('Image must be less than 5MB.');
        setUploading(false);
        return;
      }

      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

      const { error } = await supabase.storage
        .from('products')
        .upload(fileName, file, { cacheControl: '3600', upsert: false });

      if (error) {
        setUploadError(`Upload failed: ${error.message}`);
        setUploading(false);
        return;
      }

      const { data: urlData } = supabase.storage.from('products').getPublicUrl(fileName);
      setImageUrls(prev => [...prev, urlData.publicUrl]);
    }

    setUploading(false);
    // Reset input
    e.target.value = '';
  };

  const addImage = () => {
    if (newImageUrl.trim()) {
      setImageUrls(prev => [...prev, newImageUrl.trim()]);
      setNewImageUrl('');
    }
  };

  const removeImage = (idx: number) => setImageUrls(prev => prev.filter((_, i) => i !== idx));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const specs = (() => { try { return JSON.parse(form.specifications); } catch { return {}; } })();
    const data = {
      name: form.name, brand: form.brand, category_id: form.category_id || null,
      price: Number(form.price), discount_price: form.discount_price ? Number(form.discount_price) : null,
      description: form.description, specifications: specs, images: imageUrls,
      quantity: Number(form.quantity), condition: form.condition, location: form.location,
      whatsapp_number: form.whatsapp_number, is_featured: form.is_featured,
    };

    if (editId) {
      await supabase.from('products').update(data).eq('id', editId);
    } else {
      await supabase.from('products').insert(data);
    }
    setSaving(false);
    onBack();
  };

  return (
    <div className="max-w-3xl">
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">{editId ? 'Edit Product' : 'Add New Product'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Product Name *</label>
              <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Brand</label>
              <input value={form.brand} onChange={e => setForm(f => ({ ...f, brand: e.target.value }))} className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Category</label>
              <select value={form.category_id} onChange={e => setForm(f => ({ ...f, category_id: e.target.value }))} className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option value="">Select Category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Condition</label>
              <select value={form.condition} onChange={e => setForm(f => ({ ...f, condition: e.target.value }))} className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                {PRODUCT_CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Price (GHS) *</label>
              <input type="number" required value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Discount Price</label>
              <input type="number" value={form.discount_price} onChange={e => setForm(f => ({ ...f, discount_price: e.target.value }))} className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Quantity *</label>
              <input type="number" required min="1" value={form.quantity} onChange={e => setForm(f => ({ ...f, quantity: e.target.value }))} className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Location</label>
            <select value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="">Select Location</option>
              {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Description</label>
            <textarea rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none" />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Specifications (JSON)</label>
            <textarea rows={3} value={form.specifications} onChange={e => setForm(f => ({ ...f, specifications: e.target.value }))} placeholder='{"Processor": "Intel i7", "RAM": "16GB"}' className="w-full px-3 py-2.5 border rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none" />
          </div>

          {/* Images - Upload + URL */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Product Images</label>

            {/* Upload from device */}
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 mb-3 hover:border-primary-400 transition-colors">
              <label className="flex flex-col items-center cursor-pointer">
                <Upload size={24} className="text-gray-400 mb-2" />
                <span className="text-sm font-medium text-gray-600">Click to upload images from your device</span>
                <span className="text-xs text-gray-400 mt-1">JPG, PNG, WEBP up to 5MB each. Multiple allowed.</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleImageUpload}
                  disabled={uploading}
                />
              </label>
              {uploading && (
                <div className="mt-2 text-center text-sm text-primary-600 font-medium">Uploading...</div>
              )}
              {uploadError && (
                <div className="mt-2 text-center text-sm text-red-500">{uploadError}</div>
              )}
            </div>

            {/* OR paste URL */}
            <div className="flex gap-2 mb-3">
              <input
                value={newImageUrl}
                onChange={e => setNewImageUrl(e.target.value)}
                placeholder="Or paste image URL here"
                className="flex-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button type="button" onClick={addImage} className="btn-primary text-sm px-4"><Plus size={14} /></button>
            </div>

            {/* Preview images */}
            {imageUrls.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {imageUrls.map((url, i) => (
                  <div key={i} className="relative group">
                    <img src={url} alt="" className="w-20 h-20 rounded-lg object-cover border" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-error-500 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={10} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">WhatsApp Number</label>
            <input value={form.whatsapp_number} onChange={e => setForm(f => ({ ...f, whatsapp_number: e.target.value }))} className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="featured" checked={form.is_featured} onChange={e => setForm(f => ({ ...f, is_featured: e.target.checked }))} className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
            <label htmlFor="featured" className="text-sm font-medium text-gray-700">Featured Product</label>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2">
              <Save size={16} /> {saving ? 'Saving...' : editId ? 'Update Product' : 'Add Product'}
            </button>
            <button type="button" onClick={onBack} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function CategoriesTab() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCat, setNewCat] = useState({ name: '', slug: '', icon: '', display_order: '0' });

  useEffect(() => {
    supabase.from('categories').select('*').order('display_order').then(res => setCategories(res.data || []));
  }, []);

  const addCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('categories').insert({
      name: newCat.name, slug: newCat.slug || newCat.name.toLowerCase().replace(/\s+/g, '-'),
      icon: newCat.icon, display_order: Number(newCat.display_order),
    });
    setNewCat({ name: '', slug: '', icon: '', display_order: '0' });
    const { data } = await supabase.from('categories').select('*').order('display_order');
    setCategories(data || []);
  };

  const deleteCategory = async (id: string) => {
    if (!confirm('Delete this category?')) return;
    await supabase.from('categories').delete().eq('id', id);
    setCategories(c => c.filter(x => x.id !== id));
  };

  return (
    <div>
      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
        <h3 className="font-semibold text-gray-900 mb-4">Add Category</h3>
        <form onSubmit={addCategory} className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[150px]">
            <label className="text-xs font-medium text-gray-600 mb-1 block">Name</label>
            <input required value={newCat.name} onChange={e => setNewCat(c => ({ ...c, name: e.target.value }))} className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="text-xs font-medium text-gray-600 mb-1 block">Slug</label>
            <input value={newCat.slug} onChange={e => setNewCat(c => ({ ...c, slug: e.target.value }))} placeholder="auto-generated" className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <div className="w-24">
            <label className="text-xs font-medium text-gray-600 mb-1 block">Order</label>
            <input type="number" value={newCat.display_order} onChange={e => setNewCat(c => ({ ...c, display_order: e.target.value }))} className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <button type="submit" className="btn-primary text-sm">Add</button>
        </form>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-gray-500">Name</th>
              <th className="px-4 py-3 text-left font-medium text-gray-500">Slug</th>
              <th className="px-4 py-3 text-left font-medium text-gray-500">Order</th>
              <th className="px-4 py-3 text-right font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {categories.map(c => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{c.name}</td>
                <td className="px-4 py-3 text-gray-500">{c.slug}</td>
                <td className="px-4 py-3">{c.display_order}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => deleteCategory(c.id)} className="p-1.5 rounded hover:bg-error-50 text-error-500"><Trash2 size={14} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BannersTab() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [newBanner, setNewBanner] = useState({ title: '', subtitle: '', image_url: '', link_url: '', display_order: '0' });

  useEffect(() => {
    supabase.from('banners').select('*').order('display_order').then(res => setBanners(res.data || []));
  }, []);

  const addBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('banners').insert({
      title: newBanner.title, subtitle: newBanner.subtitle, image_url: newBanner.image_url,
      link_url: newBanner.link_url, display_order: Number(newBanner.display_order),
    });
    setNewBanner({ title: '', subtitle: '', image_url: '', link_url: '', display_order: '0' });
    const { data } = await supabase.from('banners').select('*').order('display_order');
    setBanners(data || []);
  };

  const toggleActive = async (id: string, val: boolean) => {
    await supabase.from('banners').update({ is_active: val }).eq('id', id);
    setBanners(b => b.map(x => x.id === id ? { ...x, is_active: val } : x));
  };

  const deleteBanner = async (id: string) => {
    await supabase.from('banners').delete().eq('id', id);
    setBanners(b => b.filter(x => x.id !== id));
  };

  return (
    <div>
      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
        <h3 className="font-semibold text-gray-900 mb-4">Add Banner</h3>
        <form onSubmit={addBanner} className="space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <input required value={newBanner.title} onChange={e => setNewBanner(b => ({ ...b, title: e.target.value }))} placeholder="Title" className="px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            <input value={newBanner.subtitle} onChange={e => setNewBanner(b => ({ ...b, subtitle: e.target.value }))} placeholder="Subtitle" className="px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <input value={newBanner.image_url} onChange={e => setNewBanner(b => ({ ...b, image_url: e.target.value }))} placeholder="Image URL" className="px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            <input value={newBanner.link_url} onChange={e => setNewBanner(b => ({ ...b, link_url: e.target.value }))} placeholder="Link URL" className="px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <div className="flex gap-3">
            <input type="number" value={newBanner.display_order} onChange={e => setNewBanner(b => ({ ...b, display_order: e.target.value }))} placeholder="Order" className="w-24 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            <button type="submit" className="btn-primary text-sm">Add Banner</button>
          </div>
        </form>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {banners.map(b => (
          <div key={b.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            {b.image_url && <img src={b.image_url} alt={b.title} className="w-full h-32 object-cover" />}
            <div className="p-4">
              <h4 className="font-semibold text-sm text-gray-900">{b.title}</h4>
              {b.subtitle && <p className="text-xs text-gray-500 mt-0.5">{b.subtitle}</p>}
              <div className="flex items-center justify-between mt-3">
                <button onClick={() => toggleActive(b.id, !b.is_active)} className={`text-xs font-medium px-2 py-1 rounded ${b.is_active ? 'bg-success-50 text-success-600' : 'bg-gray-100 text-gray-500'}`}>
                  {b.is_active ? 'Active' : 'Inactive'}
                </button>
                <button onClick={() => deleteBanner(b.id)} className="p-1 rounded hover:bg-error-50 text-error-500"><Trash2 size={14} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrdersTab() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    supabase.from('orders').select('*, product:products(name)').order('created_at', { ascending: false }).then(res => setOrders(res.data || []));
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('orders').update({ status }).eq('id', id);
    setOrders(o => o.map(x => x.id === id ? { ...x, status: status as Order['status'] } : x));
  };

  const statusColors: Record<string, string> = {
    Pending: 'bg-accent-50 text-accent-600',
    Confirmed: 'bg-primary-50 text-primary-600',
    Shipped: 'bg-purple-50 text-purple-600',
    Delivered: 'bg-success-50 text-success-600',
    Cancelled: 'bg-error-50 text-error-600',
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-gray-500">Customer</th>
              <th className="px-4 py-3 text-left font-medium text-gray-500">Product</th>
              <th className="px-4 py-3 text-left font-medium text-gray-500">Qty</th>
              <th className="px-4 py-3 text-left font-medium text-gray-500">Total</th>
              <th className="px-4 py-3 text-left font-medium text-gray-500">Status</th>
              <th className="px-4 py-3 text-left font-medium text-gray-500">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map(o => (
              <tr key={o.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="font-medium text-gray-900">{o.customer_name}</div>
                  <div className="text-xs text-gray-500">{o.customer_phone}</div>
                </td>
                <td className="px-4 py-3 text-gray-600">{(o as any).product?.name || '-'}</td>
                <td className="px-4 py-3">{o.quantity}</td>
                <td className="px-4 py-3 font-medium">GH₵{o.total_price.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <select value={o.status} onChange={e => updateStatus(o.id, e.target.value)} className={`text-xs font-medium px-2 py-1 rounded ${statusColors[o.status] || ''}`}>
                    {['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3 text-gray-500">{new Date(o.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {orders.length === 0 && <div className="text-center py-8 text-gray-500">No orders yet</div>}
    </div>
  );
}

function EnquiriesTab() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);

  useEffect(() => {
    supabase.from('enquiries').select('*').order('created_at', { ascending: false }).then(res => setEnquiries(res.data || []));
  }, []);

  return (
    <div className="space-y-3">
      {enquiries.length === 0 ? (
        <div className="text-center py-8 text-gray-500 bg-white rounded-xl border">No enquiries yet</div>
      ) : enquiries.map(e => (
        <div key={e.id} className="bg-white rounded-xl border border-gray-100 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-semibold text-sm text-gray-900">{e.name}</div>
              <div className="text-xs text-gray-500">{e.email} {e.phone && `| ${e.phone}`}</div>
              {e.subject && <div className="text-sm font-medium text-gray-700 mt-1">{e.subject}</div>}
              <p className="text-sm text-gray-600 mt-1">{e.message}</p>
            </div>
            <span className="text-xs text-gray-400 whitespace-nowrap">{new Date(e.created_at).toLocaleDateString()}</span>
          </div>
        </div>
      ))}
    </div>
  );
}