import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../context/AuthContext";
import './Contact.css';

const Contact = () => {
    const { t } = useLanguage(); // Get translation function
    const { currentUser } = useAuth(); // Get authenticated user

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    // Error and success state
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error for this field when user starts typing
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    // Validate form
    const validate = () => {
        let tempErrors = {};
        if (!formData.name) tempErrors.name = t('contact.nameRequired');
        if (!formData.email) tempErrors.email = t('contact.emailRequired');
        if (!formData.message) tempErrors.message = t('contact.messageRequired');
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()) {
            setIsSubmitting(true);

            // Helpful timer to detect hangs
            const timeoutId = setTimeout(() => {
                setIsSubmitting(false);
                setErrors({ submit: "Connection timeout. Please check if Firestore is enabled and rules are public." });
            }, 10000);

            try {
                // Prepare message data
                const messageData = {
                    ...formData,
                    userId: currentUser ? currentUser.uid : null,
                    isGuest: !currentUser,
                    createdAt: serverTimestamp(),
                    status: 'unread'
                };

                // Add document to "contacts" collection
                // ⚠️ IMPORTANT: Ensure you have enabled Cloud Firestore in Firebase Console
                // and set rules to:
                // allow read, write: if true; (for training)
                await addDoc(collection(db, "contacts"), messageData);

                clearTimeout(timeoutId);
                // Show success message
                setSuccess(true);
                // Reset form
                setFormData({ name: '', email: '', phone: '', message: '' });
                // Hide success message after 5 seconds
                setTimeout(() => setSuccess(false), 5000);
            } catch (error) {
                clearTimeout(timeoutId);
                console.error("Error sending message:", error);
                setErrors({ submit: "Error: " + error.message });
            } finally {
                setIsSubmitting(false);
            }
        }
    };

    return (
        <div className="contact-container">
            <header className="contact-header">
                <h1 className="contact-title">{t('contact.title')}</h1>
                <p className="contact-subtitle">{t('contact.subtitle')}</p>
            </header>

            <div className="contact-card">
                {success && (
                    <div className="success-msg">
                        {t('contact.success')}
                    </div>
                )}

                {errors.submit && (
                    <div className="error-msg" style={{ marginBottom: '1rem', textAlign: 'center', backgroundColor: '#fdf2f2', padding: '0.8rem', borderRadius: '6px' }}>
                        {errors.submit}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="name">{t('contact.name')}</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="form-input"
                                placeholder={t('contact.namePlaceholder')}
                            />
                            {errors.name && <span className="error-msg">{errors.name}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">{t('contact.email')}</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="form-input"
                                placeholder={t('contact.emailPlaceholder')}
                            />
                            {errors.email && <span className="error-msg">{errors.email}</span>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="phone">{t('contact.phone')}</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="form-input"
                            placeholder={t('contact.phonePlaceholder')}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">{t('contact.message')}</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            className="form-textarea"
                            placeholder={t('contact.messagePlaceholder')}
                        />
                        {errors.message && <span className="error-msg">{errors.message}</span>}
                    </div>

                    <button type="submit" className="submit-btn" disabled={isSubmitting}>
                        {isSubmitting ? "Sending..." : t('contact.sendButton')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
