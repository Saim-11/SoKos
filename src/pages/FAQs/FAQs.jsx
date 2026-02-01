import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './FAQs.css';

const FAQs = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "How long does shipping take?",
            answer: "Standard shipping within Pakistan takes 3-5 business days. Express shipping is available for 1-2 business day delivery. Orders are processed within 24 hours of placement."
        },
        {
            question: "What is your return policy?",
            answer: "We offer a 30-day return policy for all unused products in their original packaging. Simply contact our customer service team to initiate a return. Refunds are processed within 5-7 business days."
        },
        {
            question: "Are your products cruelty-free?",
            answer: "Yes! All SoKos products are 100% cruelty-free and vegan. We never test on animals and are certified by Leaping Bunny."
        },
        {
            question: "How can I track my order?",
            answer: "Once your order ships, you'll receive an email with a tracking number. You can use this number to track your package on our website or the carrier's website."
        },
        {
            question: "Do you offer international shipping?",
            answer: "Currently, we ship within Pakistan only. We're working on expanding our shipping to international destinations soon!"
        },
        {
            question: "What payment methods do you accept?",
            answer: "We accept all major credit cards, debit cards, JazzCash, EasyPaisa, and Cash on Delivery (COD) for orders within Pakistan."
        },
        {
            question: "How do I know which shade is right for me?",
            answer: "Each product page includes shade descriptions and swatches. You can also contact our beauty consultants via WhatsApp or email for personalized shade matching."
        },
        {
            question: "Are your products safe for sensitive skin?",
            answer: "Yes, all our products are dermatologist-tested and formulated without harsh chemicals. However, we always recommend doing a patch test before full application."
        }
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="faqs-page">
            <section className="faqs-hero">
                <div className="container">
                    <h1>Frequently Asked Questions</h1>
                    <p>Find answers to commonly asked questions about our products and services.</p>
                </div>
            </section>

            <section className="faqs-content">
                <div className="container">
                    <div className="faqs-list">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className={`faq-item ${openIndex === index ? 'active' : ''}`}
                            >
                                <button
                                    className="faq-question"
                                    onClick={() => toggleFAQ(index)}
                                >
                                    <span>{faq.question}</span>
                                    {openIndex === index ? (
                                        <ChevronUp size={20} />
                                    ) : (
                                        <ChevronDown size={20} />
                                    )}
                                </button>
                                <div className="faq-answer">
                                    <p>{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="faqs-contact">
                        <h3>Still have questions?</h3>
                        <p>Can't find the answer you're looking for? Please contact our customer support team.</p>
                        <Link to="/contact" className="btn btn-primary">Contact Us</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FAQs;
