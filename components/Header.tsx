'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/context';
import { useState, useEffect } from 'react';

export default function Header() {
  const { isAuthenticated, user } = useAuth();
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const [categories, setCategories] = useState<any[]>([]);
  const [showCategoriesDropdown, setShowCategoriesDropdown] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCartCount();
    } else {
      setCartCount(0);
      setCartTotal(0);
    }
    fetchCategories();
  }, [isAuthenticated]);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories');
      const data = await res.json();
      if (data.success) {
        setCategories(data.data.slice(0, 8));
      }
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  };

  const fetchCartCount = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setCartCount(0);
        setCartTotal(0);
        return;
      }
      
      const res = await fetch('/api/cart', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (!res.ok) {
        setCartCount(0);
        setCartTotal(0);
        return;
      }
      
      const data = await res.json();
      if (data.success && data.data.items) {
        setCartCount(data.data.items.length);
        
        // Calculate actual cart total
        const total = data.data.items.reduce((sum: number, item: any) => {
          return sum + (item.product?.price || 0) * (item.quantity || 1);
        }, 0);
        setCartTotal(total);
      } else {
        setCartCount(0);
        setCartTotal(0);
      }
    } catch (err) {
      setCartCount(0);
      setCartTotal(0);
    }
  };

  return (
    <>
      {/* Main Header */}
      <header className="header">
        <div className="header-content">
          <Link href="/" className="logo">
            <span className="logo-text">ShopMe</span>
          </Link>

          <form className="search-bar-modern" onSubmit={(e) => {
          e.preventDefault();
          const searchTerm = (e.currentTarget.querySelector('input') as HTMLInputElement)?.value;
          if (searchTerm) {
            window.location.href = `/shop?search=${encodeURIComponent(searchTerm)}`;
          }
        }}>
          <input
            type="text"
            placeholder="Search Products..."
          />
          <button type="submit" className="search-btn-modern">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
        </form>

        <div className="header-actions-modern">
          <Link href="/ui/cart" className="header-icon-main" title="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            {cartCount > 0 && (
              <span className="header-badge-modern">{cartCount}</span>
            )}
            <span className="header-label-modern">Cart<br/><span style={{ fontWeight: '700' }}>${cartTotal.toFixed(2)}</span></span>
          </Link>

          {isAuthenticated ? (
            <>
              <Link href="/ui/wishlist" className="header-icon-small" title="Wishlist">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </Link>
              <Link href="/ui/profile" className="header-icon-small" title="Profile">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </Link>
            </>
          ) : (
            <Link href="/auth/login" className="header-icon-main" title="User">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <span className="header-label-modern">User<br/><span style={{ fontWeight: '700' }}>Account</span></span>
            </Link>
          )}

          {!isAuthenticated && (
            <div style={{ display: 'flex', gap: '0.5rem', marginLeft: '1rem' }}>
              <Link href="/auth/login">
                <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                  Login
                </button>
              </Link>
              <Link href="/auth/register">
                <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                  Sign Up
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>

    {/* Navigation Bar */}
    <nav className="main-nav">
      <div className="main-nav-content">
        <div className="nav-left">
          <div 
            className="nav-dropdown"
            onMouseEnter={() => setShowCategoriesDropdown(true)}
            onMouseLeave={() => setShowCategoriesDropdown(false)}
          >
            <button className="nav-link nav-categories">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '0.5rem' }}>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
              All Categories
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginLeft: '0.5rem' }}>
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            {showCategoriesDropdown && categories.length > 0 && (
              <div className="nav-dropdown-menu">
                {categories.map((category) => (
                  <Link 
                    key={category._id} 
                    href={`/shop?category=${category._id}`}
                    className="nav-dropdown-item"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/shop" className="nav-link">
            Shop
          </Link>
          {isAuthenticated && (user?.role === 'seller' || user?.role === 'admin') && (
            <Link href="/ui/seller/dashboard" className="nav-link">
              Seller Dashboard
            </Link>
          )}
          {isAuthenticated && user?.role === 'admin' && (
            <Link href="/ui/admin/dashboard" className="nav-link">
              Admin
            </Link>
          )}
        </div>

        <div className="nav-right">
          <Link href="/shop" className="nav-link nav-sale">
            LIMITED SALE 🔥
          </Link>
          <Link href="/#new-products" className="nav-link">
            New Arrival
          </Link>
          <Link href="/#best-seller" className="nav-link">
            Best Seller
          </Link>
        </div>
      </div>
    </nav>
  </>
  );
}

