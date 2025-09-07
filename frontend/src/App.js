import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import OtpVerification from './pages/OtpVerification';
import StudentDashboard from './pages/StudentDashboard';
import OrganizerDashboard from './pages/OrganizerDashboard';
import Navbar from './components/Navbar';
import './assets/App.css';

function App() {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <Router>
            <Navbar user={user} onLogout={handleLogout} />
            <main>
                <Routes>
                    <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/" />} />
                    <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />
                    <Route path="/verify-otp" element={!user ? <OtpVerification /> : <Navigate to="/" />} />
                    
                    <Route 
                        path="/" 
                        element={
                            user ? (
                                user.role === 'student' ? <StudentDashboard user={user} /> : <OrganizerDashboard user={user} />
                            ) : (
                                <Navigate to="/login" />
                            )
                        } 
                    />
                </Routes>
            </main>
        </Router>
    );
}

export default App;