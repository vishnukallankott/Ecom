'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FilterSidebar from '@/components/FilterSidebar';
import ProductCard from '@/components/ProductCard';
import ProductDetailModal from '@/components/ProductDetailModal';
import CartDrawer from '@/components/CartDrawer';
import AuthModal from '@/components/AuthModal';
import Breadcrumb from '@/components/Breadcrumb';
import CatalogControls from '@/components/CatalogControls';
import SkeletonLoader from '@/components/SkeletonLoader';
import EmptyState from '@/components/EmptyState';

import { Product, BrandData, CartItem, UserSession, ProductColor } from '@/types';

export default function Storefront() {
  // Storefront State
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<BrandData[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(300);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('popular');

  // Interface States
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Auth States
  const [userSession, setUserSession] = useState<UserSession | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Check local storage for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('ecom_user');
    const savedToken = localStorage.getItem('ecom_token');
    if (savedUser && savedToken) {
      try {
        setUserSession(JSON.parse(savedUser));
      } catch (err) {
        console.error('Error loading session:', err);
      }
    }
  }, []);

  // Fetch Products on filter changes
  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (searchQuery) queryParams.set('search', searchQuery);
        if (selectedBrands.length > 0) queryParams.set('brands', selectedBrands.join(','));
        if (minPrice > 0) queryParams.set('minPrice', minPrice.toString());
        if (maxPrice < 300) queryParams.set('maxPrice', maxPrice.toString());
        if (selectedSizes.length > 0) queryParams.set('sizes', selectedSizes.join(','));
        if (selectedColors.length > 0) queryParams.set('colors', selectedColors.join(','));
        if (sortBy) queryParams.set('sort', sortBy);

        const response = await fetch(`/api/products?${queryParams.toString()}`);
        const result = await response.json();
        
        if (result.success) {
          setProducts(result.data.products);
          setBrands(result.data.brands);
        }
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [searchQuery, selectedBrands, minPrice, maxPrice, selectedSizes, selectedColors, sortBy]);

  // Auth Action Handlers
  const handleAuthSuccess = (user: UserSession, token: string) => {
    setUserSession(user);
    localStorage.setItem('ecom_user', JSON.stringify(user));
    localStorage.setItem('ecom_token', token);
  };

  const handleSignOut = () => {
    setUserSession(null);
    localStorage.removeItem('ecom_user');
    localStorage.removeItem('ecom_token');
  };

  // Wishlist Handlers
  const handleWishlistToggle = (productId: number) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  // Cart Handlers
  const handleAddToCart = (product: Product, qty: number, sz: string, col: ProductColor) => {
    const existingIndex = cart.findIndex(
      item => item.product.id === product.id && item.size === sz && item.color.color_name === col.color_name
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += qty;
      setCart(updated);
    } else {
      setCart([...cart, {
        product: {
          id: product.id,
          brand_id: product.brand_id,
          brand_name: product.brand_name,
          name: product.name,
          price: product.price,
          image_url: product.image_url
        },
        quantity: qty,
        size: sz,
        color: col
      }]);
    }
  };

  const handleUpdateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(index);
    } else {
      const updated = [...cart];
      updated[index].quantity = quantity;
      setCart(updated);
    }
  };

  const handleRemoveItem = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleClearFilters = () => {
    setSelectedBrands([]);
    setMinPrice(0);
    setMaxPrice(300);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSortBy('popular');
  };

  // Compute total items in cart
  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="bg-bgSoft min-h-screen flex flex-col font-outfit">
      {/* Header with Auth Props */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cartItemsCount}
        wishlistCount={wishlist.length}
        onCartClick={() => setIsCartOpen(true)}
        user={userSession}
        onSignInClick={() => setIsAuthModalOpen(true)}
        onSignOutClick={handleSignOut}
      />

      <div className="main-wrapper flex-grow pb-20 w-full max-w-[2000px] mx-auto px-5 sm:px-10">
        {/* Hero Section */}
        <Hero />

        {/* Catalog Main Layout */}
        <main id="products-catalog" className="flex flex-col gap-5 mt-2.5">
          {/* Breadcrumb */}
          <div className="flex justify-between items-center flex-wrap gap-2.5">
            <Breadcrumb />
          </div>

          {/* Results Summary and Title */}
          <div className="flex justify-between items-center border-b border-borderCol pb-4 flex-wrap sm:flex-nowrap gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-dark">
                {loading ? 'Searching clothes...' : `${products.length} result${products.length === 1 ? '' : 's'} for clothes`}
              </h2>
            </div>
            
            {/* Mobile Filter Toggle Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-borderCol rounded-lg text-xs sm:text-sm font-bold bg-white text-dark hover:border-primary hover:text-primary transition-all active:scale-95 shadow-premium-sm"
            >
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
              </svg>
              Filter
            </button>

            {/* Catalog Sorting Controls */}
            <div className="hidden lg:block">
              <CatalogControls
                layoutMode={layoutMode}
                setLayoutMode={setLayoutMode}
                sortBy={sortBy}
                setSortBy={setSortBy}
              />
            </div>
            {/* Mobile Catalog Sorting Controls */}
            <div className="lg:hidden w-full sm:w-auto flex justify-end">
              <CatalogControls
                layoutMode={layoutMode}
                setLayoutMode={setLayoutMode}
                sortBy={sortBy}
                setSortBy={setSortBy}
              />
            </div>
          </div>

          {/* Catalog Layout Body */}
          <div className="flex gap-10">
            {/* Desktop Filter Sidebar */}
            <div className="hidden lg:block">
              <FilterSidebar
                brands={brands}
                selectedBrands={selectedBrands}
                setSelectedBrands={setSelectedBrands}
                minPrice={minPrice}
                setMinPrice={setMinPrice}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                selectedSizes={selectedSizes}
                setSelectedSizes={setSelectedSizes}
                selectedColors={selectedColors}
                setSelectedColors={setSelectedColors}
                onClearAll={handleClearFilters}
              />
            </div>

            {/* Product List/Grid View */}
            <div className="flex-grow">
              {loading ? (
                /* Skeleton Loader */
                <SkeletonLoader layoutMode={layoutMode} count={6} />
              ) : products.length === 0 ? (
                /* Empty State */
                <EmptyState onReset={handleClearFilters} />
              ) : (
                /* Products display */
                <div
                  className={`grid gap-6 ${
                    layoutMode === 'grid'
                      ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                      : 'grid-cols-1'
                  }`}
                >
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlist.includes(product.id)}
                      onWishlistToggle={handleWishlistToggle}
                      onProductClick={setSelectedProduct}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Cart Drawer */}
      <CartDrawer
        cartItems={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Authentication Modal */}
      {isAuthModalOpen && (
        <AuthModal
          onClose={() => setIsAuthModalOpen(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {/* Mobile Filter Drawer Overlay */}
      {isMobileFilterOpen && (
        <div
          onClick={() => setIsMobileFilterOpen(false)}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[110] flex justify-start animate-[fadeIn_0.25s_ease-out]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] h-full bg-white shadow-premium-lg p-5 overflow-y-auto relative animate-[slideInLeft_0.3s_cubic-bezier(0.16,1,0.3,1)]"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              aria-label="Close Filter"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-bgSoft hover:bg-borderCol flex items-center justify-center transition-colors"
            >
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 text-dark">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="mt-8">
              <FilterSidebar
                brands={brands}
                selectedBrands={selectedBrands}
                setSelectedBrands={setSelectedBrands}
                minPrice={minPrice}
                setMinPrice={setMinPrice}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                selectedSizes={selectedSizes}
                setSelectedSizes={setSelectedSizes}
                selectedColors={selectedColors}
                setSelectedColors={setSelectedColors}
                onClearAll={handleClearFilters}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
