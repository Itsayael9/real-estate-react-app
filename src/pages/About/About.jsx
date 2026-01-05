import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './About.css';

const About = () => {
    const { t } = useLanguage(); // Get translation function

    return (
        <div className="about-container">
            {/* Header Section */}
            <header className="about-header">
                <h1 className="about-title">{t('about.title')}</h1>
                <p className="about-subtitle">{t('about.subtitle')}</p>
            </header>

            {/* Mission Section */}
            <section className="about-section">
                <h2 className="section-title">{t('about.missionTitle')}</h2>
                <p className="section-text">{t('about.missionText')}</p>
            </section>

            {/* Vision Section */}
            <section className="about-section">
                <h2 className="section-title">{t('about.visionTitle')}</h2>
                <p className="section-text">{t('about.visionText')}</p>
            </section>

            {/* Values Section */}
            <section className="about-section">
                <h2 className="section-title">{t('about.valuesTitle')}</h2>
                <div className="values-grid">
                    {/* Value 1: Integrity */}
                    <div className="value-card">
                        <h3 className="value-title">{t('about.value1Title')}</h3>
                        <p className="value-text">{t('about.value1Text')}</p>
                    </div>

                    {/* Value 2: Excellence */}
                    <div className="value-card">
                        <h3 className="value-title">{t('about.value2Title')}</h3>
                        <p className="value-text">{t('about.value2Text')}</p>
                    </div>

                    {/* Value 3: Innovation */}
                    <div className="value-card">
                        <h3 className="value-title">{t('about.value3Title')}</h3>
                        <p className="value-text">{t('about.value3Text')}</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
