import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    User, MapPin, CreditCard, Check, Sparkles,
    Lock, ArrowLeft
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import './Checkout.css';

const Checkout = () => {
    const navigate = useNavigate();
    const { items, cartTotal, clearCart } = useCart();
    const { user, isAuthenticated } = useAuth();
    const { createOrder } = useOrders();

    const [step, setStep] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState('stripe');
    const [orderComplete, setOrderComplete] = useState(false);
    const [orderId, setOrderId] = useState('');

    const [formData, setFormData] = useState({
        email: user?.email || '',
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        address: '',
        city: '',
        state: '',
        zip: '',
        country: 'Pakistan',
        phone: '',
        cardNumber: '',
        cardExpiry: '',
        cardCvc: '',
        cardName: ''
    });

    const shipping = cartTotal >= 15000 ? 0 : 500;
    const tax = cartTotal * 0.05;
    const total = cartTotal + shipping + tax;

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (step < 3) {
            setStep(step + 1);
            return;
        }

        // Create order
        const order = createOrder({
            userId: user?.id || 'guest',
            items,
            subtotal: cartTotal,
            shipping,
            tax,
            total,
            paymentMethod,
            shippingAddress: {
                ...formData
            }
        });

        setOrderId(order.id);
        setOrderComplete(true);
        clearCart();
    };

    if (items.length === 0 && !orderComplete) {
        return (
            <div className="checkout-page">
                <div className="container">
                    <div className="checkout-success">
                        <h2>Your cart is empty</h2>
                        <p>Add some products before checking out.</p>
                        <Link to="/shop" className="btn btn-primary btn-lg">
                            Shop Now
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    if (orderComplete) {
        return (
            <div className="checkout-page">
                <div className="container">
                    <div className="checkout-success">
                        <div className="success-icon">
                            <Check size={40} />
                        </div>
                        <h2>Order Confirmed!</h2>
                        <p>
                            Thank you for your purchase. We've sent a confirmation email to {formData.email}.
                        </p>
                        <div className="order-number">Order #{orderId}</div>
                        <div className="flex gap-md" style={{ justifyContent: 'center' }}>
                            <Link to="/shop" className="btn btn-secondary">
                                Continue Shopping
                            </Link>
                            {isAuthenticated && (
                                <Link to="/account" className="btn btn-primary">
                                    View Orders
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="checkout-page">
            <div className="container">
                <div className="checkout-header">
                    <h1>Checkout</h1>
                    <div className="checkout-steps">
                        <div className={`checkout-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
                            <span className="step-number">{step > 1 ? <Check size={14} /> : '1'}</span>
                            <span>Information</span>
                        </div>
                        <div className={`checkout-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
                            <span className="step-number">{step > 2 ? <Check size={14} /> : '2'}</span>
                            <span>Shipping</span>
                        </div>
                        <div className={`checkout-step ${step >= 3 ? 'active' : ''}`}>
                            <span className="step-number">3</span>
                            <span>Payment</span>
                        </div>
                    </div>
                </div>

                <div className="checkout-layout">
                    <form className="checkout-form" onSubmit={handleSubmit}>
                        {step === 1 && (
                            <div className="checkout-section">
                                <h3><User size={18} /> Contact Information</h3>
                                <div className="form-group">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-input"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">First Name</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            className="form-input"
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Last Name</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            className="form-input"
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Phone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        className="form-input"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="checkout-section">
                                <h3><MapPin size={18} /> Shipping Address</h3>
                                <div className="form-group">
                                    <label className="form-label">Address</label>
                                    <input
                                        type="text"
                                        name="address"
                                        className="form-input"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">City</label>
                                        <input
                                            type="text"
                                            name="city"
                                            className="form-input"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">State</label>
                                        <input
                                            type="text"
                                            name="state"
                                            className="form-input"
                                            value={formData.state}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">ZIP Code</label>
                                        <input
                                            type="text"
                                            name="zip"
                                            className="form-input"
                                            value={formData.zip}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Country</label>
                                        <input
                                            type="text"
                                            name="country"
                                            className="form-input"
                                            value={formData.country}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="checkout-section">
                                <h3><CreditCard size={18} /> Payment Method</h3>
                                <div className="payment-methods">
                                    <label className={`payment-option ${paymentMethod === 'stripe' ? 'selected' : ''}`}>
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="stripe"
                                            checked={paymentMethod === 'stripe'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                        />
                                        <div className="payment-icon" style={{ background: '#635BFF', color: 'white' }}>
                                            STRIPE
                                        </div>
                                        <div className="payment-details">
                                            <h4>Credit / Debit Card</h4>
                                            <p>Pay securely with Stripe</p>
                                        </div>
                                    </label>

                                    <label className={`payment-option ${paymentMethod === 'paypal' ? 'selected' : ''}`}>
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="paypal"
                                            checked={paymentMethod === 'paypal'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                        />
                                        <div className="payment-icon" style={{ background: '#003087', color: 'white' }}>
                                            PayPal
                                        </div>
                                        <div className="payment-details">
                                            <h4>PayPal</h4>
                                            <p>Pay with your PayPal account</p>
                                        </div>
                                    </label>

                                    <label className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="cod"
                                            checked={paymentMethod === 'cod'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                        />
                                        <div className="payment-icon">COD</div>
                                        <div className="payment-details">
                                            <h4>Cash on Delivery</h4>
                                            <p>Pay when you receive</p>
                                        </div>
                                    </label>
                                </div>

                                {paymentMethod === 'stripe' && (
                                    <div className="card-form">
                                        <div className="form-group">
                                            <label className="form-label">Card Number</label>
                                            <input
                                                type="text"
                                                name="cardNumber"
                                                className="form-input"
                                                placeholder="1234 5678 9012 3456"
                                                value={formData.cardNumber}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Expiry Date</label>
                                                <input
                                                    type="text"
                                                    name="cardExpiry"
                                                    className="form-input"
                                                    placeholder="MM/YY"
                                                    value={formData.cardExpiry}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">CVC</label>
                                                <input
                                                    type="text"
                                                    name="cardCvc"
                                                    className="form-input"
                                                    placeholder="123"
                                                    value={formData.cardCvc}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Name on Card</label>
                                            <input
                                                type="text"
                                                name="cardName"
                                                className="form-input"
                                                value={formData.cardName}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="flex gap-md" style={{ marginTop: 'var(--spacing-xl)' }}>
                            {step > 1 && (
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setStep(step - 1)}
                                >
                                    <ArrowLeft size={16} /> Back
                                </button>
                            )}
                            <button type="submit" className="btn btn-primary btn-lg" style={{ flex: 1 }}>
                                {step < 3 ? 'Continue' : (
                                    <>
                                        <Lock size={16} /> Place Order (Rs. {Math.round(total).toLocaleString()})
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    <div className="checkout-summary">
                        <h3>Order Summary</h3>
                        <div className="checkout-items">
                            {items.map(item => (
                                <div key={item.id} className="checkout-item">
                                    <div className="checkout-item-image">
                                        <Sparkles size={20} />
                                    </div>
                                    <div className="checkout-item-details">
                                        <h4>{item.name}</h4>
                                        <span>Qty: {item.quantity}</span>
                                    </div>
                                    <div className="checkout-item-price">
                                        Rs. {(item.price * item.quantity).toLocaleString()}
                                    </div>
                                </div>
                            ))}
                        </div>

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
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
