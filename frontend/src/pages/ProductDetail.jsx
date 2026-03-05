import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, addToCart } from '../api/api';
import { useApp } from '../context/AppContext';
import { FiShoppingCart } from 'react-icons/fi';
import './ProductDetail.css';

/*
 * ProductDetail Page
 * Shows full details of a single product with an "Add to Cart" button.
 */
export default function ProductDetail() {
    const { id } = useParams();               // Get product ID from URL
    const { user, refreshCart } = useApp();    // Get logged-in user
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);

    // Load product data
    useEffect(() => {
        getProductById(id)
            .then(res => {
                setProduct(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    // Add to cart handler
    const handleAddToCart = async () => {
        if (!user) {
            navigate('/login'); // Must be logged in
            return;
        }
        try {
            await addToCart(user.id, product.id, quantity);
            await refreshCart(); // Update cart count in navbar
            setMessage('✓ Added to cart successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setMessage('Failed to add to cart');
        }
    };

    if (loading) return <div className="loading"><div className="spinner"></div></div>;
    if (!product) return <div className="container"><p>Product not found.</p></div>;

    const imageUrl = product.imageUrl || 'https://via.placeholder.com/500x500?text=No+Image';

    return (
        <div className="product-detail container">
            <div className="product-detail-content">
                {/* Product Image */}
                <img
                    src={imageUrl}
                    alt={product.name}
                    className="product-detail-image"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/500x500?text=No+Image'; }}
                />

                {/* Product Info */}
                <div className="product-detail-info">
                    {product.category && (
                        <div className="product-detail-category">{product.category.name}</div>
                    )}

                    <h1>{product.name}</h1>
                    <div className="product-detail-price">₹{product.price?.toFixed(2)}</div>

                    <p className="product-detail-desc">{product.description || 'No description available.'}</p>

                    <div className={`product-detail-stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                        {product.stock > 0 ? `✓ ${product.stock} items in stock` : '✕ Out of stock'}
                    </div>

                    {/* Add to Cart */}
                    {product.stock > 0 && (
                        <div className="product-detail-actions">
                            <input
                                type="number"
                                className="qty-input"
                                min="1"
                                max={product.stock}
                                value={quantity}
                                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                            />
                            <button className="btn btn-primary" onClick={handleAddToCart}>
                                <FiShoppingCart /> Add to Cart
                            </button>
                        </div>
                    )}

                    {message && <p className="success-msg">{message}</p>}
                </div>
            </div>
        </div>
    );
}
