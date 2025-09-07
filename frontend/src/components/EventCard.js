import React from 'react';

const EventCard = ({ event, user, onRegister, onViewRegistrants, onImageClick }) => {
    const { id, title, description, date, time, venue, image_path, organizer_name } = event;
    const imageUrl = `http://localhost:3001/${image_path}`;

    const handleImageClick = () => {
        if (onImageClick) {
            onImageClick(imageUrl);
        }
    };

    return (
        <div className="event-card">
            {image_path && (
                <img 
                    src={imageUrl} 
                    alt={title} 
                    className="event-image event-image-clickable" 
                    onClick={handleImageClick} 
                />
            )}
            <div className="event-details">
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="event-info">
                    <span>📅 {new Date(date).toLocaleDateString()}</span>
                    <span>⏰ {time}</span>
                    <span>📍 {venue}</span>
                </div>
                <p className="organizer">By: {organizer_name}</p>

                {user.role === 'student' && <button onClick={() => onRegister(id)}>Register</button>}
                {user.role === 'organizer' && user.id === event.organizer_id && (
                    <button onClick={() => onViewRegistrants(id)}>View Registrants</button>
                )}
            </div>
        </div>
    );
};

export default EventCard;