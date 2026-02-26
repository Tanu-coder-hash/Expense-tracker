import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

// Simple authentication check for protected routes
const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('userToken');
    return token ? children : <Navigate to="/login" replace />;
};

const App = () => {
    return (
        <Router>
            {/* You would put your Header/Navbar component here */}
            <main>
                <Routes>
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />

                    {/* Dashboard is a protected route */}
                    <Route 
                        path="/dashboard" 
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        } 
                    />
                    
                    {/* Default route redirects to login */}
                    <Route path="/" element={<Navigate to="/login" replace />} />
                </Routes>
            </main>
        </Router>
    );
};

export default App;