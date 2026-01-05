import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import PropertyDetails from './pages/PropertyDetails/PropertyDetails';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Contact from './pages/Contact/Contact';
import About from './pages/About/About';
import Favorites from './pages/Favorites/Favorites';
import AdminDashboard from './pages/Admin/AdminDashboard';

function App() {
    return (
        <LanguageProvider>
            <AuthProvider>
                <FavoritesProvider>
                    <Router>
                        <div className="app">
                            <Navbar />
                            <main className="main-content">
                                <Routes>
                                    <Route path="/" element={<Home />} />
                                    <Route path="/property/:localId" element={<PropertyDetails />} />
                                    <Route path="/login" element={<Login />} />
                                    <Route path="/register" element={<Register />} />
                                    <Route path="/contact" element={<Contact />} />
                                    <Route path="/about" element={<About />} />
                                    <Route path="/favorites" element={<Favorites />} />
                                    <Route path="/admin-dashboard" element={<AdminDashboard />} />
                                </Routes>
                            </main>
                        </div>
                    </Router>
                </FavoritesProvider>
            </AuthProvider>
        </LanguageProvider>
    );
}

export default App;
