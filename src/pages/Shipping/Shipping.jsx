import { Truck, Clock, MapPin, Package, CheckCircle } from 'lucide-react';
import './Shipping.css';

const Shipping = () => {
    return (
        <div className="shipping-page">
            <section className="shipping-hero">
                <div className="container">
                    <h1>Shipping Information</h1>
                    <p>Everything you need to know about our shipping policies and delivery times.</p>
                </div>
            </section>

            <section className="shipping-content">
                <div className="container">
                    <div className="shipping-grid">
                        <div className="shipping-card">
                            <div className="shipping-card-icon">
                                <Truck size={32} />
                            </div>
                            <h3>Standard Shipping</h3>
                            <p className="shipping-price">Rs. 200</p>
                            <ul>
                                <li><CheckCircle size={16} /> 3-5 Business Days</li>
                                <li><CheckCircle size={16} /> All Pakistan Delivery</li>
                                <li><CheckCircle size={16} /> Tracking Available</li>
                            </ul>
                        </div>

                        <div className="shipping-card featured">
                            <div className="shipping-card-icon">
                                <Clock size={32} />
                            </div>
                            <h3>Express Shipping</h3>
                            <p className="shipping-price">Rs. 400</p>
                            <ul>
                                <li><CheckCircle size={16} /> 1-2 Business Days</li>
                                <li><CheckCircle size={16} /> Major Cities Only</li>
                                <li><CheckCircle size={16} /> Priority Handling</li>
                            </ul>
                        </div>

                        <div className="shipping-card">
                            <div className="shipping-card-icon">
                                <Package size={32} />
                            </div>
                            <h3>Free Shipping</h3>
                            <p className="shipping-price">Rs. 0</p>
                            <ul>
                                <li><CheckCircle size={16} /> Orders Over Rs. 15,000</li>
                                <li><CheckCircle size={16} /> 3-5 Business Days</li>
                                <li><CheckCircle size={16} /> All Pakistan</li>
                            </ul>
                        </div>
                    </div>

                    <div className="shipping-info">
                        <h2>Delivery Areas</h2>
                        <div className="delivery-areas">
                            <div className="area-card">
                                <MapPin size={24} />
                                <h4>Major Cities</h4>
                                <p>Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta</p>
                                <span className="delivery-time">1-3 Days</span>
                            </div>
                            <div className="area-card">
                                <MapPin size={24} />
                                <h4>Other Cities</h4>
                                <p>All other cities and towns across Pakistan</p>
                                <span className="delivery-time">3-5 Days</span>
                            </div>
                            <div className="area-card">
                                <MapPin size={24} />
                                <h4>Remote Areas</h4>
                                <p>Remote and rural areas may take additional time</p>
                                <span className="delivery-time">5-7 Days</span>
                            </div>
                        </div>
                    </div>

                    <div className="shipping-notes">
                        <h2>Important Notes</h2>
                        <ul>
                            <li>Orders are processed within 24 hours of placement (excluding weekends and holidays)</li>
                            <li>You will receive an email with tracking information once your order ships</li>
                            <li>Delivery times may vary during sale periods or holidays</li>
                            <li>Cash on Delivery (COD) is available for all orders</li>
                            <li>Signature may be required upon delivery</li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Shipping;
