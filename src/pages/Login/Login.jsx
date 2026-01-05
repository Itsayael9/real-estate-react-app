import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { signInWithEmailAndPassword, setPersistence, browserLocalPersistence, browserSessionPersistence } from "firebase/auth";
import { auth } from "../../firebase";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";

const Login = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const { currentUser } = useAuth();

    useEffect(() => {
        if (currentUser) {
            if (currentUser.email === "admin@gmail.com") {
                navigate("/admin-dashboard");
            } else {
                navigate("/");
            }
        }
    }, [currentUser, navigate]);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        rememberMe: false,
    });

    const [errors, setErrors] = useState({});

    // Handle input change
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    // Local validation
    const validate = () => {
        let tempErrors = {};

        if (!formData.email)
            tempErrors.email = t("login.emailRequired");

        if (!formData.password)
            tempErrors.password = t("login.passwordRequired");

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const [showSuccessModal, setShowSuccessModal] = useState(false);

    // Submit + Firebase Login
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) return;

        try {
            // Handle remember me
            await setPersistence(
                auth,
                formData.rememberMe
                    ? browserLocalPersistence
                    : browserSessionPersistence
            );

            // Firebase login
            const userCredential = await signInWithEmailAndPassword(
                auth,
                formData.email,
                formData.password
            );

            const user = userCredential.user;
            const isAdmin = user.email === "admin@gmail.com";

            // Show Success Modal
            setShowSuccessModal(true);

            // Auto-redirect after 2 seconds
            setTimeout(() => {
                if (isAdmin) {
                    navigate("/admin-dashboard");
                } else {
                    navigate("/");
                }
            }, 2000);

        } catch (error) {
            setErrors({ firebase: t("login.invalidCredentials") });
        }
    };

    const location = useLocation();
    const message = location.state?.message;

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 className="auth-title">{t("login.title")}</h2>

                {message && <div className="info-msg">{message}</div>}

                <form onSubmit={handleSubmit} className="auth-form">

                    {/* Email */}
                    <div className="form-group">
                        <label htmlFor="email">{t("login.email")}</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="form-input"
                            placeholder={t("login.emailPlaceholder")}
                        />
                        {errors.email && (
                            <span className="error-msg">{errors.email}</span>
                        )}
                    </div>

                    {/* Password */}
                    <div className="form-group">
                        <label htmlFor="password">{t("login.password")}</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="form-input"
                            placeholder={t("login.passwordPlaceholder")}
                        />
                        {errors.password && (
                            <span className="error-msg">{errors.password}</span>
                        )}
                    </div>

                    {/* Remember Me */}
                    <div className="remember-me">
                        <input
                            type="checkbox"
                            id="rememberMe"
                            name="rememberMe"
                            checked={formData.rememberMe}
                            onChange={handleChange}
                        />
                        <label htmlFor="rememberMe">
                            {t("login.rememberMe")}
                        </label>
                    </div>

                    {/* Firebase Error */}
                    {errors.firebase && (
                        <span className="error-msg">{errors.firebase}</span>
                    )}

                    <button type="submit" className="auth-btn">
                        {t("login.loginButton")}
                    </button>
                </form>

                <p className="auth-footer">
                    {t("login.noAccount")}
                    <Link to="/register" className="auth-link">
                        {t("login.registerLink")}
                    </Link>
                </p>
            </div>

            {/* Success Modal */}
            {showSuccessModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="success-message">
                            <h3>✅ {t("login.success")}</h3>
                            <p>Redirecting to home...</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Login;
