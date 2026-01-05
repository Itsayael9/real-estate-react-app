import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

// Create the context
const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
    const { currentUser } = useAuth();

    // Initialize state as empty - we will load data in useEffect
    const [favorites, setFavorites] = useState([]);

    // Load user-specific favorites whenever the user state changes
    useEffect(() => {
        // Use UID as key if logged in, otherwise 'guest'
        const storageKey = currentUser ? `favorites_${currentUser.uid}` : 'favorites_guest';
        const savedFavorites = localStorage.getItem(storageKey);

        if (savedFavorites) {
            setFavorites(JSON.parse(savedFavorites));
        } else {
            setFavorites([]);
        }
    }, [currentUser]);

    // Save favorites to the correct user-specific key whenever they change
    useEffect(() => {
        const storageKey = currentUser ? `favorites_${currentUser.uid}` : 'favorites_guest';
        localStorage.setItem(storageKey, JSON.stringify(favorites));
    }, [favorites, currentUser]);

    // Check if a property is in favorites
    const isFavorite = (propertyId) => favorites.includes(propertyId);

    // Toggle favorite status
    const toggleFavorite = (propertyId) => {
        setFavorites((prev) => {
            if (prev.includes(propertyId)) {
                return prev.filter((id) => id !== propertyId);
            } else {
                return [...prev, propertyId];
            }
        });
    };

    return (
        <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};

// Custom hook for easy access
export const useFavorites = () => {
    const context = useContext(FavoritesContext);
    if (!context) {
        throw new Error('useFavorites must be used within a FavoritesProvider');
    }
    return context;
};
