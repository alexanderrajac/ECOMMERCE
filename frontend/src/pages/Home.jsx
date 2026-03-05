import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/api';
import ProductCard from '../components/ProductCard';
import './Home.css';

/*
 * Home Page
 * Shows a hero banner for the wooden furniture store, featured products, and craftsmanship highlights.
 */
export default function Home() {
    const [featuredProducts, setFeaturedProducts] = useState([]);

    useEffect(() => {
        // Load products and show the first 4 as "featured"
        getProducts()
            .then(res => setFeaturedProducts(res.data.slice(0, 4)))
            .catch(err => console.error('Failed to load products:', err));
    }, []);

    return (
        <div>
            {/* ========== Hero Section ========== */}
            <section className="home-hero">
                <h1>Handcrafted <span>Wooden Furniture</span></h1>
                <p>Premium quality wooden furniture crafted with care. Each piece tells a story of traditional craftsmanship and timeless beauty.</p>
                <div className="home-hero-buttons">
                    <Link to="/products" className="btn btn-primary">Browse Collection</Link>
                    <Link to="/register" className="btn btn-secondary">Join RajaCrafts</Link>
                </div>
            </section>

            {/* ========== Featured Products ========== */}
            {featuredProducts.length > 0 && (
                <section className="home-section container">
                    <h2>🪵 Featured Creations</h2>
                    <div className="products-grid">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </section>
            )}

            {/* ========== Features ========== */}
            <section className="home-section container">
                <h2>Why RajaCrafts?</h2>
                <div className="home-features">
                    <div className="feature-card glass-card">
                        <div className="icon">🪵</div>
                        <h3>Premium Wood</h3>
                        <p>We source the finest teak, rosewood, and sheesham from sustainable forests across India.</p>
                    </div>
                    <div className="feature-card glass-card">
                        <div className="icon">🔨</div>
                        <h3>Master Craftsmanship</h3>
                        <p>Each piece is handcrafted by skilled artisans with decades of woodworking experience.</p>
                    </div>
                    <div className="feature-card glass-card">
                        <div className="icon">🚚</div>
                        <h3>Safe Delivery</h3>
                        <p>Carefully packaged and delivered to your doorstep with full insurance coverage.</p>
                    </div>
                    <div className="feature-card glass-card">
                        <div className="icon">✨</div>
                        <h3>Custom Designs</h3>
                        <p>Can't find what you want? We create custom furniture tailored to your space and style.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
