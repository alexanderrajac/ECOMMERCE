import { useApp } from '../context/AppContext';
import { placeOrder } from '../api/api';
import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import './Payment.css';

/*
 * Payment Page
 * Shows UPI QR code for payment. After user confirms payment, the order is placed.
 * UPI ID: 8248651695@ibl
 */
export default function Payment() {
    const { user, cart, refreshCart } = useApp();
    const navigate = useNavigate();
    const [confirming, setConfirming] = useState(false);

    if (!user) {
        return (
            <div className="empty-cart">
                <h2>Please login to proceed</h2>
                <Link to="/login" className="btn btn-primary">Login</Link>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="empty-cart">
                <h2>🛒 Your cart is empty</h2>
                <p>Add some items before making a payment!</p>
                <Link to="/products" className="btn btn-primary" style={{ marginTop: '16px' }}>
                    Browse Collection
                </Link>
            </div>
        );
    }

    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = 49;
    const total = subtotal + shipping;

    // UPI Payment URL
    const upiId = '8248651695@ibl';
    const upiName = 'RajaCrafts';
    const upiUrl = `upi://pay?pa=${upiId}&pn=${upiName}&am=${total.toFixed(2)}&cu=INR`;

    // QR Code API URL
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiUrl)}`;

    // Handle payment confirmation
    const handleConfirmPayment = async () => {
        setConfirming(true);
        try {
            await placeOrder(user.id);
            await refreshCart();
            navigate('/orders');
        } catch (err) {
            alert('Failed to place order: ' + (err.response?.data?.error || err.message));
        }
        setConfirming(false);
    };

    return (
        <div className="payment-page container">
            <div className="page-header">
                <h1>Complete Payment</h1>
                <p>Scan the QR code below to pay via UPI</p>
            </div>

            <div className="payment-content">
                {/* QR Code Section */}
                <div className="payment-qr-section glass-card">
                    <h2>📱 Scan & Pay</h2>

                    <div className="qr-code-wrapper">
                        <img
                            src={qrCodeUrl}
                            alt="UPI QR Code"
                            className="qr-code-img"
                        />
                    </div>

                    <div className="upi-details">
                        <div className="upi-id-label">UPI ID</div>
                        <div className="upi-id-value">{upiId}</div>
                    </div>

                    <div className="payment-amount">
                        <span>Amount to Pay</span>
                        <span className="amount-value">₹{total.toFixed(2)}</span>
                    </div>

                    <div className="payment-instructions">
                        <p>1. Open any UPI app (Google Pay, PhonePe, Paytm)</p>
                        <p>2. Scan the QR code above</p>
                        <p>3. Verify the amount and pay</p>
                        <p>4. Click "I've Paid" button below</p>
                    </div>

                    <button
                        className="btn btn-primary confirm-btn"
                        onClick={handleConfirmPayment}
                        disabled={confirming}
                    >
                        {confirming ? 'Processing...' : '✅ I\'ve Paid — Place My Order'}
                    </button>

                    <Link to="/cart" className="btn btn-secondary back-btn">
                        ← Back to Cart
                    </Link>
                </div>

                {/* Order Summary */}
                <div className="payment-summary glass-card">
                    <h3>Order Summary</h3>
                    <div className="payment-items">
                        {cart.map(item => (
                            <div key={item.id} className="payment-item">
                                <span className="payment-item-name">{item.product.name}</span>
                                <span className="payment-item-qty">×{item.quantity}</span>
                                <span className="payment-item-price">₹{(item.product.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="summary-row"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                    <div className="summary-row"><span>Shipping</span><span>₹{shipping.toFixed(2)}</span></div>
                    <div className="summary-total"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
                </div>
            </div>
        </div>
    );
}
