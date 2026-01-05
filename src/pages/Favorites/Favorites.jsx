import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchProperties } from '../../services/api';
import PropertyCard from '../../components/PropertyCard/PropertyCard';
import SkeletonCard from '../../components/Skeleton/SkeletonCard';
import { useLanguage } from '../../context/LanguageContext';
import { useFavorites } from '../../context/FavoritesContext';
import './Favorites.css';

const Favorites = () => {
    const { t } = useLanguage();
    const { favorites } = useFavorites();
    const [favoriteProperties, setFavoriteProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadFavoriteProperties = async () => {
            try {
                setLoading(true);
                const allProperties = await fetchProperties();
                const filtered = allProperties.filter(p => favorites.includes(p.localId));
                setFavoriteProperties(filtered);
            } catch (error) {
                console.error("Error fetching favorite properties:", error);
            } finally {
                setLoading(false);
            }
        };

        if (favorites.length > 0) {
            loadFavoriteProperties();
        } else {
            setFavoriteProperties([]);
            setLoading(false);
        }
    }, [favorites]);

    return (
        <div className="favorites-page">
            <header className="favorites-header">
                <h1 className="favorites-title">{t('favorites.title')}</h1>
            </header>

            {loading ? (
                <div className="property-grid">
                    {[...Array(favorites.length || 3)].map((_, i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            ) : favoriteProperties.length > 0 ? (
                <div className="property-grid">
                    {favoriteProperties.map(property => (
                        <PropertyCard key={property.localId} property={property} />
                    ))}
                </div>
            ) : (
                <div className="empty-favorites">
                    <p>{t('favorites.empty')}</p>
                    <Link to="/" className="browse-btn">
                        {t('favorites.browse')}
                    </Link>
                </div>
            )}
        </div>
    );
};

export default Favorites;
