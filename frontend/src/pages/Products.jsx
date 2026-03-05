import { useState, useEffect } from 'react';
import { getProducts, getCategories, getProductsByCategory } from '../api/api';
import ProductCard from '../components/ProductCard';
import './Products.css';

/*
 * Products Page
 * Displays all products in a grid with search and category filter.
 */
export default function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [searchKeyword, setSearchKeyword] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [loading, setLoading] = useState(true);

    // Load products and categories on mount
    useEffect(() => {
        Promise.all([getProducts(), getCategories()])
            .then(([prodRes, catRes]) => {
                setProducts(prodRes.data);
                setCategories(catRes.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    // Handle search
    const handleSearch = async (keyword) => {
        setSearchKeyword(keyword);
        setSelectedCategory(''); // Reset category when searching
        if (keyword.trim()) {
            const res = await getProducts(keyword);
            setProducts(res.data);
        } else {
            const res = await getProducts();
            setProducts(res.data);
        }
    };

    // Handle category filter
    const handleCategoryFilter = async (categoryId) => {
        setSelectedCategory(categoryId);
        setSearchKeyword(''); // Reset search when filtering
        if (categoryId) {
            const res = await getProductsByCategory(categoryId);
            setProducts(res.data);
        } else {
            const res = await getProducts();
            setProducts(res.data);
        }
    };

    if (loading) {
        return <div className="loading"><div className="spinner"></div></div>;
    }

    return (
        <div className="products-page">
            <div className="container">
                <div className="page-header">
                    <h1>All Products</h1>
                    <p>Browse our collection of handcrafted wooden furniture</p>
                </div>

                {/* Search & Filter */}
                <div className="products-filters">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="🔍  Search products..."
                        value={searchKeyword}
                        onChange={(e) => handleSearch(e.target.value)}
                    />

                    <select
                        className="category-filter"
                        value={selectedCategory}
                        onChange={(e) => handleCategoryFilter(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>

                {/* Product Grid */}
                {products.length > 0 ? (
                    <div className="products-grid">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="no-products">No products found. Try a different search or category!</div>
                )}
            </div>
        </div>
    );
}
