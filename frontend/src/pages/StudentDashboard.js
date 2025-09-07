import React, { useState, useEffect } from 'react';
import axios from 'axios';
import EventCard from '../components/EventCard';
import SuccessAnimation from '../components/SuccessAnimation';
import ImageModal from '../components/ImageModal'; 

const StudentDashboard = ({ user }) => {
    const [events, setEvents] = useState([]);
    const [message, setMessage] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null); 

    useEffect(() => {
        const fetchEvents = async () => {
            const res = await axios.get('http://localhost:3001/api/events');
            setEvents(res.data);
        };
        fetchEvents();
    }, []);
    
    const handleRegister = async (eventId) => {
        try {
            await axios.post('http://localhost:3001/api/events/register', {
                event_id: eventId,
                student_id: user.id
            });
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
        } catch (error) {
            setMessage(error.response?.data?.error || 'Registration failed.');
            setTimeout(() => setMessage(''), 3000);
        }
    };

    return (
        <div className="dashboard-container">
            <SuccessAnimation show={showSuccess} />
            {}
            <ImageModal imageUrl={selectedImage} onClose={() => setSelectedImage(null)} />

            <h2>Upcoming Events</h2>
            {message && <p className="error">{message}</p>}
            <div className="event-list">
                {events.map(event => (
                    <EventCard 
                        key={event.id} 
                        event={event} 
                        user={user} 
                        onRegister={handleRegister}
                        
                        onImageClick={setSelectedImage} 
                    />
                ))}
            </div>
        </div>
    );
};

export default StudentDashboard;