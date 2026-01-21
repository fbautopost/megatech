import React, { useState } from 'react';
import './App.css';
import { Monitor, Laptop, ShoppingCart, Menu, X, Star, Truck, Shield, Phone } from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const products = [
    {
      id: 1,
      name: "Gaming PC Pro X",
      category: "Gaming PC",
      price: "Rs 180,299",
      image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=300&fit=crop",
      rating: 5,
      specs: "RTX 4070 | i7-13700K | 32GB RAM"
    },
    {
      id: 2,
      name: "UltraBook Elite",
      category: "Laptop",
      price: "Rs 150,000",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
      rating: 4,
      specs: "Intel i5 | 16GB RAM | 512GB SSD"
    },
    {
      id: 3,
      name: "Gaming Beast Station",
      category: "Gaming PC",
      price: "Rs 149,000",
      image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=300&fit=crop",
      rating: 5,
      specs: "RTX 4090 | i9-14900K | 64GB RAM"
    },
    {
      id: 4,
      name: "ProBook Creator",
      category: "Laptop",
      price: "Rs 135,599",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop",
      rating: 5,
      specs: "M2 Chip | 32GB RAM | 1TB SSD"
    },
    {
      id: 5,
      name: "RGB Gaming Keyboard",
      category: "Accessories",
      price: "Rs 1,200",
      image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&h=300&fit=crop",
      rating: 4,
      specs: "Mechanical | RGB Backlit"
    },
    {
      id: 6,
      name: "Wireless Gaming Mouse",
      category: "Accessories",
      price: "Rs 800",
      image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop",
      rating: 4,
      specs: "16000 DPI | Wireless"
    }
  ];

  const features = [
    { icon: <Truck size={32} />, title: "Free Shipping", desc: "On orders over Rs 500" },
    { icon: <Shield size={32} />, title: "2 Year Warranty", desc: "Full coverage protection" },
    { icon: <Phone size={32} />, title: "24/7 Support", desc: "Always here to help" }
  ];

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-content">
            <div className="logo">
              <Monitor size={32} />
              <span className="logo-text">Mega Tech Solutions</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="nav-menu desktop-menu">
              <a href="#home" className="nav-link">Home</a>
              <a href="#products" className="nav-link">Products</a>
              <a href="#about" className="nav-link">About</a>
              <a href="#contact" className="nav-link">Contact</a>
              <button className="cart-button">
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="mobile-menu-button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="mobile-menu">
            <a href="#home" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#products" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Products</a>
            <a href="#about" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#contact" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <h1 className="hero-title">
                Power Up Your
                <span className="gradient-text"> Gaming Experience</span>
              </h1>
              <p className="hero-description">
                Premium gaming PCs, laptops, and accessories for professionals and enthusiasts. Built for performance, designed for victory.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-primary">Shop Now</button>
                <button className="btn btn-secondary">Learn More</button>
              </div>
            </div>
            <div className="hero-image">
              <img 
                src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600&h=400&fit=crop" 
                alt="Gaming Setup"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-desc">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">Discover our best-selling gaming gear and accessories</p>
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-category">{product.category}</span>
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-specs">{product.specs}</p>
                  <div className="product-rating">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16}
                        className={i < product.rating ? 'star-filled' : 'star-empty'}
                      />
                    ))}
                  </div>
                  <div className="product-footer">
                    <span className="product-price">{product.price}</span>
                    <button onClick={addToCart} className="btn-add-cart">
                      <ShoppingCart size={16} />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop"
                alt="Team"
              />
            </div>
            <div className="about-content">
              <h2 className="about-title">About Mega Tech Solutions</h2>
              <p className="about-text">
                For over 10 years, we've been the trusted source for gaming enthusiasts and professionals seeking top-tier computer hardware. Our mission is to provide cutting-edge technology at competitive prices with exceptional customer service.
              </p>
              <p className="about-text">
                Whether you're building your dream gaming rig or upgrading your workstation, our expert team is here to guide you every step of the way.
              </p>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-number">10+</div>
                  <div className="stat-label">Years</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">50K+</div>
                  <div className="stat-label">Customers</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">500+</div>
                  <div className="stat-label">Products</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">Have questions? We'd love to hear from you.</p>
          </div>
          
          <div className="contact-form-wrapper">
            <form className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input 
                    type="text" 
                    className="form-input"
                    placeholder="Your name"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input 
                    type="email" 
                    className="form-input"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea 
                  rows="4"
                  className="form-input form-textarea"
                  placeholder="Tell us how we can help..."
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-column">
              <div className="footer-logo">
                <Monitor size={32} />
                <span className="footer-logo-text">Mega Tech</span>
              </div>
              <p className="footer-desc">Your trusted source for gaming hardware and accessories.</p>
            </div>
            <div className="footer-column">
              <h4 className="footer-title">Quick Links</h4>
              <div className="footer-links">
                <a href="#home" className="footer-link">Home</a>
                <a href="#products" className="footer-link">Products</a>
                <a href="#about" className="footer-link">About</a>
              </div>
            </div>
            <div className="footer-column">
              <h4 className="footer-title">Categories</h4>
              <div className="footer-links">
                <a href="#" className="footer-link">Gaming PCs</a>
                <a href="#" className="footer-link">Laptops</a>
                <a href="#" className="footer-link">Accessories</a>
              </div>
            </div>
            <div className="footer-column">
              <h4 className="footer-title">Contact</h4>
              <div className="footer-contact">
                <p>Email: megatechsolution1348@hotmail.com</p>
                <p>Phone: 92-306-9293923</p>
                <p>Mon-Fri: 9AM - 6PM</p>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Mega Tech Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
