import { useState, useEffect } from 'react';
import { getProducts, createProduct, deleteProduct, getCategories } from '../api/api';
import { FiPlus, FiTrash2 } from 'react-icons/fi';
import './Admin.css';

/*
 * AdminProducts — manage products (view, add, delete).
 * The form lets admins add new products with category selection.
 */
export default function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ name: '', description: '', price: '', stock: '', imageUrl: '', category: null });

    const loadData = () => {
        getProducts().then(res => setProducts(res.data)).catch(console.error);
        getCategories().then(res => setCategories(res.data)).catch(console.error);
    };

    useEffect(() => { loadData(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const productData = {
            name: form.name,
            description: form.description,
            price: parseFloat(form.price),
            stock: parseInt(form.stock),
            imageUrl: form.imageUrl,
            category: form.category ? { id: parseInt(form.category) } : null,
        };
        await createProduct(productData);
        setForm({ name: '', description: '', price: '', stock: '', imageUrl: '', category: null });
        setShowForm(false);
        loadData();
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this product?')) {
            await deleteProduct(id);
            loadData();
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2>Products ({products.length})</h2>
                <button className="btn btn-primary btn-sm" onClick={() => setShowForm(!showForm)}>
                    <FiPlus /> {showForm ? 'Cancel' : 'Add Product'}
                </button>
            </div>

            {/* Add Product Form */}
            {showForm && (
                <form className="admin-form glass-card" onSubmit={handleSubmit}>
                    <h3>Add New Product</h3>
                    <div className="form-group">
                        <label>Product Name</label>
                        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Price (₹)</label>
                            <input type="number" step="0.01" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label>Stock</label>
                            <input type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Category</label>
                        <select value={form.category || ''} onChange={e => setForm({ ...form, category: e.target.value || null })}>
                            <option value="">No Category</option>
                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Image URL</label>
                        <input value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." />
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea rows="3" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Save Product</button>
                </form>
            )}

            {/* Products Table */}
            <div className="glass-card" style={{ overflow: 'auto' }}>
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p.id}>
                                <td>{p.id}</td>
                                <td>{p.name}</td>
                                <td>{p.category?.name || '—'}</td>
                                <td>₹{p.price?.toFixed(2)}</td>
                                <td>{p.stock}</td>
                                <td>
                                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>
                                        <FiTrash2 />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
