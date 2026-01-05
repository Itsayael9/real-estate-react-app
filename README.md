# Real Estate React App

A modern and responsive **Real Estate web application** built with **React.js** that allows users to explore rental and sale properties with a smooth and intuitive user experience.

The application fetches real estate data from an external API (Apify) and displays detailed property information including images, location, price, and features. Users can search, filter, view property details, add favorites, and, if logged in, book properties.

Authentication is handled using **Firebase**, allowing users to register, log in, and manage their favorites. A **protected booking system** ensures that only authenticated users can make bookings.

The **Contact form** is connected to **Firebase Firestore**, and messages are stored securely. An **Admin dashboard** allows the admin to view all messages and mark them as read/unread.

The application is fully responsive, supports multiple languages (English/French), and uses React Router for SPA navigation.

---

## Features

- Home page with all properties fetched from Apify
- Property detail page with high-resolution images
- Search and filter properties (city, bedrooms, bathrooms, price, type, etc.)
- User authentication (register / login) via Firebase
- Favorites system per user
- Protected booking (only logged-in users)
- Contact form with Firestore storage
- Admin dashboard for messages (read/unread)
- Multi-language support (English / French)
- Fully responsive design

---

## Tech Stack

- React.js + Vite
- React Router
- Axios
- Firebase Authentication
- Firebase Firestore
- CSS (component-based)
- Vercel for deployment
- Apify API for property data

---

## Environment Variables

Create a `.env.local` file at the root of the project with the following:

```env
VITE_API_KEY=your_apify_token
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_firebase_measurement_id
