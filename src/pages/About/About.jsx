import { Link } from 'react-router-dom';
import { Heart, Leaf, Sparkles, Award, Shield, Truck } from 'lucide-react';
import './About.css';

const About = () => {
    const values = [
        {
            image: 'https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&w=300',
            title: 'Cruelty-Free',
            description: 'We never test on animals. All our products are certified cruelty-free and vegan.'
        },
        {
            image: 'https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=300',
            title: 'Premium Quality',
            description: 'We source only the finest ingredients to create luxurious formulas that deliver results.'
        },
        {
            image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=300',
            title: 'Skin-Loving',
            description: 'Our products are dermatologist-tested and safe for all skin types, even sensitive skin.'
        },
        {
            image: 'https://images.pexels.com/photos/3373739/pexels-photo-3373739.jpeg?auto=compress&cs=tinysrgb&w=300',
            title: 'Award-Winning',
            description: 'Recognized globally for excellence in beauty innovation and sustainable practices.'
        },
        {
            image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=300',
            title: 'Clean Beauty',
            description: 'Free from parabens, sulfates, and harmful chemicals. Just pure, effective ingredients.'
        },
        {
            image: 'https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=300',
            title: 'Sustainable',
            description: 'Eco-friendly packaging and responsible sourcing to protect our planet.'
        }
    ];

    const team = [
        { name: 'Muhammad Sohaib', role: 'Founder & CEO', emoji: '👨‍💼' },
        { name: 'KI', role: 'Co-Founder', emoji: '👩‍💼' }
    ];

    return (
        <div className="about-page">
            {/* Hero */}
            <section className="about-hero">
                <div className="container">
                    <h1>Our Story</h1>
                    <p>
                        Born from a passion for beauty that celebrates individuality,
                        SoKos Cosmetics is redefining what it means to glow.
                    </p>
                </div>
            </section>

            {/* Story */}
            <section className="about-story">
                <div className="container">
                    <div className="about-story-grid">
                        <div className="about-story-image">
                            <img
                                src="https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=600"
                                alt="SoKos Cosmetics"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    borderRadius: '20px'
                                }}
                            />
                        </div>
                        <div className="about-story-content">
                            <h2>Beauty That Empowers</h2>
                            <p>
                                Founded in 2020, SoKos Cosmetics was born from a simple belief:
                                everyone deserves to feel beautiful in their own skin. Our founder,
                                Sofia Kim, started SoKos in her kitchen, experimenting with natural
                                ingredients to create makeup that enhances rather than masks.
                            </p>
                            <p>
                                Today, we've grown into a global beauty brand, but our mission remains
                                the same – to create premium, cruelty-free cosmetics that celebrate
                                your unique beauty. Every product we create is infused with love,
                                innovation, and a commitment to excellence.
                            </p>
                            <p>
                                We believe that beauty should be accessible, sustainable, and kind.
                                That's why we're committed to using clean ingredients, eco-friendly
                                packaging, and ethical practices in everything we do.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="about-values section">
                <div className="container">
                    <div className="section-title">
                        <h2>Our Values</h2>
                        <p>The principles that guide everything we do</p>
                    </div>
                    <div className="values-grid">
                        {values.map((value, index) => (
                            <div key={index} className="value-card">
                                <div className="value-image" style={{
                                    width: '100px',
                                    height: '100px',
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    margin: '0 auto 1.5rem',
                                    boxShadow: '0 8px 24px rgba(183, 110, 121, 0.2)'
                                }}>
                                    <img
                                        src={value.image}
                                        alt={value.title}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover'
                                        }}
                                    />
                                </div>
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="about-team section">
                <div className="container">
                    <div className="section-title">
                        <h2>Meet Our Team</h2>
                        <p>The passionate people behind SoKos</p>
                    </div>
                    <div className="team-grid">
                        {team.map((member, index) => (
                            <div key={index} className="team-member">
                                <div className="team-avatar">{member.emoji}</div>
                                <h4>{member.name}</h4>
                                <p>{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="about-cta">
                <div className="container">
                    <h2>Join Our Journey</h2>
                    <p>Experience the SoKos difference and discover your natural glow.</p>
                    <Link to="/shop" className="btn btn-primary btn-lg">
                        Shop Now
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default About;
