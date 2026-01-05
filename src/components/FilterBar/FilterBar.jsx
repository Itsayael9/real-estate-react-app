import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './FilterBar.css';

const FilterBar = ({ filters, onFilterChange, onReset }) => {
    const { t } = useLanguage(); // Get translation function

    const handleChange = (e) => {
        const { name, value } = e.target;
        onFilterChange({ ...filters, [name]: value });
    };

    return (
        <div className="filter-bar">
            {/* City Filter */}
            <div className="filter-group">
                <label htmlFor="city">{t('filters.city')}</label>
                <input
                    type="text"
                    id="city"
                    name="city"
                    placeholder={t('filters.cityPlaceholder')}
                    value={filters.city}
                    onChange={handleChange}
                    className="filter-input"
                />
            </div>


            {/* Bedrooms Filter */}
            <div className="filter-group">
                <label htmlFor="bedrooms">{t('filters.bedrooms')}</label>
                <select
                    id="bedrooms"
                    name="bedrooms"
                    value={filters.bedrooms}
                    onChange={handleChange}
                    className="filter-select"
                >
                    <option value="">{t('filters.any')}</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                    <option value="5">5+</option>
                </select>
            </div>

            {/* Bathrooms Filter */}
            <div className="filter-group">
                <label htmlFor="bathrooms">{t('filters.bathrooms')}</label>
                <select
                    id="bathrooms"
                    name="bathrooms"
                    value={filters.bathrooms}
                    onChange={handleChange}
                    className="filter-select"
                >
                    <option value="">{t('filters.any')}</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                </select>
            </div>

            {/* Sort Filter */}
            <div className="filter-group">
                <label htmlFor="sortBy">{t('filters.sortBy')}</label>
                <select
                    id="sortBy"
                    name="sortBy"
                    value={filters.sortBy || ''}
                    onChange={handleChange}
                    className="filter-select"
                >
                    <option value="">{t('filters.any')}</option>
                    <option value="priceLow">{t('filters.priceLow')}</option>
                    <option value="priceHigh">{t('filters.priceHigh')}</option>
                    <option value="newest">{t('filters.newest')}</option>
                    <option value="bedsHigh">{t('filters.bedsHigh')}</option>
                </select>
            </div>

            {/* Reset Button */}
            <div className="filter-group">
                <label>&nbsp;</label>
                <button onClick={onReset} className="reset-btn">
                    {t('filters.reset')}
                </button>
            </div>
        </div>
    );
};

export default FilterBar;
