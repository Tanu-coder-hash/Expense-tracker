import React from 'react';
import { Link} from 'react-router-dom';

const Header = ({ title = 'Expense Tracker', showLogout = false, onLogout }) => {
    return (
        <header className="app-header">
            <h1>{title}</h1>
            <nav>
                {/* Links for login/register pages */}
                {!showLogout && (
                    <>
                        <Link to="/login" className="nav-link">Login</Link>
                        <Link to="/register" className="nav-link">Register</Link>
                    </>
                )}
                
                {/* Logout button for the Dashboard */}
                {showLogout && onLogout && (
                    <button onClick={onLogout} className="btn-logout">
                        Logout
                    </button>
                )}
            </nav>
        </header>
    );
};

export default Header;