import React, { useState, useEffect } from 'react';
import { fetchProperties } from '../../services/api';
import PropertyCard from '../../components/PropertyCard/PropertyCard';
import FilterBar from '../../components/FilterBar/FilterBar';
import SkeletonCard from '../../components/Skeleton/SkeletonCard';
import { useLanguage } from '../../context/LanguageContext';
import './Home.css';

const Home = () => {
    const { t } = useLanguage(); // Get translation function
    const [properties, setProperties] = useState([]);
    const [filteredProperties, setFilteredProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Initial filter state
    const initialFilters = {
        city: '',
        bedrooms: '',
        bathrooms: '',
        sortBy: ''
    };

    const [filters, setFilters] = useState(initialFilters);

    // Fetch properties on component mount
    useEffect(() => {
        const loadProperties = async () => {
            try {
                setLoading(true);
                const data = await fetchProperties();
                setProperties(data);
                setFilteredProperties(data);
            } catch (err) {
                setError(t('home.error'));
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadProperties();
    }, [t]);

    // Apply filters whenever filters or properties change
    useEffect(() => {
        let result = properties;

        // Filter by city
        if (filters.city) {
            result = result.filter(p =>
                p.city.toLowerCase().includes(filters.city.toLowerCase())
            );
        }


        // Filter by bedrooms
        if (filters.bedrooms) {
            result = result.filter(p => {
                const beds = typeof p.bedrooms === 'object' ? p.bedrooms.max || p.bedrooms.min : p.bedrooms;
                return beds >= Number(filters.bedrooms);
            });
        }

        // Filter by bathrooms
        if (filters.bathrooms) {
            result = result.filter(p => {
                const baths = typeof p.bathrooms === 'object' ? p.bathrooms.max || p.bathrooms.min : p.bathrooms;
                return baths >= Number(filters.bathrooms);
            });
        }

        // Apply sorting
        if (filters.sortBy) {
            result = [...result].sort((a, b) => {
                const priceA = typeof a.price === 'object' ? a.price.max || a.price.min : a.price;
                const priceB = typeof b.price === 'object' ? b.price.max || b.price.min : b.price;
                const bedsA = typeof a.bedrooms === 'object' ? a.bedrooms.max || a.bedrooms.min : a.bedrooms;
                const bedsB = typeof b.bedrooms === 'object' ? b.bedrooms.max || b.bedrooms.min : b.bedrooms;

                if (filters.sortBy === 'priceLow') return priceA - priceB;
                if (filters.sortBy === 'priceHigh') return priceB - priceA;
                if (filters.sortBy === 'bedsHigh') return bedsB - bedsA;
                return 0;
            });

            if (filters.sortBy === 'newest') result = [...result].reverse(); // Mock newest
        }

        setFilteredProperties(result);
    }, [filters, properties]);

    // Reset all filters
    const handleResetFilters = () => {
        setFilters(initialFilters);
    };

    // Show error state
    if (error) return <div className="error">{error}</div>;

    // Calculate property count text
    const propertyCount = filteredProperties.length;
    const countText = propertyCount === 1
        ? `1 ${t('home.propertyCount')}`
        : `${propertyCount} ${t('home.propertyCountPlural')}`;

    return (
        <div className="home-page">
            {/* Header Section */}
            <header className="home-header">
                <h1 className="home-title">{t('home.title')}</h1>
                <p className="home-subtitle">{t('home.subtitle')}</p>
            </header>

            {/* Filter Bar */}
            <FilterBar
                filters={filters}
                onFilterChange={setFilters}
                onReset={handleResetFilters}
            />

            {/* Property Count */}
            {properties.length > 0 && !loading && (
                <div className="property-count">
                    {t('home.showing')} <strong>{countText}</strong>
                </div>
            )}

            {/* Property Grid or No Results */}
            {loading ? (
                <div className="property-grid">
                    {[...Array(6)].map((_, i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            ) : filteredProperties.length > 0 ? (
                <div className="property-grid">
                    {filteredProperties.map(property => (
                        <PropertyCard key={property.localId} property={property} />
                    ))}
                </div>
            ) : (
                <div className="no-results">
                    {t('home.noResults')}
                </div>
            )}
        </div>
    );
};

export default Home;
