import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    Star, Heart, Minus, Plus, ShoppingBag, Check,
    Truck, Shield, RefreshCw, ChevronRight, Sparkles
} from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { useCart } from '../../context/CartContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const { getProduct, products } = useProducts();
    const { addToCart } = useCart();

    const product = getProduct(id);

    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState(0);
    const [selectedShade, setSelectedShade] = useState(0);
    const [activeTab, setActiveTab] = useState('description');
    const [isAdded, setIsAdded] = useState(false);

    if (!product) {
        return (
            <div className="product-detail-page">
                <div className="container">
                    <div className="no-products" style={{ padding: '4rem', textAlign: 'center' }}>
                        <h2>Product not found</h2>
                        <p>The product you're looking for doesn't exist.</p>
                        <Link to="/shop" className="btn btn-primary mt-lg">Back to Shop</Link>
                    </div>
                </div>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    const relatedProducts = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <Star
                key={i}
                size={18}
                fill={i < Math.floor(rating) ? '#FFD700' : 'none'}
                stroke={i < Math.floor(rating) ? '#FFD700' : '#ccc'}
            />
        ));
    };

    return (
        <div className="product-detail-page">
            <div className="container">
                <div className="product-detail-grid">
                    {/* Gallery */}
                    <div className="product-gallery">
                        <div className="gallery-main">
                            {product.images && product.images[0] ? (
                                <img
                                    src={product.images[0]}
                                    alt={product.name}
                                    className="gallery-main-image"
                                />
                            ) : (
                                <div className="gallery-placeholder">
                                    <Sparkles size={80} />
                                    <span>{product.name}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="product-info">
                        <div className="product-breadcrumb">
                            <Link to="/">Home</Link>
                            <ChevronRight size={14} />
                            <Link to="/shop">Shop</Link>
                            <ChevronRight size={14} />
                            <Link to={`/shop?category=${product.category}`}>
                                {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                            </Link>
                        </div>

                        <h1 className="product-title">{product.name}</h1>

                        <div className="product-rating">
                            <div className="stars">{renderStars(product.rating)}</div>
                            <span>{product.rating} ({product.reviews} reviews)</span>
                        </div>

                        <div className="product-price">
                            <span className="current">Rs. {product.price.toLocaleString()}</span>
                            {product.originalPrice && (
                                <>
                                    <span className="original">Rs. {product.originalPrice.toLocaleString()}</span>
                                    <span className="discount">
                                        {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                                    </span>
                                </>
                            )}
                        </div>

                        <p className="product-description">{product.description}</p>

                        {/* Options */}
                        <div className="product-options">
                            {product.colors && (
                                <div className="option-group">
                                    <label className="option-label">
                                        Color: <span>{product.colors[selectedColor]}</span>
                                    </label>
                                    <div className="shade-options">
                                        {product.colors.map((color, index) => (
                                            <button
                                                key={color}
                                                className={`shade-option ${selectedColor === index ? 'active' : ''}`}
                                                onClick={() => setSelectedColor(index)}
                                            >
                                                {color}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {product.shades && (
                                <div className="option-group">
                                    <label className="option-label">
                                        Shade: <span>{product.shades[selectedShade]}</span>
                                    </label>
                                    <div className="shade-options">
                                        {product.shades.map((shade, index) => (
                                            <button
                                                key={shade}
                                                className={`shade-option ${selectedShade === index ? 'active' : ''}`}
                                                onClick={() => setSelectedShade(index)}
                                            >
                                                {shade}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Quantity */}
                        <div className="quantity-selector">
                            <span className="option-label" style={{ marginBottom: 0, marginRight: 'var(--spacing-md)' }}>
                                Quantity:
                            </span>
                            <button
                                className="quantity-btn"
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            >
                                <Minus size={16} />
                            </button>
                            <span className="quantity-value">{quantity}</span>
                            <button
                                className="quantity-btn"
                                onClick={() => setQuantity(quantity + 1)}
                            >
                                <Plus size={16} />
                            </button>
                        </div>

                        {/* ADD TO CART BUTTON - Above shipping info */}
                        <div style={{
                            display: 'flex',
                            gap: '16px',
                            marginTop: '24px',
                            marginBottom: '24px',
                            width: '100%'
                        }}>
                            <button
                                onClick={handleAddToCart}
                                style={{
                                    flex: 1,
                                    height: '60px',
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    letterSpacing: '1px',
                                    textTransform: 'uppercase',
                                    background: isAdded ? '#4CAF50' : 'linear-gradient(135deg, #B76E79 0%, #D4A574 50%, #B76E79 100%)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '12px',
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 20px rgba(183, 110, 121, 0.4)',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                {isAdded ? (
                                    <>
                                        <Check size={24} /> Added to Cart!
                                    </>
                                ) : (
                                    <>
                                        <ShoppingBag size={24} /> Add to Cart
                                    </>
                                )}
                            </button>
                            <button
                                style={{
                                    width: '60px',
                                    height: '60px',
                                    border: '2px solid #E5D6C8',
                                    borderRadius: '12px',
                                    background: 'white',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <Heart size={26} color="#B76E79" />
                            </button>
                        </div>

                        {/* Meta - shipping info */}
                        <div className="product-meta">
                            <div className="meta-item">
                                <Truck size={18} />
                                <div>
                                    <strong>Free Shipping</strong> on orders over Rs. 15,000
                                </div>
                            </div>
                            <div className="meta-item">
                                <RefreshCw size={18} />
                                <div>
                                    <strong>30-Day Returns</strong> for a full refund
                                </div>
                            </div>
                            <div className="meta-item">
                                <Shield size={18} />
                                <div>
                                    <strong>Secure Checkout</strong> with SSL encryption
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="product-tabs">
                    <div className="tabs-header">
                        <button
                            className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                            onClick={() => setActiveTab('description')}
                        >
                            Description
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'ingredients' ? 'active' : ''}`}
                            onClick={() => setActiveTab('ingredients')}
                        >
                            Ingredients
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                            onClick={() => setActiveTab('reviews')}
                        >
                            Reviews ({product.reviews})
                        </button>
                    </div>
                    <div className="tab-content">
                        {activeTab === 'description' && (
                            <div>
                                <p>{product.description}</p>
                                <p style={{ marginTop: 'var(--spacing-md)' }}>
                                    Discover the perfect blend of luxury and performance with this premium cosmetic.
                                    Formulated with care using only the finest ingredients, this product delivers
                                    exceptional results while being gentle on your skin.
                                </p>
                            </div>
                        )}
                        {activeTab === 'ingredients' && (
                            <div>
                                <p><strong>Key Ingredients:</strong> {product.ingredients || 'Premium quality ingredients'}</p>
                                <p style={{ marginTop: 'var(--spacing-md)' }}>
                                    All SoKos products are cruelty-free, vegan, and formulated without parabens,
                                    sulfates, or harmful chemicals.
                                </p>
                            </div>
                        )}
                        {activeTab === 'reviews' && (
                            <div>
                                <p>Customer reviews coming soon! Be the first to review this product.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="related-products">
                        <h2>You May Also Like</h2>
                        <div className="related-grid">
                            {relatedProducts.map(p => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductDetail;
