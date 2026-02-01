import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Leaf, Heart, Award, Star, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Home.css';

const Home = () => {
    const { getFeaturedProducts, categories } = useProducts();
    const featuredProducts = getFeaturedProducts();
    const [currentSlide, setCurrentSlide] = useState(0);

    const heroSlides = [
        {
            id: 1,
            image: '/images/hero-slide-1.png',
            tagline: '✨ New Collection 2026',
            title: 'Discover Your',
            highlight: 'Natural Glow',
            description: 'Elevate your beauty routine with SoKos premium cosmetics. Cruelty-free, luxurious formulas designed to enhance your unique radiance.',
            buttonText: 'Shop Now',
            buttonLink: '/shop'
        },
        {
            id: 2,
            image: '/images/hero-slide-2.png',
            tagline: '🌿 Skincare Essentials',
            title: 'Glow From',
            highlight: 'Within',
            description: 'Experience the power of nature with our hydrating serums and nourishing creams. Transform your skincare routine today.',
            buttonText: 'Explore Skincare',
            buttonLink: '/shop?category=skincare'
        },
        {
            id: 3,
            image: '/images/hero-slide-3.png',
            tagline: '💄 Best Sellers',
            title: 'Unleash Your',
            highlight: 'Inner Beauty',
            description: 'From stunning eyeshadows to perfect mascara, create looks that captivate. Premium quality, stunning results.',
            buttonText: 'Shop Eyes',
            buttonLink: '/shop?category=eyes'
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [heroSlides.length]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    };

    const categoryImages = {
        lips: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=400',
        face: 'https://images.pexels.com/photos/3373739/pexels-photo-3373739.jpeg?auto=compress&cs=tinysrgb&w=400',
        eyes: 'https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg?auto=compress&cs=tinysrgb&w=400',
        skincare: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400'
    };

    const testimonials = [
        {
            id: 1,
            name: 'Ayesha M.',
            location: 'Karachi',
            text: 'Absolutely love the Velvet Rose Lipstick! The formula is so smooth and lasts all day. SoKos has become my go-to brand.',
            rating: 5
        },
        {
            id: 2,
            name: 'Fatima R.',
            location: 'Lahore',
            text: 'The Hydra Glow Serum transformed my skin. I\'ve received so many compliments! Worth every penny.',
            rating: 5
        },
        {
            id: 3,
            name: 'Sana K.',
            location: 'Islamabad',
            text: 'Finally found a foundation that matches my skin perfectly. The Luminous Foundation is a game-changer!',
            rating: 5
        }
    ];

    return (
        <div className="home-page">
            {/* Hero Slider Section */}
            <section className="hero-slider">
                {heroSlides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                    >
                        <div className="hero-slide-bg">
                            <img src={slide.image} alt={slide.title} />
                            <div className="hero-slide-overlay"></div>
                        </div>
                        <div className="container">
                            <div className="hero-content">
                                <span className="hero-tagline">{slide.tagline}</span>
                                <h1>
                                    {slide.title} <span>{slide.highlight}</span>
                                </h1>
                                <p>{slide.description}</p>
                                <div className="hero-buttons">
                                    <Link to={slide.buttonLink} className="btn btn-white btn-lg">
                                        {slide.buttonText} <ArrowRight size={18} />
                                    </Link>
                                    <Link to="/about" className="btn btn-outline-white btn-lg">
                                        Our Story
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Slider Controls */}
                <button className="slider-arrow slider-arrow-prev" onClick={prevSlide}>
                    <ChevronLeft size={24} />
                </button>
                <button className="slider-arrow slider-arrow-next" onClick={nextSlide}>
                    <ChevronRight size={24} />
                </button>

                {/* Slider Dots */}
                <div className="slider-dots">
                    {heroSlides.map((_, index) => (
                        <button
                            key={index}
                            className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => setCurrentSlide(index)}
                        />
                    ))}
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories section">
                <div className="container">
                    <div className="section-title">
                        <h2>Shop by Category</h2>
                        <p>Explore our curated collections designed to bring out your best</p>
                    </div>
                    <div className="categories-grid">
                        {categories.map((category) => (
                            <Link
                                to={`/shop?category=${category}`}
                                key={category}
                                className="category-card"
                            >
                                <div className="category-card-bg">
                                    <img
                                        src={categoryImages[category]}
                                        alt={category}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            borderRadius: 'inherit'
                                        }}
                                    />
                                </div>
                                <div className="category-card-content">
                                    <h3>{category.charAt(0).toUpperCase() + category.slice(1)}</h3>
                                    <p>Explore Collection</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-products section">
                <div className="container">
                    <div className="section-title">
                        <h2>Best Sellers</h2>
                        <p>Our most loved products, trusted by thousands of customers</p>
                    </div>
                    <div className="products-grid">
                        {featuredProducts.slice(0, 4).map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    <div className="text-center mt-xl">
                        <Link to="/shop" className="btn btn-primary btn-lg">
                            View All Products
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="why-choose-us section">
                <div className="container">
                    <div className="section-title">
                        <h2>Why Choose SoKos</h2>
                        <p>We believe in beauty that's good for you and the planet</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">
                                <Leaf size={32} />
                            </div>
                            <h4>100% Vegan</h4>
                            <p>All our products are plant-based and cruelty-free</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <Sparkles size={32} />
                            </div>
                            <h4>Premium Quality</h4>
                            <p>Luxurious formulas with the finest ingredients</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <Heart size={32} />
                            </div>
                            <h4>Dermatologist Tested</h4>
                            <p>Safe for all skin types, even sensitive skin</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <Award size={32} />
                            </div>
                            <h4>Award Winning</h4>
                            <p>Recognized for excellence in beauty innovation</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="testimonials section">
                <div className="container">
                    <div className="section-title">
                        <h2>What Our Customers Say</h2>
                        <p>Join thousands of happy customers who love SoKos</p>
                    </div>
                    <div className="testimonials-grid">
                        {testimonials.map((testimonial) => (
                            <div key={testimonial.id} className="testimonial-card">
                                <div className="testimonial-rating">
                                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                                        <Star key={i} size={16} fill="#FFD700" />
                                    ))}
                                </div>
                                <p className="testimonial-text">"{testimonial.text}"</p>
                                <div className="testimonial-author">
                                    <div className="testimonial-avatar">
                                        {testimonial.name.charAt(0)}
                                    </div>
                                    <div className="testimonial-info">
                                        <h5>{testimonial.name}</h5>
                                        <span>{testimonial.location}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="cta-banner">
                <div className="container">
                    <h2>Join the SoKos Family</h2>
                    <p>Subscribe to our newsletter for exclusive offers, beauty tips, and early access to new products.</p>
                    <Link to="/shop" className="btn btn-primary btn-lg">
                        Start Shopping
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
