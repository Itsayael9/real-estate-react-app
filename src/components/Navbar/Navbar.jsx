import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MdLightMode, MdDarkMode, MdLanguage, MdLogout } from 'react-icons/md';
import { useLanguage } from '../../context/LanguageContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { language, toggleLanguage, t } = useLanguage();
    const { favorites } = useFavorites();
    const { currentUser, logout } = useAuth();

    useEffect(() => {
        // Check system preference or localStorage for theme
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
            setIsDarkMode(true);
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    }, []);

    // Toggle between dark and light theme
    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
        if (!isDarkMode) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    };

    // Logout handler
    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    // Check if current path is active
    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
                EstateApp
            </Link>

            <div className="navbar-links">
                <Link to="/" className={`nav-link ${isActive('/')}`}>
                    {t('navbar.home')}
                </Link>
                <Link to="/favorites" className={`nav-link ${isActive('/favorites')}`}>
                    {t('navbar.favorites')} {favorites.length > 0 && <span className="favorite-count">{favorites.length}</span>}
                </Link>
                <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>
                    {t('navbar.contact')}
                </Link>
                <Link to="/about" className={`nav-link ${isActive('/about')}`}>
                    {t('navbar.about')}
                </Link>
                {currentUser && currentUser.email === "admin@gmail.com" && (
                    <Link to="/admin-dashboard" className={`nav-link ${isActive('/admin-dashboard')}`}>
                        Dashboard
                    </Link>
                )}

                {/* Conditional Auth Links */}
                {currentUser ? (
                    <>
                        <span className="nav-user">
                            {t('navbar.hello')}, {currentUser.displayName || currentUser.email.split('@')[0]}
                        </span>
                        <button onClick={handleLogout} className="nav-link logout-btn">
                            <MdLogout size={18} /> {t('navbar.logout')}
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className={`nav-link ${isActive('/login')}`}>
                            {t('navbar.login')}
                        </Link>
                        <Link to="/register" className={`nav-link ${isActive('/register')}`}>
                            {t('navbar.register')}
                        </Link>
                    </>
                )}

                {/* Language Toggle Button */}
                <button onClick={toggleLanguage} className="language-toggle" aria-label="Toggle Language" title={`Switch to ${language === 'en' ? 'Français' : 'English'}`}>
                    <MdLanguage size={18} />
                    <span className="lang-text">{language.toUpperCase()}</span>
                </button>

                {/* Theme Toggle Button */}
                <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
                    {isDarkMode ? <MdLightMode size={20} /> : <MdDarkMode size={20} />}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
