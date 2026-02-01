import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Instagram, Facebook, Twitter, Send, CheckCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="contact-page">
            {/* Hero */}
            <section className="contact-hero">
                <div className="container">
                    <h1>Get in Touch</h1>
                    <p>
                        We'd love to hear from you. Whether you have a question about our products,
                        orders, or anything else, our team is ready to help.
                    </p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="contact-content">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Info */}
                        <div className="contact-info">
                            <h2>Contact Information</h2>
                            <p>Reach out to us through any of the following channels.</p>

                            <div className="contact-details">
                                <div className="contact-item">
                                    <div className="contact-item-icon">
                                        <Mail size={20} />
                                    </div>
                                    <div className="contact-item-content">
                                        <h4>Email</h4>
                                        <p><a href="mailto:hello@sokos.com">hello@sokos.com</a></p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-item-icon">
                                        <Phone size={20} />
                                    </div>
                                    <div className="contact-item-content">
                                        <h4>Phone</h4>
                                        <p><a href="tel:+923001234567">+92 300 123 4567</a></p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-item-icon">
                                        <MapPin size={20} />
                                    </div>
                                    <div className="contact-item-content">
                                        <h4>Address</h4>
                                        <p>Faisalabad, Punjab<br />Pakistan</p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-item-icon">
                                        <Clock size={20} />
                                    </div>
                                    <div className="contact-item-content">
                                        <h4>Business Hours</h4>
                                        <p>Mon - Fri: 9AM - 6PM PKT<br />Sat - Sun: 10AM - 4PM PKT</p>
                                    </div>
                                </div>
                            </div>

                            <h4 style={{ marginBottom: 'var(--spacing-md)' }}>Follow Us</h4>
                            <div className="contact-social">
                                <a href="#" className="social-btn" aria-label="Instagram">
                                    <Instagram size={18} />
                                </a>
                                <a href="#" className="social-btn" aria-label="Facebook">
                                    <Facebook size={18} />
                                </a>
                                <a href="#" className="social-btn" aria-label="Twitter">
                                    <Twitter size={18} />
                                </a>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="contact-form-wrapper">
                            <h2>Send a Message</h2>

                            {isSubmitted ? (
                                <div className="form-success">
                                    <CheckCircle size={64} />
                                    <h3>Message Sent!</h3>
                                    <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                                    <button
                                        className="btn btn-primary mt-lg"
                                        onClick={() => setIsSubmitted(false)}
                                    >
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <form className="contact-form" onSubmit={handleSubmit}>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Your Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                className="form-input"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                className="form-input"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Subject</label>
                                        <input
                                            type="text"
                                            name="subject"
                                            className="form-input"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Message</label>
                                        <textarea
                                            name="message"
                                            className="form-input"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary btn-lg">
                                        <Send size={18} /> Send Message
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Google Maps */}
            <section className="contact-map">
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Find Us</h2>
                    <div style={{
                        borderRadius: '20px',
                        overflow: 'hidden',
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                    }}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217871.08169393844!2d72.87aborz!3d31.41834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392269d2b4a4a4a7%3A0x9988f2a3ae7d4c1a!2sFaisalabad%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1706819200000!5m2!1sen!2s"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="SoKos Cosmetics Location - Faisalabad"
                        ></iframe>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
