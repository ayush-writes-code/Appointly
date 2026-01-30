import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Navbar() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <motion.nav
            className="navbar"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
            <Link to="/" className="logo">
                <img src="/assets/logo.png" alt="Appointly" className="logo-icon" />
                <span>Appointly</span>
            </Link>

            <ul className="nav-links">
                <li>
                    <Link to="/" className={isActive('/') ? 'active' : ''}>
                        Home
                    </Link>
                </li>
                <li>
                    <Link to="/booking" className={isActive('/booking') ? 'active' : ''}>
                        Book Appointment
                    </Link>
                </li>
                <li>
                    <Link to="/queue" className={isActive('/queue') ? 'active' : ''}>
                        Queue Status
                    </Link>
                </li>
                <li>
                    <Link to="/dashboard" className={isActive('/dashboard') ? 'active' : ''}>
                        Dashboard
                    </Link>
                </li>
            </ul>

            <div className="nav-actions">
                <Link to="/login" className="btn btn-outline">
                    Login
                </Link>
                <Link to="/booking" className="btn btn-secondary">
                    Get Started →
                </Link>
            </div>
        </motion.nav>
    );
}
