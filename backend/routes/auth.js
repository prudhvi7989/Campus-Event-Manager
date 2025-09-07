const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');
const router = express.Router();

let tempUsers = {}; 


router.post('/signup', async (req, res) => {
    const { name, email, password, role } = req.body;


    if (!email || !email.endsWith('@srmist.edu.in')) {
        return res.status(400).json({ error: 'Registration is restricted to @srmist.edu.in email addresses.' });
    }


    const hashedPassword = await bcrypt.hash(password, 8);

    tempUsers[email] = { name, email, password: hashedPassword, role };
    
    console.log(`OTP for ${email} is 8957`); // Simulate sending OTP
    res.status(200).json({ message: 'OTP sent to your email. Please verify.' });
});
router.post('/verify-otp', (req, res) => {
    const { email, otp } = req.body;
    
    if (otp === '8957' && tempUsers[email]) {
        const user = tempUsers[email];
        const query = 'INSERT INTO users (name, email, password, role, is_verified) VALUES (?, ?, ?, ?, ?)';
        
        db.query(query, [user.name, user.email, user.password, user.role, true], (err, result) => {
            if (err) {
                return res.status(500).json({ error: 'Database error or email already exists.' });
            }
            delete tempUsers[email];
            res.status(201).json({ message: 'User registered successfully!' });
        });
    } else {
        res.status(400).json({ error: 'Invalid OTP or session expired.' });
    }
});

router.post('/login', (req, res) => {
    const { email, password } = req.body;


    if (!email || !email.endsWith('@srmist.edu.in')) {
        return res.status(400).json({ error: 'Please use your @srmist.edu.in email to log in.' });
    }
    
    const query = 'SELECT * FROM users WHERE email = ? AND is_verified = TRUE';
    
    db.query(query, [email], async (err, results) => {
        if (err || results.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials or user not verified.' });
        }
        
        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials.' });
        }
        
        res.status(200).json({
            message: 'Login successful!',
            user: { id: user.id, name: user.name, email: user.email, role: user.role }
        });
    });
});

module.exports = router;