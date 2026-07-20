'use client';

import React, { useState, useEffect } from 'react';
import { Product, BrandData, AppSettings, ProductColor } from '@/types';

type TabType = 'dashboard' | 'brands' | 'products' | 'settings';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [loading, setLoading] = useState(true);

  // Data states
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<BrandData[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    site_name: 'Ecom',
    announcement_bar: 'Trusted Shipping | Easy Return | Secure Shipping',
    free_shipping_threshold: '150',
    support_phone: '0501234567'
  });

  // Modal & Edit states
  const [isBrandModalOpen, setIsBrandModalOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<BrandData | null>(null);
  const [brandForm, setBrandForm] = useState({ name: '', logo_url: '' });

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState<{
    brand_id: string;
    name: string;
    description: string;
    price: string;
    image_url: string;
    stock: string;
    rating: string;
    is_new_arrival: boolean;
    items_left: string;
    sizes: string[];
    colors: ProductColor[];
  }>({
    brand_id: '',
    name: '',
    description: '',
    price: '',
    image_url: '',
    stock: '',
    rating: '5.0',
    is_new_arrival: false,
    items_left: '',
    sizes: [],
    colors: []
  });

  // Dynamic input values for adding new sizes/colors in product modal
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#000000');

  // Search filter states
  const [productSearch, setProductSearch] = useState('');
  const [brandSearch, setBrandSearch] = useState('');

  // Fetch initial data
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [productsRes, brandsRes, settingsRes] = await Promise.all([
        fetch('/api/admin/products').then(r => r.json()),
        fetch('/api/admin/brands').then(r => r.json()),
        fetch('/api/admin/settings').then(r => r.json())
      ]);

      if (productsRes.success) setProducts(productsRes.data);
      if (brandsRes.success) setBrands(brandsRes.data);
      if (settingsRes.success) setSettings(settingsRes.data);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  // --- BRAND ACTIONS ---
  const handleOpenAddBrand = () => {
    setEditingBrand(null);
    setBrandForm({ name: '', logo_url: '' });
    setIsBrandModalOpen(true);
  };

  const handleOpenEditBrand = (brand: BrandData) => {
    setEditingBrand(brand);
    setBrandForm({ name: brand.name, logo_url: brand.logo_url || '' });
    setIsBrandModalOpen(true);
  };

  const handleSaveBrand = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = '/api/admin/brands';
    const method = editingBrand ? 'PUT' : 'POST';
    const payload = editingBrand ? { id: editingBrand.id, ...brandForm } : brandForm;

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(r => r.json());

      if (res.success) {
        setIsBrandModalOpen(false);
        fetchData();
      } else {
        alert(res.error || 'Failed to save brand');
      }
    } catch (error) {
      console.error(error);
      alert('An error occurred');
    }
  };

  const handleDeleteBrand = async (id: number) => {
    if (!confirm('Are you sure you want to delete this brand? This will also delete all associated products.')) return;
    try {
      const res = await fetch(`/api/admin/brands?id=${id}`, { method: 'DELETE' }).then(r => r.json());
      if (res.success) {
        fetchData();
      } else {
        alert(res.error || 'Failed to delete brand');
      }
    } catch (error) {
      console.error(error);
    }
  };

  // --- PRODUCT ACTIONS ---
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      brand_id: brands[0]?.id.toString() || '',
      name: '',
      description: '',
      price: '',
      image_url: '',
      stock: '',
      rating: '5.0',
      is_new_arrival: false,
      items_left: '',
      sizes: [],
      colors: []
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      brand_id: product.brand_id.toString(),
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      image_url: product.image_url,
      stock: product.stock.toString(),
      rating: product.rating.toString(),
      is_new_arrival: product.is_new_arrival,
      items_left: product.items_left ? product.items_left.toString() : '',
      sizes: product.sizes,
      colors: product.colors
    });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = '/api/admin/products';
    const method = editingProduct ? 'PUT' : 'POST';
    const payload = editingProduct ? { id: editingProduct.id, ...productForm } : productForm;

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(r => r.json());

      if (res.success) {
        setIsProductModalOpen(false);
        fetchData();
      } else {
        alert(res.error || 'Failed to save product');
      }
    } catch (error) {
      console.error(error);
      alert('An error occurred');
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      const res = await fetch(`/api/admin/products?id=${id}`, { method: 'DELETE' }).then(r => r.json());
      if (res.success) {
        fetchData();
      } else {
        alert(res.error || 'Failed to delete product');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleSizeCheckboxChange = (size: string) => {
    const currentSizes = [...productForm.sizes];
    if (currentSizes.includes(size)) {
      setProductForm({ ...productForm, sizes: currentSizes.filter(s => s !== size) });
    } else {
      setProductForm({ ...productForm, sizes: [...currentSizes, size] });
    }
  };

  const handleAddColorSwatch = () => {
    if (!newColorName.trim()) {
      alert('Enter a color name');
      return;
    }
    const colorObject: ProductColor = {
      color_name: newColorName.trim(),
      hex_value: newColorHex
    };
    setProductForm({ ...productForm, colors: [...productForm.colors, colorObject] });
    setNewColorName('');
    setNewColorHex('#000000');
  };

  const handleRemoveColorSwatch = (index: number) => {
    const updatedColors = productForm.colors.filter((_, i) => i !== index);
    setProductForm({ ...productForm, colors: updatedColors });
  };

  // --- SETTINGS ACTIONS ---
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      }).then(r => r.json());

      if (res.success) {
        alert('Settings updated successfully!');
      } else {
        alert(res.error || 'Failed to update settings');
      }
    } catch (error) {
      console.error(error);
      alert('An error occurred');
    }
  };

  // --- STATS COMPUTATIONS ---
  const totalStock = products.reduce((acc, p) => acc + p.stock, 0);
  const outOfStockCount = products.filter(p => p.stock === 0).length;

  // --- SEARCH FILTERS ---
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.brand_name.toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredBrands = brands.filter(b =>
    b.name.toLowerCase().includes(brandSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-extrabold text-primary tracking-tight">Ecom Admin</h1>
          <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-wider">Management Suite</p>
        </div>
        
        <nav className="flex-1 p-4 flex flex-col gap-1.5">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full py-3 px-4 rounded-lg text-left text-xs sm:text-sm font-bold flex items-center gap-3 transition-colors ${
              activeTab === 'dashboard' ? 'bg-primary text-white shadow-premium-sm' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
            </svg>
            Dashboard
          </button>

          <button
            onClick={() => setActiveTab('brands')}
            className={`w-full py-3 px-4 rounded-lg text-left text-xs sm:text-sm font-bold flex items-center gap-3 transition-colors ${
              activeTab === 'brands' ? 'bg-primary text-white shadow-premium-sm' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581a1.5 1.5 0 002.122 0l4.318-4.318a1.5 1.5 0 000-2.122L10.15 3.659A2.25 2.25 0 008.73 3z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 7.5h.008v.008H6V7.5z" />
            </svg>
            Brands
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full py-3 px-4 rounded-lg text-left text-xs sm:text-sm font-bold flex items-center gap-3 transition-colors ${
              activeTab === 'products' ? 'bg-primary text-white shadow-premium-sm' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
            </svg>
            Products
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full py-3 px-4 rounded-lg text-left text-xs sm:text-sm font-bold flex items-center gap-3 transition-colors ${
              activeTab === 'settings' ? 'bg-primary text-white shadow-premium-sm' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.43l-1.003.828c-.293.241-.438.613-.43.992a7.723 7.723 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.43l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 010-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.645-.869L9.594 3.94zM12 15a3 3 0 100-6 3 3 0 000 6z" />
            </svg>
            Settings
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800 text-xs text-slate-400 text-center">
          Logged in as Administrator
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-grow p-10 overflow-y-auto">
        {loading ? (
          <div className="h-full flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <svg className="animate-spin w-10 h-10 text-primary" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span className="text-sm font-semibold text-textMuted">Loading Management Suite...</span>
            </div>
          </div>
        ) : (
          <>
            {/* 1. DASHBOARD TAB */}
            {activeTab === 'dashboard' && (
              <div className="flex flex-col gap-8 animate-[fadeIn_0.2s_ease-out]">
                <div>
                  <h2 className="text-3xl font-extrabold text-dark leading-tight">Admin Overview</h2>
                  <p className="text-sm text-textMuted mt-1">Quick summary metrics of your e-commerce storefront catalog</p>
                </div>

                {/* Metrics Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white p-6 rounded-2xl shadow-premium-sm border border-slate-100 flex flex-col gap-1">
                    <span className="text-xs font-bold text-textMuted uppercase tracking-wider">Total Brands</span>
                    <span className="text-3xl font-extrabold text-dark mt-1">{brands.length}</span>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-premium-sm border border-slate-100 flex flex-col gap-1">
                    <span className="text-xs font-bold text-textMuted uppercase tracking-wider">Total Products</span>
                    <span className="text-3xl font-extrabold text-primary mt-1">{products.length}</span>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-premium-sm border border-slate-100 flex flex-col gap-1">
                    <span className="text-xs font-bold text-textMuted uppercase tracking-wider">Inventory Stock</span>
                    <span className="text-3xl font-extrabold text-dark mt-1">{totalStock}</span>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-premium-sm border border-slate-100 flex flex-col gap-1">
                    <span className="text-xs font-bold text-textMuted uppercase tracking-wider">Out of Stock</span>
                    <span className={`text-3xl font-extrabold mt-1 ${outOfStockCount > 0 ? 'text-error' : 'text-success'}`}>
                      {outOfStockCount}
                    </span>
                  </div>
                </div>

                {/* Quick Info Alerts */}
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 flex gap-4 items-start">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 111.085 1.086L12.5 13.5V17.25m3.75-9.75h.008v.008H16.25V7.5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-dark">Management Panel Info</h4>
                    <p className="text-xs text-textMuted mt-1 leading-relaxed">
                      You are in full control of the client-facing catalog. Creating, updating, or deleting brands and products will immediately affect storefront layout and filters. Settings modification will override default brand parameters.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 2. BRANDS TAB */}
            {activeTab === 'brands' && (
              <div className="flex flex-col gap-6 animate-[fadeIn_0.2s_ease-out]">
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <div>
                    <h2 className="text-2xl font-extrabold text-dark">Brand Management</h2>
                    <p className="text-xs text-textMuted mt-0.5">Define shopping labels and attach custom brand tags</p>
                  </div>
                  <button
                    onClick={handleOpenAddBrand}
                    className="py-2.5 px-5 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-premium-sm transition-all active:scale-95"
                  >
                    + Add New Brand
                  </button>
                </div>

                {/* Filter and Search Bar */}
                <div className="w-full max-w-sm relative">
                  <input
                    type="text"
                    placeholder="Search brands..."
                    value={brandSearch}
                    onChange={(e) => setBrandSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-xs sm:text-sm outline-none bg-white focus:border-primary transition-all text-dark font-medium"
                  />
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.637 10.637z" />
                  </svg>
                </div>

                {/* Brands Data Table */}
                <div className="bg-white rounded-2xl shadow-premium-sm border border-slate-100 overflow-hidden">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="p-4 pl-6">ID</th>
                        <th className="p-4">Brand Logo</th>
                        <th className="p-4">Brand Name</th>
                        <th className="p-4">Linked Products</th>
                        <th className="p-4 pr-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-dark font-medium">
                      {filteredBrands.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-textMuted">No brands matched search query.</td>
                        </tr>
                      ) : (
                        filteredBrands.map((brand) => (
                          <tr key={brand.id} className="hover:bg-slate-50/55 transition-colors">
                            <td className="p-4 pl-6 font-bold text-textMuted">#{brand.id}</td>
                            <td className="p-4">
                              <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-textMuted overflow-hidden uppercase">
                                {brand.logo_url ? (
                                  <img src={brand.logo_url} alt={brand.name} className="w-full h-full object-cover" />
                                ) : (
                                  brand.name.slice(0, 2)
                                )}
                              </div>
                            </td>
                            <td className="p-4 font-bold">{brand.name}</td>
                            <td className="p-4">
                              <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                                {brand.product_count} products
                              </span>
                            </td>
                            <td className="p-4 pr-6 text-right flex justify-end gap-2.5 items-center h-20">
                              <button
                                onClick={() => handleOpenEditBrand(brand)}
                                className="px-3 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteBrand(brand.id)}
                                className="px-3 py-1.5 rounded bg-red-50 hover:bg-red-100 text-error text-xs font-bold transition-colors"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 3. PRODUCTS TAB */}
            {activeTab === 'products' && (
              <div className="flex flex-col gap-6 animate-[fadeIn_0.2s_ease-out]">
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <div>
                    <h2 className="text-2xl font-extrabold text-dark">Product Management</h2>
                    <p className="text-xs text-textMuted mt-0.5">Manage details, stock levels, sizes, and swatches</p>
                  </div>
                  <button
                    onClick={handleOpenAddProduct}
                    className="py-2.5 px-5 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-premium-sm transition-all active:scale-95"
                  >
                    + Add New Product
                  </button>
                </div>

                {/* Filter and Search Bar */}
                <div className="w-full max-w-sm relative">
                  <input
                    type="text"
                    placeholder="Search products by name or brand..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-xs sm:text-sm outline-none bg-white focus:border-primary transition-all text-dark font-medium"
                  />
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.637 10.637z" />
                  </svg>
                </div>

                {/* Products Data Table */}
                <div className="bg-white rounded-2xl shadow-premium-sm border border-slate-100 overflow-hidden">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="p-4 pl-6">Product</th>
                        <th className="p-4">Brand</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Stock</th>
                        <th className="p-4">Sizes</th>
                        <th className="p-4">Colors</th>
                        <th className="p-4 pr-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-dark font-medium">
                      {filteredProducts.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="p-8 text-center text-textMuted">No products matched search query.</td>
                        </tr>
                      ) : (
                        filteredProducts.map((product) => (
                          <tr key={product.id} className="hover:bg-slate-50/55 transition-colors">
                            {/* Product Info */}
                            <td className="p-4 pl-6">
                              <div className="flex items-center gap-3">
                                <div 
                                  className="w-12 h-14 bg-bgSoft bg-cover bg-center rounded-md border border-slate-100 shrink-0"
                                  style={{ backgroundImage: `url(${product.image_url})` }}
                                />
                                <div className="flex flex-col">
                                  <span className="font-bold text-dark">{product.name}</span>
                                  <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">{product.brand_name}</span>
                                </div>
                              </div>
                            </td>
                            {/* Brand */}
                            <td className="p-4 font-semibold text-slate-600">{product.brand_name}</td>
                            {/* Price */}
                            <td className="p-4 font-bold text-primary">SAR {product.price.toFixed(2)}</td>
                            {/* Stock */}
                            <td className="p-4">
                              <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold border ${
                                product.stock === 0
                                  ? 'bg-red-50 text-error border-red-100'
                                  : product.stock < 10
                                  ? 'bg-amber-50 text-amber-700 border-amber-100'
                                  : 'bg-emerald-50 text-success border-emerald-100'
                              }`}>
                                {product.stock} left
                              </span>
                            </td>
                            {/* Sizes */}
                            <td className="p-4">
                              <div className="flex gap-1 flex-wrap max-w-[120px]">
                                {product.sizes.map(sz => (
                                  <span key={sz} className="text-[9px] font-bold px-1.5 py-0.5 bg-slate-100 rounded border border-slate-200">{sz}</span>
                                ))}
                              </div>
                            </td>
                            {/* Colors */}
                            <td className="p-4">
                              <div className="flex gap-1 flex-wrap max-w-[120px]">
                                {product.colors.map(col => (
                                  <span 
                                    key={col.color_name} 
                                    title={col.color_name} 
                                    className="w-3 h-3 rounded-full border border-slate-200 inline-block shadow-sm"
                                    style={{ backgroundColor: col.hex_value }}
                                  />
                                ))}
                              </div>
                            </td>
                            {/* Actions */}
                            <td className="p-4 pr-6 text-right flex justify-end gap-2.5 items-center h-22">
                              <button
                                onClick={() => handleOpenEditProduct(product)}
                                className="px-3 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product.id)}
                                className="px-3 py-1.5 rounded bg-red-50 hover:bg-red-100 text-error text-xs font-bold transition-colors"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 4. SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="flex flex-col gap-6 animate-[fadeIn_0.2s_ease-out]">
                <div>
                  <h2 className="text-2xl font-extrabold text-dark">Settings Management</h2>
                  <p className="text-xs text-textMuted mt-0.5">Control front-end headings, phone listings, and shipping policies</p>
                </div>

                <div className="bg-white rounded-2xl shadow-premium-sm border border-slate-100 p-8 max-w-xl">
                  <form onSubmit={handleSaveSettings} className="flex flex-col gap-6">
                    <div>
                      <label className="block text-xs font-bold text-textMuted mb-2 uppercase tracking-wider">Site Brand Name</label>
                      <input
                        type="text"
                        value={settings.site_name}
                        onChange={(e) => setSettings({ ...settings, site_name: e.target.value })}
                        required
                        className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all font-medium text-dark"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-textMuted mb-2 uppercase tracking-wider">Top Announcement Bar</label>
                      <input
                        type="text"
                        value={settings.announcement_bar}
                        onChange={(e) => setSettings({ ...settings, announcement_bar: e.target.value })}
                        required
                        className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all font-medium text-dark"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-textMuted mb-2 uppercase tracking-wider">Free Shipping Threshold Price (SAR)</label>
                      <input
                        type="number"
                        value={settings.free_shipping_threshold}
                        onChange={(e) => setSettings({ ...settings, free_shipping_threshold: e.target.value })}
                        required
                        className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all font-medium text-dark"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-textMuted mb-2 uppercase tracking-wider">Support Contact Phone</label>
                      <input
                        type="text"
                        value={settings.support_phone}
                        onChange={(e) => setSettings({ ...settings, support_phone: e.target.value })}
                        required
                        className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all font-medium text-dark"
                      />
                    </div>

                    <button
                      type="submit"
                      className="py-3 px-6 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold shadow-premium-sm transition-all active:scale-95 mt-4 self-start"
                    >
                      Save Configuration
                    </button>
                  </form>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* --- BRAND FORM MODAL --- */}
      {isBrandModalOpen && (
        <div
          onClick={() => setIsBrandModalOpen(false)}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[150] flex items-center justify-center p-5 animate-[fadeIn_0.2s_ease-out]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[420px] bg-white rounded-2xl p-8 relative shadow-premium-lg animate-[modalScale_0.25s_cubic-bezier(0.34,1.56,0.64,1)]"
          >
            <button
              onClick={() => setIsBrandModalOpen(false)}
              className="absolute top-4 right-4 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-dark"
            >
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h3 className="text-xl font-extrabold text-dark mb-6">
              {editingBrand ? 'Edit Brand Details' : 'Create New Brand'}
            </h3>

            <form onSubmit={handleSaveBrand} className="flex flex-col gap-5">
              <div>
                <label className="block text-xs font-bold text-textMuted mb-2 uppercase tracking-wider">Brand Name</label>
                <input
                  type="text"
                  value={brandForm.name}
                  onChange={(e) => setBrandForm({ ...brandForm, name: e.target.value })}
                  placeholder="e.g. Adidas"
                  required
                  className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all font-medium text-dark"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-textMuted mb-2 uppercase tracking-wider">Logo URL (Optional)</label>
                <input
                  type="text"
                  value={brandForm.logo_url}
                  onChange={(e) => setBrandForm({ ...brandForm, logo_url: e.target.value })}
                  placeholder="e.g. /images/brands/logo.png"
                  className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all font-medium text-dark"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold mt-2 shadow-premium-sm transition-all active:scale-95"
              >
                {editingBrand ? 'Save Changes' : 'Create Brand'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- PRODUCT FORM MODAL --- */}
      {isProductModalOpen && (
        <div
          onClick={() => setIsProductModalOpen(false)}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[150] flex items-center justify-center p-5 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[650px] bg-white rounded-2xl p-8 relative shadow-premium-lg my-10"
          >
            <button
              onClick={() => setIsProductModalOpen(false)}
              className="absolute top-4 right-4 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-dark"
            >
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h3 className="text-xl font-extrabold text-dark mb-6">
              {editingProduct ? 'Edit Product Details' : 'Create New Product'}
            </h3>

            <form onSubmit={handleSaveProduct} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Product Name */}
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-bold text-textMuted mb-1.5 uppercase tracking-wider">Product Name</label>
                <input
                  type="text"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="e.g. Slim Fit Cotton T-Shirt"
                  required
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all text-xs sm:text-sm font-medium text-dark"
                />
              </div>

              {/* Brand Selector */}
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-bold text-textMuted mb-1.5 uppercase tracking-wider">Brand Name</label>
                <select
                  value={productForm.brand_id}
                  onChange={(e) => setProductForm({ ...productForm, brand_id: e.target.value })}
                  required
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all text-xs sm:text-sm font-bold text-dark cursor-pointer"
                >
                  <option value="" disabled>Select a Brand</option>
                  {brands.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block text-xs font-bold text-textMuted mb-1.5 uppercase tracking-wider">Price (SAR)</label>
                <input
                  type="number"
                  step="0.01"
                  value={productForm.price}
                  onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                  placeholder="e.g. 99.00"
                  required
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all text-xs sm:text-sm font-medium text-dark"
                />
              </div>

              {/* Stock */}
              <div>
                <label className="block text-xs font-bold text-textMuted mb-1.5 uppercase tracking-wider">Inventory Stock</label>
                <input
                  type="number"
                  value={productForm.stock}
                  onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                  placeholder="e.g. 50"
                  required
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all text-xs sm:text-sm font-medium text-dark"
                />
              </div>

              {/* Image URL */}
              <div className="col-span-2">
                <label className="block text-xs font-bold text-textMuted mb-1.5 uppercase tracking-wider">Image URL</label>
                <input
                  type="text"
                  value={productForm.image_url}
                  onChange={(e) => setProductForm({ ...productForm, image_url: e.target.value })}
                  placeholder="e.g. /images/products/shirt.png"
                  required
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all text-xs sm:text-sm font-medium text-dark"
                />
              </div>

              {/* Description */}
              <div className="col-span-2">
                <label className="block text-xs font-bold text-textMuted mb-1.5 uppercase tracking-wider">Description</label>
                <textarea
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  placeholder="Provide product features, fit details, materials, and care guides..."
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all text-xs sm:text-sm font-medium text-dark h-20 resize-none"
                />
              </div>

              {/* New Arrival / Rating */}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="is_new_arrival"
                  checked={productForm.is_new_arrival}
                  onChange={(e) => setProductForm({ ...productForm, is_new_arrival: e.target.checked })}
                  className="w-4 h-4 text-primary focus:ring-primary border-slate-300 rounded cursor-pointer"
                />
                <label htmlFor="is_new_arrival" className="text-xs font-bold text-dark cursor-pointer uppercase tracking-wider select-none">New Arrival</label>
              </div>

              <div>
                <label className="block text-xs font-bold text-textMuted mb-1.5 uppercase tracking-wider">Rating (0 - 5.0)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  value={productForm.rating}
                  onChange={(e) => setProductForm({ ...productForm, rating: e.target.value })}
                  placeholder="5.0"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all text-xs sm:text-sm font-medium text-dark"
                />
              </div>

              {/* Sizes checklist */}
              <div className="col-span-2 border-t border-slate-100 pt-4">
                <label className="block text-xs font-bold text-textMuted mb-2.5 uppercase tracking-wider">Available Sizes</label>
                <div className="flex gap-4 flex-wrap">
                  {['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => {
                    const isChecked = productForm.sizes.includes(size);
                    return (
                      <label key={size} className="flex items-center gap-2 text-xs font-bold text-dark cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleSizeCheckboxChange(size)}
                          className="w-4 h-4 text-primary focus:ring-primary border-slate-300 rounded"
                        />
                        {size}
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Colors swatch constructor */}
              <div className="col-span-2 border-t border-slate-100 pt-4">
                <label className="block text-xs font-bold text-textMuted mb-2 uppercase tracking-wider">Color Swatches</label>
                
                {/* Current Swatches list */}
                <div className="flex gap-2 flex-wrap mb-3.5">
                  {productForm.colors.map((c, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 pl-2 pr-1.5 py-1 bg-slate-100 border border-slate-200 rounded-md text-[10px] font-bold text-dark">
                      <span className="w-2.5 h-2.5 rounded-full border border-slate-300" style={{ backgroundColor: c.hex_value }} />
                      <span>{c.color_name}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveColorSwatch(idx)}
                        className="text-textMuted hover:text-error ml-1 font-extrabold text-[12px] flex items-center justify-center"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  {productForm.colors.length === 0 && (
                    <span className="text-xs text-textMuted italic">No color swatches added yet.</span>
                  )}
                </div>

                {/* Add new swatch tool */}
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    placeholder="Color Name (e.g. Olive)"
                    value={newColorName}
                    onChange={(e) => setNewColorName(e.target.value)}
                    className="flex-grow px-3 py-1.5 border border-slate-200 rounded-lg outline-none bg-slate-50 focus:bg-white focus:border-primary transition-all text-xs font-medium text-dark"
                  />
                  <input
                    type="color"
                    value={newColorHex}
                    onChange={(e) => setNewColorHex(e.target.value)}
                    className="w-10 h-8 border border-slate-200 rounded-lg cursor-pointer bg-transparent shrink-0"
                  />
                  <button
                    type="button"
                    onClick={handleAddColorSwatch}
                    className="px-3.5 py-2 bg-slate-900 hover:bg-primary text-white text-xs font-bold rounded-lg transition-colors shrink-0"
                  >
                    + Add
                  </button>
                </div>
              </div>

              {/* Submit Product */}
              <div className="col-span-2 border-t border-slate-100 pt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-5 py-2.5 border border-slate-200 rounded-lg text-slate-600 text-xs sm:text-sm font-bold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold shadow-premium-sm transition-all active:scale-95"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
