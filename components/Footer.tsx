'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer-modern">
      <div className="footer-content">
        <div className="footer-grid">
          {/* Brand Section */}
          <div className="footer-section footer-brand">
            <h3 className="footer-logo">ShopMe</h3>
            <p className="footer-description">
              Your trusted destination for quality electronics and gadgets. 
              Shop with confidence and enjoy fast, reliable service.
            </p>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span>+233 260 867 967</span>
              </div>
              <div className="footer-contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span>support@ShopMe.com</span>
              </div>
            </div>
          </div>

          {/* Links Section */}
          <div className="footer-section">
            <h4 className="footer-title">Links</h4>
            <ul className="footer-links">
              <li><Link href="/shop">Shop</Link></li>
              <li><Link href="/ui/cart">About Us</Link></li>
              <li><Link href="/ui/orders">Contact</Link></li>
              <li><Link href="/ui/profile">My Account</Link></li>
            </ul>
          </div>

          {/* Support Section */}
          <div className="footer-section">
            <h4 className="footer-title">Support</h4>
            <ul className="footer-links">
              <li><Link href="#">Help Center</Link></li>
              <li><Link href="#">Privacy Policy</Link></li>
              <li><Link href="#">Terms of Service</Link></li>
              <li><Link href="#">Shipping Info</Link></li>
            </ul>
          </div>

          {/* Categories Section */}
          <div className="footer-section">
            <h4 className="footer-title">Categories</h4>
            <ul className="footer-links">
              <li><Link href="/shop">Electronics</Link></li>
              <li><Link href="/shop">Computers</Link></li>
              <li><Link href="/shop">Smart Devices</Link></li>
              <li><Link href="/shop">Accessories</Link></li>
            </ul>
          </div>

          {/* Payment Section */}
          <div className="footer-section">
            <h4 className="footer-title">Payments</h4>
            <div className="payment-methods">
              <div className="payment-icon">VISA</div>
              <div className="payment-icon">
                <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
                  <rect width="32" height="20" rx="2" fill="#252525"/>
                  <circle cx="12" cy="10" r="6" fill="#EB001B"/>
                  <circle cx="20" cy="10" r="6" fill="#F79E1B"/>
                </svg>
              </div>
              <div className="payment-icon">AMEX</div>
              <div className="payment-icon">PayPal</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">© 2025 ShopMe. All rights reserved.</p>
          <div className="footer-policies">
            <Link href="#">Privacy Policy</Link>
            <span className="separator">|</span>
            <Link href="#">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

