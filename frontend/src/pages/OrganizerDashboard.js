import React, { useState, useEffect } from 'react';
import axios from 'axios';
import EventCard from '../components/EventCard';
import ImageModal from '../components/ImageModal'; 

const OrganizerDashboard = ({ user }) => {
    const [myEvents, setMyEvents] = useState([]);
    const [formData, setFormData] = useState({ title: '', description: '', date: '', time: '', venue: '' });
    const [file, setFile] = useState(null);
    const [registrants, setRegistrants] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);

    const fetchMyEvents = async () => {
        try {
            const res = await axios.get('http://localhost:3001/api/events');
            setMyEvents(res.data.filter(event => event.organizer_id === user.id));
        } catch (error) {
            console.error("Failed to fetch events", error);
        }
    };

    useEffect(() => {
        fetchMyEvents();
    }, [user.id]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleFileChange = (e) => setFile(e.target.files[0]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const eventData = new FormData();
        Object.keys(formData).forEach(key => eventData.append(key, formData[key]));
        eventData.append('organizer_id', user.id);
        if (file) {
            eventData.append('image', file);
        }

        try {
            await axios.post('http://localhost:3001/api/events/create', eventData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            fetchMyEvents();
            e.target.reset();
            setFile(null);
        } catch (error) {
            console.error('Failed to create event', error);
        }
    };
    
    const viewRegistrants = async (eventId) => {
        try {
            const res = await axios.get(`http://localhost:3001/api/events/registrations/${eventId}`);
            setRegistrants(res.data);
            setIsModalOpen(true);
        } catch (error) {
            console.error('Failed to fetch registrants', error);
        }
    };

    return (
        <div className="dashboard-container organizer-dashboard">
            {}
            <ImageModal imageUrl={selectedImage} onClose={() => setSelectedImage(null)} />

            <div className="create-event-form">
                <h2>Create New Event</h2>
                <form onSubmit={handleSubmit}>
                    {}
                    <div className="form-group">
                        <label htmlFor="title">Event Title</label>
                        <input id="title" name="title" placeholder="e.g., Annual Tech Fest" onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea id="description" name="description" placeholder="A brief summary of the event..." onChange={handleChange} required></textarea>
                    </div>
                    <div className="form-group">
                        <label htmlFor="date">Date</label>
                        <input id="date" name="date" type="date" onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="time">Time</label>
                        <input id="time" name="time" type="time" onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="venue">Venue</label>
                        <input id="venue" name="venue" placeholder="e.g., University Auditorium" onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Event Poster</label>
                        <label htmlFor="image" className="file-input-wrapper">
                            <span className="btn-file">Choose Image</span>
                            <span className="file-name">{file ? file.name : 'No file selected'}</span>
                        </label>
                        <input id="image" name="image" type="file" onChange={handleFileChange} className="file-input-hidden" />
                    </div>
                    <button type="submit" className="btn-primary">Create Event</button>
                </form>
            </div>
            <div className="my-events-list">
                <h2>My Events</h2>
                <div className="event-list">
                    {myEvents.length > 0 ? (
                        myEvents.map(event => (
                            <EventCard 
                                key={event.id} 
                                event={event} 
                                user={user} 
                                onViewRegistrants={viewRegistrants}
                                onImageClick={setSelectedImage}
                            />
                        ))
                    ) : (
                        <p>You haven't created any events yet.</p>
                    )}
                </div>
            </div>
            
            {isModalOpen && (
                <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-modal" onClick={() => setIsModalOpen(false)}>&times;</button>
                        <h3>Registered Students</h3>
                        <ul>
                            {registrants.length > 0 ? (
                                registrants.map((r, i) => <li key={i}>{r.name} ({r.email})</li>)
                            ) : (
                                <li>No one has registered yet.</li>
                            )}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OrganizerDashboard;