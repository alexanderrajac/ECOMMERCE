import { useApp } from '../context/AppContext';
import { removeFromCart } from '../api/api';
import { useNavigate, Link } from 'react-router-dom';
import { FiTrash2, FiShoppingBag, FiCreditCard } from 'react-icons/fi';
import './Cart.css';

/*
 * Cart Page
 * Shows all items in the user's cart with remove buttons and an order summary.
 */
export default function Cart() {
    const { user, cart, refreshCart } = useApp();
    const navigate = useNavigate();


    // Must be logged in
    if (!user) {
        return (
            <div className="empty-cart">
                <h2>Please login to view your cart</h2>
                <Link to="/login" className="btn btn-primary">Login</Link>
            </div>
        );
    }

    // Remove item from cart
    const handleRemove = async (itemId) => {
        await removeFromCart(itemId);
        refreshCart();
    };

    // Go to payment page
    const handleProceedToPayment = () => {
        navigate('/payment');
    };

    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 49 : 0;
    const total = subtotal + shipping;

    if (cart.length === 0) {
        return (
            <div className="empty-cart">
                <h2>🛒 Your cart is empty</h2>
                <p>Start shopping to add items to your cart!</p>
                <Link to="/products" className="btn btn-primary" style={{ marginTop: '16px' }}>
                    <FiShoppingBag /> Browse Products
                </Link>
            </div>
        );
    }

    return (
        <div className="cart-page container">
            <div className="page-header">
                <h1>Shopping Cart</h1>
                <p>{cart.length} item(s) in your cart</p>
            </div>

            {/* Cart Items */}
            <div className="cart-items">
                {cart.map(item => (
                    <div key={item.id} className="cart-item glass-card">
                        <img
                            src={item.product.imageUrl || 'https://via.placeholder.com/80x80?text=No+Image'}
                            alt={item.product.name}
                            className="cart-item-image"
                        />
                        <div className="cart-item-info">
                            <h3>{item.product.name}</h3>
                            <p>Qty: {item.quantity} × ₹{item.product.price?.toFixed(2)}</p>
                        </div>
                        <div className="cart-item-price">
                            ₹{(item.product.price * item.quantity).toFixed(2)}
                        </div>
                        <button className="btn btn-danger btn-sm" onClick={() => handleRemove(item.id)}>
                            <FiTrash2 />
                        </button>
                    </div>
                ))}
            </div>

            {/* Order Summary */}
            <div className="cart-summary glass-card">
                <h3>Order Summary</h3>
                <div className="cart-summary-row"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                <div className="cart-summary-row"><span>Shipping</span><span>₹{shipping.toFixed(2)}</span></div>
                <div className="cart-summary-total"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
                <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleProceedToPayment}>
                    <FiCreditCard /> Proceed to Payment
                </button>
            </div>
        </div>
    );
}
