import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube, Send } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
            setTimeout(() => setSubscribed(false), 3000);
        }
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-main">
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo" style={{ display: 'flex', alignItems: 'center', gap: '0', marginBottom: 'var(--spacing-md)' }}>
                            <img src="/images/logo.png" alt="SoKos" style={{ height: '75px', width: 'auto', marginRight: '-5px' }} />
                            <span style={{ fontSize: '2.5rem', fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--rose-gold-dark)' }}>SoKos</span>
                        </Link>
                        <p>
                            Discover the art of beauty with SoKos Cosmetics.
                            Premium, cruelty-free products designed to let your natural beauty shine.
                        </p>
                        <div className="footer-social">
                            <a href="#" className="social-link" aria-label="Instagram">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="social-link" aria-label="Facebook">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="social-link" aria-label="Twitter">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="social-link" aria-label="Youtube">
                                <Youtube size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Shop</h4>
                        <div className="footer-links">
                            <Link to="/shop?category=lips" className="footer-link">Lips</Link>
                            <Link to="/shop?category=face" className="footer-link">Face</Link>
                            <Link to="/shop?category=eyes" className="footer-link">Eyes</Link>
                            <Link to="/shop?category=skincare" className="footer-link">Skincare</Link>
                            <Link to="/shop?new=true" className="footer-link">New Arrivals</Link>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Help</h4>
                        <div className="footer-links">
                            <Link to="/contact" className="footer-link">Contact Us</Link>
                            <Link to="/about" className="footer-link">About Us</Link>
                            <Link to="/faqs" className="footer-link">FAQs</Link>
                            <Link to="/shipping" className="footer-link">Shipping</Link>
                            <Link to="/returns" className="footer-link">Returns</Link>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Newsletter</h4>
                        <p style={{ color: 'var(--light-gray)', fontSize: '0.875rem', marginBottom: 'var(--spacing-md)' }}>
                            Subscribe for exclusive offers and beauty tips.
                        </p>
                        <form className="newsletter-form" onSubmit={handleSubscribe}>
                            <input
                                type="email"
                                placeholder="Your email"
                                className="newsletter-input"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <button type="submit" className="newsletter-btn">
                                <Send size={16} />
                            </button>
                        </form>
                        {subscribed && (
                            <p style={{ color: 'var(--success)', fontSize: '0.75rem', marginTop: 'var(--spacing-sm)' }}>
                                ✓ Thanks for subscribing!
                            </p>
                        )}
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 SoKos Cosmetics. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <Link to="/privacy-policy">Privacy Policy</Link>
                        <Link to="/terms-of-service">Terms of Service</Link>
                        <Link to="/cookie-policy">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
