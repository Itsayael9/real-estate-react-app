import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MdLocationOn } from 'react-icons/md';
import { IoBed } from 'react-icons/io5';
import { FaBath, FaHeart, FaRegHeart } from 'react-icons/fa';
import { BiArea } from 'react-icons/bi';
import { useLanguage } from '../../context/LanguageContext';
import { useFavorites } from '../../context/FavoritesContext';
import './PropertyCard.css';

const PropertyCard = ({ property }) => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const { isFavorite, toggleFavorite } = useFavorites();
    const [imgError, setImgError] = React.useState(false);

    const handleClick = () => {
        navigate(`/property/${property.localId}`);
    };

    const handleFavoriteClick = (e) => {
        e.stopPropagation(); // Prevent navigation when clicking heart
        toggleFavorite(property.localId);
    };

    // Format price with currency
    const formatPrice = (price, currency) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency || 'USD',
            maximumFractionDigits: 0,
        }).format(price);
    };

    // Helper to safely render values that might be objects or numbers
    const formatValue = (val) => {
        if (typeof val === 'object' && val !== null) {
            return val.max || val.min || '-';
        }
        return val || '-';
    };

    // Get the actual price value (handle object or number)
    const priceValue = typeof property.price === 'object'
        ? property.price.max || property.price.min
        : property.price;

    return (
        <div className="property-card" onClick={handleClick}>
            <div className="card-image-container">
                <img
                    src={imgError ? 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80' : (property.pictures?.[0] || 'https://via.placeholder.com/400x300?text=No+Image')}
                    alt={property.realEstateType}
                    className="card-image"
                    loading="lazy"
                    onError={() => setImgError(true)}
                />

                {/* Featured Badge */}
                {property.isFeatured && (
                    <div className="featured-badge">
                        {t('propertyCard.featured') || 'Featured'}
                    </div>
                )}

                {/* Favorite Toggle Button */}
                <button
                    className={`favorite-btn ${isFavorite(property.localId) ? 'active' : ''}`}
                    onClick={handleFavoriteClick}
                    aria-label="Toggle Favorite"
                >
                    {isFavorite(property.localId) ? <FaHeart /> : <FaRegHeart />}
                </button>
                {/* Price Badge Overlay */}
                <div className="price-badge">
                    {formatPrice(priceValue, property.priceCurrency)}
                    {property.offerType === 'RENT' && <span className="price-period">{t('propertyCard.perMonth')}</span>}
                </div>
                {/* Offer Type Badge */}
                <div className={`offer-badge ${property.offerType?.toLowerCase()}`}>
                    {property.offerType === 'RENT' ? t('propertyCard.forRent') : t('propertyCard.forSale')}
                </div>
            </div>
            <div className="card-content">
                <div className="card-header">
                    <h3 className="card-title">
                        {property.realEstateType} {t('propertyCard.in')} {property.city}
                    </h3>
                </div>

                <div className="card-address">
                    <MdLocationOn /> {property.city}, {property.state || property.country}
                </div>

                <div className="card-features">
                    <span className="feature-item">
                        <IoBed /> {formatValue(property.bedrooms)} {t('propertyCard.beds')}
                    </span>
                    <span className="feature-item">
                        <FaBath /> {formatValue(property.bathrooms)} {t('propertyCard.baths')}
                    </span>
                    <span className="feature-item">
                        <BiArea /> {formatValue(property.livingArea)} m²
                    </span>
                </div>
            </div>
        </div>
    );
};

export default PropertyCard;
