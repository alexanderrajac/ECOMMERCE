import { createContext, useContext, useState, useEffect } from 'react';
import { getCart } from '../api/api';

/*
 * AppContext — Global state management using React Context API.
 *
 * Provides:
 *   - user     : currently logged-in user (null if not logged in)
 *   - cart      : array of cart items
 *   - login()   : save user to state + localStorage
 *   - logout()  : clear user + cart
 *   - refreshCart() : reload cart from backend
 *
 * Usage in any component:
 *   const { user, cart, login, logout, refreshCart } = useApp();
 */

const AppContext = createContext();

export function AppProvider({ children }) {
    // Load user from localStorage on app start (persists login across refresh)
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });

    const [cart, setCart] = useState([]);

    // When user changes, load their cart
    useEffect(() => {
        if (user) {
            refreshCart();
        } else {
            setCart([]);
        }
    }, [user]);

    /** Login — save user to state and localStorage */
    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    /** Logout — clear everything */
    const logout = () => {
        setUser(null);
        setCart([]);
        localStorage.removeItem('user');
    };

    /** Refresh cart from the backend */
    const refreshCart = async () => {
        if (!user) return;
        try {
            const res = await getCart(user.id);
            setCart(res.data);
        } catch (err) {
            console.error('Failed to load cart:', err);
        }
    };

    return (
        <AppContext.Provider value={{ user, cart, login, logout, refreshCart }}>
            {children}
        </AppContext.Provider>
    );
}

/** Custom hook to use the app context */
export const useApp = () => useContext(AppContext);
