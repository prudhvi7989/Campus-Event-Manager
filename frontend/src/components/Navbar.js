import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
    return (
        <nav className="navbar">
            <Link to="/" className="nav-logo">UniVerse ✨</Link>
            <div className="nav-links">
                {user ? (
                    <>
                        <span>Welcome, {user.name} ({user.role})</span>
                        <button onClick={onLogout} className="nav-button">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;