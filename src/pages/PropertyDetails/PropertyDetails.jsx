import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchPropertyById } from '../../services/api';
import { BiArea, BiMap } from 'react-icons/bi';
import { IoBed } from 'react-icons/io5';
import { FaBath, FaExternalLinkAlt } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import './PropertyDetails.css';

// Fix Leaflet marker icon
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const PropertyDetails = () => {
    const { localId } = useParams();
    const { t } = useLanguage(); // Get translation function
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadProperty = async () => {
            try {
                setLoading(true);
                const data = await fetchPropertyById(localId);
                setProperty(data);
            } catch (err) {
                setError(t('propertyDetails.loadingDetails'));
            } finally {
                setLoading(false);
            }
        };

        if (localId) loadProperty();
    }, [localId, t]);

    // Helper to safely render values that might be objects or numbers
    const formatValue = (val) => {
        if (typeof val === 'object' && val !== null) {
            return val.max || val.min || '-';
        }
        return val || 0;
    };

    const [imgError, setImgError] = useState({}); // Track errors per image index

    const handleImgError = (index) => {
        setImgError(prev => ({ ...prev, [index]: true }));
    };

    // Auth
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    // Booking State
    const [showBooking, setShowBooking] = useState(false);
    const [bookingSuccess, setBookingSuccess] = useState(false);

    const handleBookClick = () => {
        if (!currentUser) {
            navigate('/login', { state: { message: t('propertyDetails.loginToBook') || 'Please login to book this property.' } });
            return;
        }
        setShowBooking(true);
    };

    const handleBook = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setBookingSuccess(true);
            setTimeout(() => {
                setShowBooking(false);
                setBookingSuccess(false);
            }, 3000);
        }, 1500);
    };

    if (loading) return <div className="loading">{t('propertyDetails.loadingDetails')}</div>;
    if (error) return <div className="error">{error} <br /> <Link to="/">{t('propertyDetails.goHome')}</Link></div>;
    if (!property) return <div className="error">{t('propertyDetails.notFound')}</div>;

    const fallbackImg = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80';

    const priceValue = typeof property.price === 'object'
        ? property.price.max || property.price.min
        : property.price;

    return (
        <div className="property-details-container">
            <Link to="/" className="back-button">← {t('propertyDetails.backToListings')}</Link>

            <header className="details-header">
                <h1 className="details-title">
                    {property.realEstateType} {t('propertyCard.in')} {property.city}
                </h1>
                <p className="details-location">{property.street}, {property.city}, {property.state}, {property.country}</p>
            </header>

            <div className="gallery">
                {property.pictures && property.pictures.map((pic, index) => (
                    <img
                        key={index}
                        src={imgError[index] ? fallbackImg : (pic || fallbackImg)}
                        alt={`View ${index + 1}`}
                        className="gallery-image"
                        onError={() => handleImgError(index)}
                    />
                ))}
            </div>

            <div className="details-info">
                <div className="info-main">
                    <h2>{t('propertyDetails.description')}</h2>
                    <p className="info-description">{property.description}</p>

                    <div className="info-grid">
                        <div className="info-item">
                            <span className="label"><BiArea /> {t('propertyDetails.livingArea')}</span>
                            <span className="value">{formatValue(property.livingArea)} m²</span>
                        </div>
                        <div className="info-item">
                            <span className="label"><BiArea /> {t('propertyDetails.landArea')}</span>
                            <span className="value">{formatValue(property.landArea)} m²</span>
                        </div>
                        <div className="info-item">
                            <span className="label"><IoBed /> {t('propertyDetails.bedrooms')}</span>
                            <span className="value">{formatValue(property.bedrooms)}</span>
                        </div>
                        <div className="info-item">
                            <span className="label"><FaBath /> {t('propertyDetails.bathrooms')}</span>
                            <span className="value">{formatValue(property.bathrooms)}</span>
                        </div>
                        <div className="info-item">
                            <span className="label">{t('propertyDetails.type')}</span>
                            <span className="value">{property.realEstateType}</span>
                        </div>
                        <div className="info-item">
                            <span className="label">{t('propertyDetails.provider')}</span>
                            <span className="value">{property.provider}</span>
                        </div>
                    </div>
                </div>

                <aside className="info-sidebar">
                    <div className="price-tag">
                        {new Intl.NumberFormat('en-US', { style: 'currency', currency: property.priceCurrency }).format(priceValue)}
                    </div>

                    <button className="book-btn" onClick={handleBookClick}>
                        {t('propertyDetails.bookNow')}
                    </button>

                    <a href={property.url} target="_blank" rel="noopener noreferrer" className="external-link-btn">
                        {t('propertyDetails.viewOnSite')}
                    </a>
                </aside>
            </div>

            {/* Map Section */}
            <section className="property-map-section">
                <h2><BiMap /> {t('propertyDetails.location')}</h2>
                {property.gps && property.gps.lat && property.gps.lng ? (
                    <>
                        <div className="map-container">
                            <MapContainer
                                center={[property.gps.lat, property.gps.lng]}
                                zoom={15}
                                scrollWheelZoom={false}
                            >
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                <Marker position={[property.gps.lat, property.gps.lng]}>
                                    <Popup>
                                        <strong>{property.realEstateType}</strong><br />
                                        {property.street}, {property.city}
                                    </Popup>
                                </Marker>
                            </MapContainer>
                        </div>
                        <div className="map-actions">
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${property.gps.lat},${property.gps.lng}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="google-maps-btn"
                            >
                                <FaExternalLinkAlt /> {t('propertyDetails.openGoogleMaps')}
                            </a>
                        </div>
                    </>
                ) : (
                    <div className="no-gps">
                        <p>{t('propertyDetails.noGps')}</p>
                    </div>
                )}
            </section>

            {/* Booking Modal */}
            {showBooking && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <button className="close-modal" onClick={() => setShowBooking(false)}>×</button>

                        {bookingSuccess ? (
                            <div className="success-message">
                                <h3>✅ {t('propertyDetails.bookingSuccess')}</h3>
                            </div>
                        ) : (
                            <>
                                <h2>{t('propertyDetails.bookingTitle')}</h2>
                                <p>{t('propertyDetails.enterDetails')}</p>
                                <form onSubmit={handleBook} className="booking-form">
                                    <div className="form-group">
                                        <label>{t('propertyDetails.fullName')}</label>
                                        <input type="text" required placeholder="John Doe" />
                                    </div>
                                    <div className="form-group">
                                        <label>{t('propertyDetails.cardNumber')}</label>
                                        <input type="text" required placeholder="0000 0000 0000 0000" />
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>{t('propertyDetails.expiry')}</label>
                                            <input type="text" required placeholder="MM/YY" />
                                        </div>
                                        <div className="form-group">
                                            <label>{t('propertyDetails.cvv')}</label>
                                            <input type="text" required placeholder="123" />
                                        </div>
                                    </div>
                                    <button type="submit" className="pay-btn">{t('propertyDetails.payNow')}</button>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default PropertyDetails;
