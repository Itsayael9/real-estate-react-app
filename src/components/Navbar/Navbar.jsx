import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MdLightMode, MdDarkMode, MdLanguage, MdLogout, MdMenu, MdClose } from 'react-icons/md';
import { useLanguage } from '../../context/LanguageContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { language, toggleLanguage, t } = useLanguage();
    const { favorites } = useFavorites();
    const { currentUser, logout } = useAuth();

    useEffect(() => {
        // Using a new key to force-reset everyone to Light Mode as default
        const savedTheme = localStorage.getItem('app_v2_theme');

        if (savedTheme === 'dark') {
            setIsDarkMode(true);
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            setIsDarkMode(false);
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('app_v2_theme', 'light');
        }
    }, []);

    // Toggle between dark and light theme
    const toggleTheme = () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);
        const themeValue = newMode ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', themeValue);
        localStorage.setItem('app_v2_theme', themeValue);
    };

    // Logout handler
    const handleLogout = async () => {
        try {
            await logout();
            setIsMenuOpen(false);
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    // Toggle Mobile Menu
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // Close menu when clicking a link
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    // Check if current path is active
    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
                EstateApp
            </Link>

            <div className="navbar-mobile-toggle" onClick={toggleMenu}>
                {isMenuOpen ? <MdClose size={28} /> : <MdMenu size={28} />}
            </div>

            <div className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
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
                    <div className="nav-auth-group">
                        <span className="nav-user">
                            {t('navbar.hello')}, {currentUser.displayName || currentUser.email.split('@')[0]}
                        </span>
                        <button onClick={handleLogout} className="nav-link logout-btn">
                            <MdLogout size={18} /> {t('navbar.logout')}
                        </button>
                    </div>
                ) : (
                    <div className="nav-auth-group">
                        <Link to="/login" className={`nav-link ${isActive('/login')}`}>
                            {t('navbar.login')}
                        </Link>
                        <Link to="/register" className={`nav-link ${isActive('/register')}`}>
                            {t('navbar.register')}
                        </Link>
                    </div>
                )}

                <div className="nav-controls">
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
            </div>
        </nav>
    );
};

export default Navbar;
