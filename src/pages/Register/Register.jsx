import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from "../../context/AuthContext";
//fireBase 
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../../firebase";

import './Register.css';

const Register = () => {
    const navigate = useNavigate();
    const { t } = useLanguage(); // Get translation function
    const { currentUser } = useAuth();

    useEffect(() => {
        if (currentUser) {
            navigate("/");
        }
    }, [currentUser, navigate]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validate = () => {
        let tempErrors = {};
        if (!formData.name) tempErrors.name = t('register.nameRequired');
        if (!formData.email) tempErrors.email = t('register.emailRequired');
        if (!formData.password) tempErrors.password = t('register.passwordRequired');
        if (formData.password !== formData.confirmPassword) {
            tempErrors.confirmPassword = t('register.passwordMismatch');
        }
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };
    //handle submit modifier 
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) return;

        try {
            // Create user with Firebase
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                formData.email,
                formData.password
            );

            // Save the name (displayName)
            await updateProfile(userCredential.user, {
                displayName: formData.name,
            });

            // Show Success Modal
            setShowSuccessModal(true);

            // Auto-redirect after 2 seconds
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (error) {
            setErrors({ firebase: error.message });
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 className="auth-title">{t('register.title')}</h2>
                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="name">{t('register.name')}</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="form-input"
                            placeholder={t('register.namePlaceholder')}
                        />
                        {errors.name && <span className="error-msg">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">{t('register.email')}</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="form-input"
                            placeholder={t('register.emailPlaceholder')}
                        />
                        {errors.email && <span className="error-msg">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">{t('register.password')}</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="form-input"
                            placeholder={t('register.passwordPlaceholder')}
                        />
                        {errors.password && <span className="error-msg">{errors.password}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">{t('register.confirmPassword')}</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className="form-input"
                            placeholder={t('register.confirmPasswordPlaceholder')}
                        />
                        {errors.confirmPassword && <span className="error-msg">{errors.confirmPassword}</span>}
                    </div>

                    {/* Firebase Error */}
                    {errors.firebase && (
                        <span className="error-msg">{errors.firebase}</span>
                    )}
                    <button type="submit" className="auth-btn">{t('register.registerButton')}</button>
                </form>

                <p className="auth-footer">
                    {t('register.haveAccount')}
                    <Link to="/login" className="auth-link">{t('register.loginLink')}</Link>
                </p>
            </div>

            {/* Success Modal */}
            {showSuccessModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="success-message">
                            <h3>✅ {t('register.success')}</h3>
                            <p>Redirecting to login...</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Register;
