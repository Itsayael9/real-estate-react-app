import React from 'react';
import './SkeletonCard.css';

const SkeletonCard = () => {
    return (
        <div className="skeleton-card">
            <div className="skeleton-image pulse"></div>
            <div className="skeleton-content">
                <div className="skeleton-title pulse"></div>
                <div className="skeleton-text pulse"></div>
                <div className="skeleton-features">
                    <div className="skeleton-feature pulse"></div>
                    <div className="skeleton-feature pulse"></div>
                    <div className="skeleton-feature pulse"></div>
                </div>
            </div>
        </div>
    );
};

export default SkeletonCard;
