import axios from 'axios';

const API_KEY = import.meta.env.VITE_API_KEY;

// ⚠️ IMPORTANT: Replace with your actual Apify Dataset ID
// You can find this in your Apify Console -> Storage -> Datasets
const DATASET_ID = 'wIHXNueXclaJnb15M';

const BASE_URL = `https://api.apify.com/v2/datasets/${DATASET_ID}/items?token=${API_KEY}`;

// Curated High-Resolution Real Estate Images (Unsplash)
const HQ_IMAGES = [
    'https://images.unsplash.com/photo-1600596542815-2a4d04774c13?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600047509807-ba8f99d63f45?auto=format&fit=crop&w=1200&q=80'
];

// Helper to assign high-res images to properties
const enhanceWithHighResImages = (data) => {
    if (!Array.isArray(data)) return data;
    return data.map((item, index) => ({
        ...item,
        // Assign a consistent high-res image based on index
        pictures: [
            HQ_IMAGES[index % HQ_IMAGES.length] + '&v=' + new Date().getTime(), // Add timestamp to bust cache
            HQ_IMAGES[(index + 1) % HQ_IMAGES.length] + '&v=' + new Date().getTime(),
            HQ_IMAGES[(index + 2) % HQ_IMAGES.length] + '&v=' + new Date().getTime()
        ],
        // Ensure price is valid
        price: item.price || 500000,
        priceCurrency: item.priceCurrency || 'USD'
    }));
};

// Fallback Mock Data with High-Resolution Images
const MOCK_PROPERTIES = enhanceWithHighResImages([
    {
        localId: '1',
        bathrooms: 2,
        bedrooms: 3,
        city: 'New York',
        country: 'USA',
        description: 'Modern luxury apartment in Manhattan with floor-to-ceiling windows and premium finishes.',
        gps: { lat: 40.7128, lng: -74.0060 },
        landArea: 0,
        livingArea: 120,
        offerType: 'RENT',
        price: 4500,
        priceCurrency: 'USD',
        provider: 'Skyline Realty',
        realEstateType: 'APARTMENT',
        state: 'NY',
        street: 'Upper East Side',
        url: 'https://example.com/property/1',
        isFeatured: true
    },
    {
        localId: '2',
        bathrooms: 4,
        bedrooms: 5,
        city: 'Los Angeles',
        country: 'USA',
        description: 'Breathtaking villa in Beverly Hills featuring a private infinity pool and panoramic views.',
        gps: { lat: 34.0522, lng: -118.2437 },
        landArea: 1200,
        livingArea: 450,
        offerType: 'SALE',
        price: 3250000,
        priceCurrency: 'USD',
        provider: 'Elite Estates',
        realEstateType: 'HOUSE',
        state: 'CA',
        street: 'Bel Air Rd',
        url: 'https://example.com/property/2',
        isFeatured: true
    },
    {
        localId: '3',
        bathrooms: 1,
        bedrooms: 1,
        city: 'San Francisco',
        country: 'USA',
        description: 'Sleek, minimalist studio in the Tech District, perfect for young professionals.',
        gps: { lat: 37.7749, lng: -122.4194 },
        landArea: 0,
        livingArea: 65,
        offerType: 'RENT',
        price: 3100,
        priceCurrency: 'USD',
        provider: 'Bay Area Living',
        realEstateType: 'APARTMENT',
        state: 'CA',
        street: 'SOMA District',
        url: 'https://example.com/property/3',
        isFeatured: false
    },
    {
        localId: '4',
        bathrooms: 2,
        bedrooms: 2,
        city: 'Miami',
        country: 'USA',
        description: 'Beautiful waterfront condo with private balcony and resort-style amenities.',
        gps: { lat: 25.7617, lng: -80.1918 },
        landArea: 0,
        livingArea: 110,
        offerType: 'SALE',
        price: 850000,
        priceCurrency: 'USD',
        provider: 'Ocean Front Realty',
        realEstateType: 'APARTMENT',
        state: 'FL',
        street: 'Brickell Ave',
        url: 'https://example.com/property/4',
        isFeatured: false
    }
]);

export const fetchProperties = async () => {
    try {
        // Attempt to fetch from API
        const response = await axios.get(BASE_URL);
        // FORCE REPLACE images with high-quality ones for this upgrade
        return enhanceWithHighResImages(response.data);
    } catch (error) {
        console.error('Error fetching properties from Apify:', error);
        // Fallback to high-quality mock data
        return MOCK_PROPERTIES;
    }
};

export const fetchPropertyById = async (id) => {
    try {
        // Fetch all properties and find the matching one
        // This ensures the detail page gets the SAME enhanced image as the listing
        const properties = await fetchProperties();
        const property = properties.find(p => p.localId === id);
        if (property) return property;
    } catch (error) {
        console.error('Error fetching property detail:', error);
    }

    // Fallback find in Mock Data
    return new Promise((resolve, reject) => {
        const property = MOCK_PROPERTIES.find(p => p.localId === id);
        if (property) {
            resolve(property);
        } else {
            reject(new Error('Property not found'));
        }
    });
};
