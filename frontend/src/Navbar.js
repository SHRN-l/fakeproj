// Navbar.js
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';
import Logo from './img/logo.jpg';
import { RoleContext } from './App';

function Navbar() {
    const { role, setRole } = useContext(RoleContext);
    const navigate = useNavigate();

    const handleLogoClick = () => {
        if (role === 'admin') {
            navigate('/admin-dashboard');
        } else if (role === 'user') {
            navigate('/dashboard');
        }
    };

    const handleLogout = () => {
        setRole(null); // Clear role in context
        navigate('/login'); // Redirect to login
    };

    return (
        <nav className="navbar">
            <button onClick={handleLogoClick} className="navbar-logo-button">
                <img src={Logo} alt="Logo" className="navbar-logo" />
            </button>
            <ul className="navbar-links">
                <li><button onClick={() => navigate('/points-table')}>Points Table</button></li>
                <li><button onClick={() => navigate('/analytics')}>Analytics</button></li>
                <li><button onClick={handleLogout}>Logout</button></li>
            </ul>
        </nav>
    );
}

export default Navbar;
