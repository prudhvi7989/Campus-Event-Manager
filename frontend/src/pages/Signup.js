import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' });
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!formData.email.endsWith('@srmist.edu.in')) {
            setError('Only @srmist.edu.in emails are allowed.');
            return; 
        }


        try {
            await axios.post('http://localhost:3001/api/auth/signup', formData);
            setMessage('OTP Sent! Redirecting to verification page...');
            setTimeout(() => navigate('/verify-otp', { state: { email: formData.email } }), 2000);
        } catch (err) {
            setError(err.response?.data?.error || 'Signup failed!');
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleSubmit} className="auth-form">
                <h2>Join UniVerse</h2>
                {error && <p className="error">{error}</p>}
                {message && <p className="success">{message}</p>}
                <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input type="text" id="name" name="name" placeholder="John Doe" onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="email">SRMIST Email Address</label>
                    <input type="email" id="email" name="email" placeholder="you@srmist.edu.in" onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="••••••••" onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="role">I am a...</label>
                    <select id="role" name="role" value={formData.role} onChange={handleChange}>
                        <option value="student">Student</option>
                        <option value="organizer">Organizer</option>
                    </select>
                </div>
                <button type="submit" className="btn-primary">Create Account</button>
                <p>Already have an account? <Link to="/login">Login</Link></p>
            </form>
        </div>
    );
};

export default Signup;