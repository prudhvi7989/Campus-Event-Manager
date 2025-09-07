const express = require('express');
const multer = require('multer');
const path = require('path');
const db = require('../db');
const router = express.Router();
const { sendRegistrationConfirmation } = require('../mailer');

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage: storage });

router.post('/create', upload.single('image'), (req, res) => {
    const { title, description, date, time, venue, organizer_id } = req.body;
    const image_path = req.file ? req.file.path : null;
    const query = 'INSERT INTO events (title, description, date, time, venue, image_path, organizer_id) VALUES (?, ?, ?, ?, ?, ?, ?)';
    db.query(query, [title, description, date, time, venue, image_path, organizer_id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Failed to create event.' });
        }
        res.status(201).json({ message: 'Event created successfully!' });
    });
});
router.get('/', (req, res) => {
    const query = 'SELECT e.*, u.name as organizer_name FROM events e JOIN users u ON e.organizer_id = u.id ORDER BY e.date DESC';
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(results);
    });
});

router.post('/register', (req, res) => {
    const { event_id, student_id } = req.body;
    const insertQuery = 'INSERT INTO registrations (event_id, student_id) VALUES (?, ?)';

    db.query(insertQuery, [event_id, student_id], (err, result) => {
        if (err) return res.status(409).json({ error: 'Already registered or database error.' });

        const studentQuery = 'SELECT name, email FROM users WHERE id = ?';
        const eventQuery = 'SELECT * FROM events WHERE id = ?';

        db.query(studentQuery, [student_id], (err, students) => {
            if (err || students.length === 0) return; 

            db.query(eventQuery, [event_id], (err, events) => {
                if (err || events.length === 0) return; 

                const student = students[0];
                const event = events[0];

                sendRegistrationConfirmation(student, event).catch(console.error);
            });
        });


        res.status(201).json({ message: 'Registered successfully!' });
    });
});

router.get('/registrations/:eventId', (req, res) => {
    const { eventId } = req.params;
    const query = `SELECT u.name, u.email FROM users u JOIN registrations r ON u.id = r.student_id WHERE r.event_id = ?`;
    db.query(query, [eventId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(results);
    });
});

module.exports = router;