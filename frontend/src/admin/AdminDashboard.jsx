import { useState, useEffect } from 'react';
import { getAdminStats, getAdminOrders, updateOrderStatus } from '../api/api';
import './Admin.css';

/*
 * AdminDashboard — shows key stats and recent orders for the admin.
 */
export default function AdminDashboard() {
    const [stats, setStats] = useState({});
    const [recentOrders, setRecentOrders] = useState([]);

    useEffect(() => {
        getAdminStats().then(res => setStats(res.data)).catch(console.error);
        getAdminOrders().then(res => setRecentOrders(res.data.slice(0, 5))).catch(console.error);
    }, []);

    return (
        <div>
            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card glass-card">
                    <div className="stat-icon">👥</div>
                    <div className="stat-value">{stats.totalUsers || 0}</div>
                    <div className="stat-label">Total Users</div>
                </div>
                <div className="stat-card glass-card">
                    <div className="stat-icon">📦</div>
                    <div className="stat-value">{stats.totalOrders || 0}</div>
                    <div className="stat-label">Total Orders</div>
                </div>
                <div className="stat-card glass-card">
                    <div className="stat-icon">💰</div>
                    <div className="stat-value">₹{(stats.totalRevenue || 0).toFixed(0)}</div>
                    <div className="stat-label">Total Revenue</div>
                </div>
                <div className="stat-card glass-card">
                    <div className="stat-icon">🛍️</div>
                    <div className="stat-value">{stats.totalProducts || 0}</div>
                    <div className="stat-label">Total Products</div>
                </div>
            </div>

            {/* Recent Orders */}
            <h2 style={{ marginBottom: '20px' }}>Recent Orders</h2>
            {recentOrders.length > 0 ? (
                <div className="glass-card" style={{ overflow: 'auto' }}>
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map(order => (
                                <tr key={order.id}>
                                    <td>#{order.id}</td>
                                    <td>{order.user?.name || 'N/A'}</td>
                                    <td>₹{order.totalPrice?.toFixed(2)}</td>
                                    <td>
                                        <span className={`badge badge-${order.status?.toLowerCase()}`}>{order.status}</span>
                                    </td>
                                    <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <p style={{ color: 'var(--text-muted)' }}>No orders yet.</p>
            )}
        </div>
    );
}
