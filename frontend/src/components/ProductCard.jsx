import { Link } from 'react-router-dom';
import './ProductCard.css';

/*
 * ProductCard Component
 * Reusable card that displays a product's image, name, price, and stock status.
 * Links to the product detail page when clicked.
 */
export default function ProductCard({ product }) {
    // Fallback image if product has no imageUrl
    const imageUrl = product.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image';

    return (
        <Link to={`/products/${product.id}`} className="product-card">
            <img
                src={imageUrl}
                alt={product.name}
                className="product-card-image"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
            />

            <div className="product-card-body">
                {/* Category label */}
                {product.category && (
                    <div className="product-card-category">{product.category.name}</div>
                )}

                {/* Product name */}
                <h3 className="product-card-name">{product.name}</h3>

                {/* Price */}
                <div className="product-card-price">₹{product.price?.toFixed(2)}</div>

                {/* Stock status + View button */}
                <div className="product-card-footer">
                    <span className={`product-card-stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </span>
                    <span className="btn btn-primary btn-sm">View</span>
                </div>
            </div>
        </Link>
    );
}
