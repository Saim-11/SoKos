import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { cartCount } = useCart();
    const { isAuthenticated, isAdmin } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="header-container">
                <Link to="/" className="logo" onClick={closeMobileMenu}>
                    <div>
                        <div className="logo-text">SoKos</div>
                        <div className="logo-tagline">Glow with SoKos</div>
                    </div>
                </Link>

                <nav className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
                    <NavLink to="/" className="nav-link" onClick={closeMobileMenu}>
                        Home
                    </NavLink>
                    <NavLink to="/shop" className="nav-link" onClick={closeMobileMenu}>
                        Shop
                    </NavLink>
                    <NavLink to="/about" className="nav-link" onClick={closeMobileMenu}>
                        About
                    </NavLink>
                    <NavLink to="/contact" className="nav-link" onClick={closeMobileMenu}>
                        Contact
                    </NavLink>
                    {isAdmin && (
                        <NavLink to="/admin" className="nav-link" onClick={closeMobileMenu}>
                            Admin
                        </NavLink>
                    )}
                </nav>

                <div className="header-actions">
                    <Link to="/shop" className="header-icon" aria-label="Search">
                        <Search size={20} />
                    </Link>
                    <Link
                        to={isAuthenticated ? "/account" : "/login"}
                        className="header-icon"
                        aria-label="Account"
                    >
                        <User size={20} />
                    </Link>
                    <Link to="/cart" className="header-icon" aria-label="Cart">
                        <ShoppingBag size={20} />
                        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                    </Link>
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
