import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Orders from './pages/Orders';
import Payment from './pages/Payment';
import AdminPanel from './admin/AdminPanel';

/*
 * App Component — Root of the application.
 *
 * Sets up React Router with all page routes:
 *   /              → Home page
 *   /products      → Products listing (search + filter)
 *   /products/:id  → Single product detail
 *   /cart          → Shopping cart
 *   /login         → Login form
 *   /register      → Registration form
 *   /orders        → User's order history
 *   /admin         → Admin panel (ADMIN role only)
 */
function App() {
    return (
        <Router>
            <Navbar />

            <main style={{ minHeight: '70vh' }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/products/:id" element={<ProductDetail />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/admin" element={<AdminPanel />} />
                    <Route path="/payment" element={<Payment />} />
                </Routes>
            </main>

            <Footer />
        </Router>
    );
}

export default App;
