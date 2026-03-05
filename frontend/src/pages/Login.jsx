import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../api/api';
import { useApp } from '../context/AppContext';
import './Login.css';

/*
 * Login Page
 * Simple email + password form. On success, saves user to context and redirects to home.
 */
export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useApp();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await loginUser({ email, password });
            login(res.data);     // Save user to context + localStorage
            navigate('/');        // Redirect to home
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed. Please try again.');
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-form glass-card" onSubmit={handleSubmit}>
                <h1>Welcome Back</h1>
                <p className="subtitle">Login to your RajaCrafts account</p>

                {error && <div className="error-msg">{error}</div>}

                <div className="form-group">
                    <label>Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" required />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>

                <p className="auth-footer">
                    Don't have an account? <Link to="/register">Register here</Link>
                </p>
            </form>
        </div>
    );
}
