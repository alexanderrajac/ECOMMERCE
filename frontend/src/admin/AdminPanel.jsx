import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Navigate } from 'react-router-dom';
import AdminDashboard from './AdminDashboard';
import AdminProducts from './AdminProducts';
import AdminOrders from './AdminOrders';
import AdminUsers from './AdminUsers';
import './Admin.css';

/*
 * AdminPanel — The main admin page with tab navigation.
 * Only accessible to users with role "ADMIN".
 * Tabs: Dashboard | Products | Orders | Users
 */
export default function AdminPanel() {
    const { user } = useApp();
    const [activeTab, setActiveTab] = useState('dashboard');

    // Redirect non-admin users
    if (!user || user.role !== 'ADMIN') {
        return <Navigate to="/" />;
    }

    // Render the active tab content
    const renderTab = () => {
        switch (activeTab) {
            case 'dashboard': return <AdminDashboard />;
            case 'products': return <AdminProducts />;
            case 'orders': return <AdminOrders />;
            case 'users': return <AdminUsers />;
            default: return <AdminDashboard />;
        }
    };

    return (
        <div className="admin-page container">
            <div className="page-header">
                <h1>Admin Panel</h1>
                <p>Manage your store</p>
            </div>

            {/* Tab Navigation */}
            <div className="admin-nav">
                {['dashboard', 'products', 'orders', 'users'].map(tab => (
                    <button
                        key={tab}
                        className={activeTab === tab ? 'active' : ''}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab === 'dashboard' && '📊 '}
                        {tab === 'products' && '🛍️ '}
                        {tab === 'orders' && '📦 '}
                        {tab === 'users' && '👥 '}
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            {renderTab()}
        </div>
    );
}
