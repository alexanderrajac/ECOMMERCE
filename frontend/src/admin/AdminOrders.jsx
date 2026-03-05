import { useState, useEffect } from 'react';
import { getAdminOrders, updateOrderStatus } from '../api/api';
import './Admin.css';

/*
 * AdminOrders — view all orders and update their status.
 * Status flow: PENDING → SHIPPED → DELIVERED (or CANCELLED).
 */
export default function AdminOrders() {
    const [orders, setOrders] = useState([]);

    const loadOrders = () => {
        getAdminOrders().then(res => setOrders(res.data)).catch(console.error);
    };

    useEffect(() => { loadOrders(); }, []);

    const handleStatusChange = async (orderId, newStatus) => {
        await updateOrderStatus(orderId, newStatus);
        loadOrders(); // Refresh
    };

    return (
        <div>
            <h2 style={{ marginBottom: '24px' }}>All Orders ({orders.length})</h2>

            <div className="glass-card" style={{ overflow: 'auto' }}>
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Update Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order.id}>
                                <td>#{order.id}</td>
                                <td>{order.user?.name || 'N/A'}</td>
                                <td>₹{order.totalPrice?.toFixed(2)}</td>
                                <td>
                                    <span className={`badge badge-${order.status?.toLowerCase()}`}>{order.status}</span>
                                </td>
                                <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                                <td>
                                    <select
                                        className="status-select"
                                        value={order.status}
                                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                    >
                                        <option value="PENDING">PENDING</option>
                                        <option value="SHIPPED">SHIPPED</option>
                                        <option value="DELIVERED">DELIVERED</option>
                                        <option value="CANCELLED">CANCELLED</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {orders.length === 0 && <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '40px' }}>No orders found.</p>}
        </div>
    );
}
