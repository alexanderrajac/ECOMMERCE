import { useState, useEffect } from 'react';
import { getUserOrders } from '../api/api';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import './Orders.css';

/*
 * Orders Page
 * Shows the logged-in user's order history with status badges.
 */
export default function Orders() {
    const { user } = useApp();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            getUserOrders(user.id)
                .then(res => { setOrders(res.data); setLoading(false); })
                .catch(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, [user]);

    if (!user) {
        return (
            <div className="empty-cart">
                <h2>Please login to view your orders</h2>
                <Link to="/login" className="btn btn-primary">Login</Link>
            </div>
        );
    }

    if (loading) return <div className="loading"><div className="spinner"></div></div>;

    // Parse the JSON items string into an array
    const parseItems = (itemsStr) => {
        try { return JSON.parse(itemsStr); }
        catch { return []; }
    };

    // Get badge class based on status
    const getBadgeClass = (status) => {
        switch (status) {
            case 'PENDING': return 'badge-pending';
            case 'SHIPPED': return 'badge-shipped';
            case 'DELIVERED': return 'badge-delivered';
            case 'CANCELLED': return 'badge-cancelled';
            default: return '';
        }
    };

    return (
        <div className="orders-page container">
            <div className="page-header">
                <h1>My Orders</h1>
                <p>{orders.length} order(s) placed</p>
            </div>

            {orders.length === 0 ? (
                <div className="empty-cart">
                    <h2>📦 No orders yet</h2>
                    <p>Start shopping and place your first order!</p>
                    <Link to="/products" className="btn btn-primary" style={{ marginTop: '16px' }}>Browse Products</Link>
                </div>
            ) : (
                <div className="orders-list">
                    {orders.map(order => {
                        const items = parseItems(order.items);
                        return (
                            <div key={order.id} className="order-card glass-card">
                                <div className="order-header">
                                    <h3>Order #{order.id}</h3>
                                    <span className={`badge ${getBadgeClass(order.status)}`}>{order.status}</span>
                                </div>
                                <div className="order-date">
                                    Placed on {new Date(order.orderDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                </div>
                                <div className="order-items">
                                    {items.map((item, i) => (
                                        <div key={i}>{item.productName} × {item.quantity} — ₹{item.total?.toFixed(2)}</div>
                                    ))}
                                </div>
                                <div className="order-total">Total: ₹{order.totalPrice?.toFixed(2)}</div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
