import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { FiHome, FiShoppingBag, FiShoppingCart, FiUser, FiLogOut, FiSettings, FiPackage } from 'react-icons/fi';
import './Navbar.css';

/*
 * Navbar Component
 * Shows navigation links based on whether the user is logged in and their role.
 * - Logged out: Home, Products, Login, Register
 * - Logged in (USER): Home, Products, Cart (with count), Orders, Logout
 * - Logged in (ADMIN): + Admin link
 */
export default function Navbar() {
    const { user, cart, logout } = useApp();
    const location = useLocation();

    // Helper to check if a link is active
    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className="navbar">
            <div className="container">
                {/* Brand / Logo */}
                <Link to="/" className="navbar-brand">🪵 RajaCrafts</Link>

                {/* Navigation Links */}
                <div className="navbar-links">
                    <Link to="/" className={isActive('/')}>
                        <FiHome /> Home
                    </Link>

                    <Link to="/products" className={isActive('/products')}>
                        <FiShoppingBag /> Products
                    </Link>

                    {user ? (
                        <>
                            {/* Cart with item count badge */}
                            <Link to="/cart" className={isActive('/cart')}>
                                <FiShoppingCart /> Cart
                                {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
                            </Link>

                            <Link to="/orders" className={isActive('/orders')}>
                                <FiPackage /> Orders
                            </Link>

                            {/* Admin link — only visible for ADMIN users */}
                            {user.role === 'ADMIN' && (
                                <Link to="/admin" className={isActive('/admin')}>
                                    <FiSettings /> Admin
                                </Link>
                            )}

                            <span className="user-greeting">Hi, {user.name}</span>
                            <button onClick={logout}>
                                <FiLogOut /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className={isActive('/login')}>
                                <FiUser /> Login
                            </Link>
                            <Link to="/register" className={`btn btn-primary btn-sm`}>
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
