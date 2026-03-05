import { useState, useEffect } from 'react';
import { getAdminUsers } from '../api/api';
import './Admin.css';

/*
 * AdminUsers — view all registered users.
 * Shows user ID, name, email, role, and registration date.
 */
export default function AdminUsers() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        getAdminUsers().then(res => setUsers(res.data)).catch(console.error);
    }, []);

    return (
        <div>
            <h2 style={{ marginBottom: '24px' }}>All Users ({users.length})</h2>

            <div className="glass-card" style={{ overflow: 'auto' }}>
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Joined</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>
                                    <span className={`badge ${user.role === 'ADMIN' ? 'badge-shipped' : 'badge-delivered'}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {users.length === 0 && <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '40px' }}>No users found.</p>}
        </div>
    );
}
