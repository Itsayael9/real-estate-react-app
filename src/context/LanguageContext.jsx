import React, { createContext, useState, useContext, useEffect } from 'react';
import { translations } from '../translations/translations';

// Create the Language Context
const LanguageContext = createContext();

// LanguageProvider component to wrap the app
export const LanguageProvider = ({ children }) => {
    // Get saved language from localStorage or default to 'en'
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('language') || 'en';
    });

    // Save language preference to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('language', language);
    }, [language]);

    // Function to toggle between English and French
    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'en' ? 'fr' : 'en'));
    };

    // Function to get translated text by key path (e.g., 'navbar.home')
    const t = (key) => {
        const keys = key.split('.');
        let value = translations[language];

        // Navigate through nested object using key path
        for (const k of keys) {
            value = value?.[k];
        }

        return value || key; // Return key if translation not found
    };

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

// Custom hook to use the Language Context
export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
