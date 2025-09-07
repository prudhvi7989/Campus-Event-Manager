import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';

const OtpVerification = () => {
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) {
            setError("Email not found. Please sign up again.");
            return;
        }
        try {
            await axios.post('http://localhost:3001/api/auth/verify-otp', { email, otp });
            setMessage('Verification successful! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.error || 'Invalid OTP!');
        }
    };
    
    return (
        <div className="auth-container">
            <form onSubmit={handleSubmit} className="auth-form">
                <h2>Verify Your Email</h2>
                <p>Enter the OTP sent to {email}. (Hint: It's 8957)</p>
                {error && <p className="error">{error}</p>}
                {message && <p className="success">{message}</p>}
                <input type="text" name="otp" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} required />
                <button type="submit">Verify</button>
            </form>
        </div>
    );
};

export default OtpVerification;