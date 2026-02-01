import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './Cart.css';

const Cart = () => {
    const { items, updateQuantity, removeFromCart, cartTotal } = useCart();

    const shipping = cartTotal >= 15000 ? 0 : 500;
    const tax = cartTotal * 0.05;
    const total = cartTotal + shipping + tax;

    if (items.length === 0) {
        return (
            <div className="cart-page">
                <div className="container">
                    <div className="empty-cart">
                        <ShoppingBag size={64} />
                        <h2>Your cart is empty</h2>
                        <p>Looks like you haven't added anything to your cart yet.</p>
                        <Link to="/shop" className="btn btn-primary btn-lg">
                            Start Shopping
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="container">
                <div className="cart-header">
                    <h1>Shopping Cart</h1>
                    <p>{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
                </div>

                <div className="cart-layout">
                    {/* Cart Items */}
                    <div className="cart-items">
                        {items.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-image">
                                    {item.images && item.images[0] ? (
                                        <img src={item.images[0]} alt={item.name} />
                                    ) : (
                                        <div className="cart-item-placeholder">
                                            <Sparkles size={32} />
                                        </div>
                                    )}
                                </div>

                                <div className="cart-item-details">
                                    <h3>
                                        <Link to={`/product/${item.id}`}>{item.name}</Link>
                                    </h3>
                                    <div className="cart-item-category">{item.category}</div>
                                    <div className="cart-item-price">Rs. {item.price.toLocaleString()}</div>
                                    <div className="cart-item-quantity">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                            <Minus size={14} />
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                </div>

                                <div className="cart-item-actions">
                                    <div className="cart-item-total">
                                        Rs. {(item.price * item.quantity).toLocaleString()}
                                    </div>
                                    <button
                                        className="remove-btn"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        <Trash2 size={14} /> Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Cart Summary */}
                    <div className="cart-summary">
                        <h3>Order Summary</h3>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>Rs. {cartTotal.toLocaleString()}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>{shipping === 0 ? 'FREE' : `Rs. ${shipping.toLocaleString()}`}</span>
                        </div>
                        <div className="summary-row">
                            <span>Tax (5%)</span>
                            <span>Rs. {Math.round(tax).toLocaleString()}</span>
                        </div>
                        <div className="summary-row total">
                            <span>Total</span>
                            <span>Rs. {Math.round(total).toLocaleString()}</span>
                        </div>

                        <div className="promo-code">
                            <form className="promo-code-form" onSubmit={(e) => e.preventDefault()}>
                                <input type="text" placeholder="Promo code" />
                                <button type="submit">Apply</button>
                            </form>
                        </div>

                        <Link to="/checkout" className="btn btn-primary btn-lg checkout-btn">
                            Proceed to Checkout
                        </Link>

                        <Link to="/shop" className="continue-shopping">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
