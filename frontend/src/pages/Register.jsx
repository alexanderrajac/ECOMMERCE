import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../api/api';
import { useApp } from '../context/AppContext';
import './Login.css'; /* Reuses same auth styles */

/*
 * Register Page
 * Form with name, email, password. Auto-logs in the user after successful registration.
 */
export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useApp();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await registerUser({ name, email, password });
            // Auto-login after registration
            login({ id: res.data.id, name: res.data.name, email: res.data.email, role: res.data.role });
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed. Please try again.');
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-form glass-card" onSubmit={handleSubmit}>
                <h1>Create Account</h1>
                <p className="subtitle">Join RajaCrafts and explore handcrafted furniture</p>

                {error && <div className="error-msg">{error}</div>}

                <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" required />
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a password" required />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Register</button>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Login here</Link>
                </p>
            </form>
        </div>
    );
}
