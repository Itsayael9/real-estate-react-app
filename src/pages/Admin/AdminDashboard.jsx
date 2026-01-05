import React, { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { collection, query, orderBy, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const { currentUser } = useAuth();
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    // Protection: Only admin@gmail.com can access
    if (!currentUser || currentUser.email !== "admin@gmail.com") {
        return <Navigate to="/login" />;
    }

    useEffect(() => {
        // Real-time listener for "contacts" collection
        // Note: Removed orderBy locally to avoid "missing index" errors during first setup
        const q = collection(db, "contacts");

        // Timeout to stop loading state if Firestore doesn't respond
        const timeoutId = setTimeout(() => {
            if (loading) setLoading(false);
        }, 5000);

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            clearTimeout(timeoutId);
            const msgs = [];
            querySnapshot.forEach((doc) => {
                msgs.push({ id: doc.id, ...doc.data() });
            });
            // Sort manually if needed
            msgs.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
            setMessages(msgs);
            setLoading(false);
        }, (error) => {
            clearTimeout(timeoutId);
            console.error("Firestore Error:", error);
            setLoading(false);
        });

        return () => {
            unsubscribe();
            clearTimeout(timeoutId);
        };
    }, []);

    // Toggle read/unread status
    const toggleStatus = async (id, currentStatus) => {
        try {
            const newStatus = currentStatus === 'read' ? 'unread' : 'read';
            const msgRef = doc(db, "contacts", id);
            await updateDoc(msgRef, { status: newStatus });
        } catch (error) {
            console.error("Error updating status:", error);
        }
    };

    // Format date
    const formatDate = (timestamp) => {
        if (!timestamp) return '-';
        const date = timestamp.toDate();
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="admin-dashboard">
            <header className="admin-header">
                <h1 className="admin-title">Admin Messages Dashboard</h1>
                <div className="admin-info">
                    Logged in as: <strong>{currentUser.email}</strong>
                </div>
            </header>

            <div className="messages-table-container">
                {loading ? (
                    <div className="loading-admin">Loading messages...</div>
                ) : messages.length === 0 ? (
                    <div className="loading-admin">No messages found.</div>
                ) : (
                    <table className="messages-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Sender</th>
                                <th>Message</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {messages.map((msg) => (
                                <tr key={msg.id}>
                                    <td>{formatDate(msg.createdAt)}</td>
                                    <td>
                                        <div><strong>{msg.name}</strong></div>
                                        <div>{msg.email}</div>
                                        <div>{msg.phone || '-'}</div>
                                        {msg.isGuest ? (
                                            <span className="guest-tag">Guest</span>
                                        ) : (
                                            <span className="user-tag">Registered User</span>
                                        )}
                                    </td>
                                    <td>{msg.message}</td>
                                    <td>
                                        <span className={`status-badge ${msg.status}`}>
                                            {msg.status === 'read' ? 'Read' : 'Unread'}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            onClick={() => toggleStatus(msg.id, msg.status)}
                                            className="action-btn"
                                        >
                                            Mark as {msg.status === 'read' ? 'Unread' : 'Read'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
