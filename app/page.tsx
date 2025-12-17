'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/context';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

interface Category {
  _id: string;
  name: string;
}

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  averageRating?: number;
  reviewCount?: number;
}

export default function Home() {
  const { isAuthenticated, user } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [popularProducts, setPopularProducts] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [filteredNewArrivals, setFilteredNewArrivals] = useState<Product[]>([]);
  const [sortFilter, setSortFilter] = useState('all');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [heroIndex, setHeroIndex] = useState(0);
  const [countdown, setCountdown] = useState({ days: 2, hours: 10, minutes: 24, seconds: 8 });

  // Flash Sale Countdown Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const faqs = [
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Google Pay. All transactions are encrypted and secure using industry-standard SSL technology.'
    },
    {
      question: 'How long does shipping take?',
      answer: 'Standard shipping typically takes 5-7 business days. Express shipping is available and takes 2-3 business days. Free shipping is offered on all orders over $50 within the continental US.'
    },
    {
      question: 'Do you ship internationally?',
      answer: 'Yes! We ship to over 100 countries worldwide. International shipping times vary by location but typically range from 7-14 business days. Customs fees may apply depending on your country.'
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day money-back guarantee on all products. Items must be in original condition with all packaging and accessories. Simply contact our support team to initiate a return.'
    },
    {
      question: 'How can I track my order?',
      answer: 'Once your order ships, you\'ll receive a tracking number via email. You can use this number to track your package in real-time through our website or the carrier\'s tracking system.'
    }
  ];

  const heroSlides = [
    'Experience Quality Products',
    'Shop with Confidence',
    'Fast & Secure Delivery',
  ];

  useEffect(() => {
    fetchCategories();
    fetchPopularProducts();
    fetchNewArrivals();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories');
      const data = await res.json();
      if (data.success) {
        setCategories(data.data.slice(0, 6));
      }
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  };

  const fetchPopularProducts = async () => {
    try {
      const res = await fetch('/api/products?sortBy=averageRating&sortOrder=desc');
      const data = await res.json();
      if (data.success) {
        setPopularProducts(data.data.slice(0, 4));
      }
    } catch (err) {
      console.error('Failed to fetch products:', err);
    }
  };

  const fetchNewArrivals = async () => {
    try {
      const res = await fetch('/api/products?sortBy=createdAt&sortOrder=desc');
      const data = await res.json();
      if (data.success) {
        setNewArrivals(data.data);
        setFilteredNewArrivals(data.data.slice(0, 10));
      }
    } catch (err) {
      console.error('Failed to fetch products:', err);
    }
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSortFilter(value);
    let sorted = [...newArrivals];

    switch(value) {
      case 'price-low':
        sorted = sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted = sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        // Already sorted by createdAt
        break;
      case 'popular':
        sorted = sorted.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
        break;
      default:
        // All categories - no additional sorting
        break;
    }

    setFilteredNewArrivals(sorted.slice(0, 10));
  };

  return (
    <div>
      <Header />
      
      {/* Hero Section */}
      <div className="hero-modern">
        <div className="hero-content-wrapper">
          <div className="hero-text">
            <h1 className="hero-title-modern">Your One-Stop<br/>Electronic Market</h1>
            <p className="hero-subtitle">Discover amazing deals on the latest electronics and gadgets.<br/>Quality products, unbeatable prices, and fast shipping guaranteed!</p>
            <Link href="/shop">
              <button className="btn-hero">Shop Now</button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container main-content">
        {/* Feature Cards */}
        <div className="features-section">
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div className="feature-text">
              <h3>24/7 Support</h3>
              <p>Customer service available round the clock</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            <div className="feature-text">
              <h3>Secure Payment</h3>
              <p>100% secure transactions & data protection</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="3" width="15" height="13"/>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <div className="feature-text">
              <h3>Free Shipping</h3>
              <p>Fast & free delivery on orders over $50</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 11l3 3L22 4"/>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
              </svg>
            </div>
            <div className="feature-text">
              <h3>Easy Returns</h3>
              <p>30-day money back guarantee</p>
            </div>
          </div>
        </div>

        {/* Promo Banners */}
        <div className="promo-banners">
          <div className="promo-banner promo-banner-left">
            <div className="promo-content">
              <h2>Free Shipping<br/>Everywhere!</h2>
              <p>Get free delivery on all orders over $50. No hidden fees, no surprises. Shop now and save on shipping costs worldwide!</p>
              <Link href="/shop">
                <button className="btn-promo">Shop Now</button>
              </Link>
            </div>
            <div className="promo-image">
              <img src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=400&h=300&fit=crop" alt="Stacked cardboard shipping boxes" />
            </div>
          </div>
          <div className="promo-banner promo-banner-right">
            <div className="promo-content">
              <h2>Mega Sale<br/>Up to 50% Off</h2>
              <p>Limited time offer! Save big on top electronics and accessories. Don't miss out!</p>
              <Link href="/shop">
                <button className="btn-promo">Shop Now</button>
              </Link>
            </div>
            <div className="promo-image">
              <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop" alt="Watches" />
            </div>
          </div>
        </div>

        {/* New Products */}
        {newArrivals.length > 0 && (
          <div id="new-products" className="products-section-modern">
            <div className="section-header-with-filters">
              <h2 className="section-title-modern">New Products</h2>
              <div className="product-filters">
                <select className="filter-select" value={sortFilter} onChange={handleSortChange}>
                  <option value="all">Sort by: All Categories</option>
                  <option value="price-low">Sort by: Price Low to High</option>
                  <option value="price-high">Sort by: Price High to Low</option>
                  <option value="newest">Sort by: Newest First</option>
                  <option value="popular">Sort by: Most Popular</option>
                </select>
              </div>
            </div>
            <div className="products-grid-modern">
              {filteredNewArrivals.slice(0, 5).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
            <div className="load-more-container">
              <button className="btn-load-more">Load More</button>
            </div>
          </div>
        )}

        {/* Flash Sale Banner */}
        <div className="sale-banner-section">
          <div className="sale-banner-left">
            <div className="flash-sale-badge">⚡ FLASH SALE</div>
            <h2>Limited Time Offer!</h2>
            <p className="sale-subtitle">Hurry up! Don't miss out on these amazing deals before time runs out.</p>
            <div className="countdown">
              <div className="countdown-item">
                <span className="countdown-value">{String(countdown.days).padStart(2, '0')}</span>
                <span className="countdown-label">DAYS</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-value">{String(countdown.hours).padStart(2, '0')}</span>
                <span className="countdown-label">HOURS</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-value">{String(countdown.minutes).padStart(2, '0')}</span>
                <span className="countdown-label">MINS</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-value">{String(countdown.seconds).padStart(2, '0')}</span>
                <span className="countdown-label">SECS</span>
              </div>
            </div>
            <Link href="/shop">
              <button className="btn-sale">Shop Now</button>
            </Link>
          </div>
          <div className="sale-products">
            {popularProducts.slice(0, 2).map((product) => (
              <div key={product._id} className="sale-product-card">
                <div className="sale-product-image">
                  <img src={product.image || 'https://via.placeholder.com/200'} alt={product.name} />
                </div>
                <div className="sale-product-info">
                  <h3>{product.name}</h3>
                  <p className="sale-product-price">${product.price}</p>
                  <Link href={`/ui/products/${product._id}`}>
                    <button className="btn-add-cart">Add To Cart</button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Best Seller */}
        {popularProducts.length > 0 && (
          <div id="best-seller" className="products-section-modern">
            <div className="section-header">
              <h2 className="section-title-modern">Best Seller</h2>
              <Link href="/shop" className="view-all-link">View All →</Link>
            </div>
            <div className="products-grid-best-seller">
              {popularProducts.slice(0, 6).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        )}

        {/* Buy One Get One Banner */}
        <div className="bogo-banner">
          <div className="bogo-content">
            <h2>Buy One,<br/>Get One Free!</h2>
            <p>Special offer for new customers! Get 50% off on your second item. Limited time only.</p>
            <Link href="/shop">
              <button className="btn-bogo">Shop Now</button>
            </Link>
          </div>
          <div className="bogo-image">
            <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop" alt="Headphones" />
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section-new">
          <h2 className="section-title-modern">Frequently Asked Questions</h2>
          <p className="faq-subtitle-new">Find answers to common questions about our products and services</p>
          <div className="faq-accordion">
            {faqs.map((faq, index) => (
              <div key={index} className={`faq-accordion-item ${activeFaq === index ? 'active' : ''}`}>
                <button 
                  className="faq-accordion-button"
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                >
                  <span className="faq-question">{faq.question}</span>
                  <svg 
                    className="faq-icon-chevron"
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                  >
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>
                {activeFaq === index && (
                  <div className="faq-accordion-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="newsletter-section">
          <div className="newsletter-content">
            <h2>Stay in the Loop</h2>
            <p>Subscribe to our newsletter for exclusive deals, new arrivals, and tech tips!</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Email address" />
              <button type="submit" className="btn-subscribe">Subscribe</button>
            </form>
          </div>
          <div className="newsletter-image">
            <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&h=400&fit=crop" alt="Keyboard" />
          </div>
        </div>

        {/* Admin Actions */}
        {isAuthenticated && user?.role === 'admin' && (
          <div style={{ textAlign: 'center', margin: '3rem 0', padding: '2rem', background: 'var(--gray-100)', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '1rem' }}>Admin Controls</h3>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/ui/products">
                <button className="btn btn-primary">
                  Manage Products
                </button>
              </Link>
              <Link href="/ui/categories">
                <button className="btn btn-outline">
                  Manage Categories
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { isAuthenticated, token } = useAuth();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }

    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ product: product._id, quantity: 1 }),
      });
      const data = await res.json();
      if (data.success) {
        alert('Product added to cart!');
      }
    } catch (err) {
      alert('Failed to add to cart');
    }
  };

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      alert('Please login to add to wishlist');
      return;
    }

    try {
      const res = await fetch('/api/wishlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ product: product._id }),
      });
      const data = await res.json();
      if (data.success) {
        alert('Added to wishlist!');
      }
    } catch (err) {
      alert('Failed to add to wishlist');
    }
  };

  return (
    <Link href={`/ui/products/${product._id}`}>
      <div className="product-card">
        <div className="product-image-modern">
          {product.image ? (
            <img src={product.image} alt={product.name} />
          ) : (
            <div className="product-placeholder">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <path d="M21 15l-5-5L5 21"/>
              </svg>
            </div>
          )}
          <div className="product-badge">-50%</div>
        </div>
        <div className="product-actions-modern">
          <button className="product-action-btn-modern" onClick={handleWishlist} title="Add to Wishlist">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          <button className="product-action-btn-modern" onClick={handleAddToCart} title="Add to Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
          </button>
        </div>
        <div className="product-info-modern">
          <div className="product-category">PHONE</div>
          <div className="product-name-modern">{product.name}</div>
          {product.averageRating && (
            <div className="product-rating-modern">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < Math.floor(product.averageRating!) ? 'star-filled' : 'star-empty-modern'}>
                  ★
                </span>
              ))}
              <span className="review-count">
                ({product.reviewCount || 0})
              </span>
            </div>
          )}
          <div className="product-price-modern">${product.price.toFixed(2)}</div>
        </div>
      </div>
    </Link>
  );
}
