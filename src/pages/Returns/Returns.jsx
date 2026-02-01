import { RefreshCw, Clock, Package, CheckCircle, AlertCircle, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Returns.css';

const Returns = () => {
    return (
        <div className="returns-page">
            <section className="returns-hero">
                <div className="container">
                    <h1>Returns & Refunds</h1>
                    <p>We want you to be completely satisfied with your purchase. Learn about our hassle-free return policy.</p>
                </div>
            </section>

            <section className="returns-content">
                <div className="container">
                    <div className="returns-overview">
                        <div className="overview-card">
                            <RefreshCw size={40} />
                            <h3>30-Day Returns</h3>
                            <p>Return any unused product within 30 days</p>
                        </div>
                        <div className="overview-card">
                            <Clock size={40} />
                            <h3>Quick Refunds</h3>
                            <p>Refunds processed within 5-7 business days</p>
                        </div>
                        <div className="overview-card">
                            <Package size={40} />
                            <h3>Easy Process</h3>
                            <p>Simple steps to return your products</p>
                        </div>
                    </div>

                    <div className="returns-policy">
                        <h2>Return Policy</h2>

                        <div className="policy-section">
                            <h3><CheckCircle size={20} /> Eligible for Returns</h3>
                            <ul>
                                <li>Unused products in original packaging</li>
                                <li>Products with all seals intact</li>
                                <li>Items returned within 30 days of delivery</li>
                                <li>Damaged or defective products</li>
                                <li>Wrong items received</li>
                            </ul>
                        </div>

                        <div className="policy-section">
                            <h3><AlertCircle size={20} /> Not Eligible for Returns</h3>
                            <ul>
                                <li>Opened or used products (for hygiene reasons)</li>
                                <li>Products without original packaging</li>
                                <li>Items returned after 30 days</li>
                                <li>Sale or clearance items (unless defective)</li>
                                <li>Gift cards</li>
                            </ul>
                        </div>
                    </div>

                    <div className="returns-steps">
                        <h2>How to Return</h2>
                        <div className="steps-grid">
                            <div className="step-card">
                                <span className="step-number">1</span>
                                <h4>Contact Us</h4>
                                <p>Email us at hello@sokos.com or call our customer service to initiate a return.</p>
                            </div>
                            <div className="step-card">
                                <span className="step-number">2</span>
                                <h4>Pack Items</h4>
                                <p>Pack the items securely in their original packaging with all accessories.</p>
                            </div>
                            <div className="step-card">
                                <span className="step-number">3</span>
                                <h4>Ship It</h4>
                                <p>Drop off the package at any courier service or schedule a pickup.</p>
                            </div>
                            <div className="step-card">
                                <span className="step-number">4</span>
                                <h4>Get Refund</h4>
                                <p>Once we receive and inspect the items, we'll process your refund.</p>
                            </div>
                        </div>
                    </div>

                    <div className="refund-info">
                        <h2>Refund Information</h2>
                        <div className="refund-grid">
                            <div className="refund-card">
                                <h4>Credit/Debit Card</h4>
                                <p>Refund will be credited to your original payment method within 5-7 business days after we receive the returned items.</p>
                            </div>
                            <div className="refund-card">
                                <h4>Cash on Delivery</h4>
                                <p>For COD orders, refunds will be processed via bank transfer. Please provide your bank details when initiating the return.</p>
                            </div>
                            <div className="refund-card">
                                <h4>Store Credit</h4>
                                <p>You can also opt for store credit, which will be available immediately and never expires.</p>
                            </div>
                        </div>
                    </div>

                    <div className="returns-contact">
                        <HelpCircle size={48} />
                        <h3>Need Help?</h3>
                        <p>Our customer service team is here to assist you with any return-related queries.</p>
                        <Link to="/contact" className="btn btn-primary">Contact Support</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Returns;
