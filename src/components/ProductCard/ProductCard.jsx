import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Star, Check, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const [isAdded, setIsAdded] = useState(false);
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart(product);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 1500);
    };

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <Star
                key={i}
                size={12}
                className="star"
                fill={i < Math.floor(rating) ? '#FFD700' : 'none'}
                stroke={i < Math.floor(rating) ? '#FFD700' : '#ccc'}
            />
        ));
    };

    return (
        <div className="product-card">
            <div className="product-card-image">
                {product.images && product.images[0] ? (
                    <img src={product.images[0]} alt={product.name} />
                ) : (
                    <div className="product-card-placeholder">
                        <Sparkles size={48} />
                        <span>{product.name}</span>
                    </div>
                )}

                <div className="product-badges">
                    {product.isNew && <span className="badge badge-new">New</span>}
                    {product.originalPrice && (
                        <span className="badge badge-sale">Sale</span>
                    )}
                </div>

                <div className="product-actions">
                    <button className="product-action-btn" aria-label="Add to wishlist">
                        <Heart size={16} />
                    </button>
                    <Link to={`/product/${product.id}`} className="product-action-btn" aria-label="Quick view">
                        <Eye size={16} />
                    </Link>
                </div>
            </div>

            <div className="product-card-content">
                <div className="product-card-category">{product.category}</div>
                <h3 className="product-card-name">
                    <Link to={`/product/${product.id}`}>{product.name}</Link>
                </h3>

                <div className="product-card-rating">
                    <div className="stars">{renderStars(product.rating)}</div>
                    <span>({product.reviews})</span>
                </div>

                <div className="product-card-price">
                    <span className="current-price">Rs. {product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                        <span className="original-price">Rs. {product.originalPrice.toLocaleString()}</span>
                    )}
                </div>
            </div>

            <div className="product-card-footer">
                <button
                    className={`add-to-cart-btn ${isAdded ? 'added' : ''}`}
                    onClick={handleAddToCart}
                >
                    {isAdded ? (
                        <>
                            <Check size={16} /> Added
                        </>
                    ) : (
                        <>
                            <ShoppingBag size={16} /> Add to Cart
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
