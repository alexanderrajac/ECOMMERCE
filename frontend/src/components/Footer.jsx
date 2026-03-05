import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div>
                        <div className="footer-brand">🪵 RajaCrafts</div>
                        <p className="footer-text">Handcrafted wooden furniture, built with passion</p>
                    </div>
                    <div className="footer-links">
                        <a href="#">About</a>
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                        <a href="#">Contact</a>
                    </div>
                    <p className="footer-text">© 2026 RajaCrafts. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
