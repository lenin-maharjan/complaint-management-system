import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Header.css';

const Header = () => {
    const navigate = useNavigate();
    const { user, isAuthenticated, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="header-logo">
                    <h2>Complaint Management System</h2>
                </Link>

                <nav className="header-nav">
                    <Link to="/" className="nav-link">Home</Link>

                    {isAuthenticated ? (
                        <div className="nav-auth">
                            <div className="user-info">
                                <span className="user-name">{user?.name}</span>
                            </div>
                            <Link to="/profile" className="nav-link nav-profile">
                                Profile
                            </Link>
                            <button onClick={handleLogout} className="nav-link nav-logout">
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="nav-auth">
                            <Link to="/login" className="nav-link">
                                Login
                            </Link>
                            <Link to="/register" className="nav-link nav-register">
                                Register
                            </Link>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
