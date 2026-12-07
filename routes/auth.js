
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

/* Register a new user */
router.post('/register', async function(req, res) {
    try {
        const { name, email, password } = req.body;

        // Validate the registration information
        if (typeof name !== 'string' || !name.trim() ||
            typeof email !== 'string' || !email.trim() ||
            typeof password !== 'string') {
            return res.status(400).json({
                message: 'Please fill in all fields.'
            });
        }

        // Validate the email format
        const normalizedEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: 'Please enter a valid email address.'
            });
        }

        // Validate password length
        if (password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters and no more than 72 bytes.'
            });
        }

        // Check whether the email is already registered
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'Email is already registered.'
            });
        }

        // Hash the password before storing it
        const hashedPassword = await bcrypt.hash(password, 12);

        // Save the new account in MongoDB
        const newUser = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        res.status(201).json({
            message: 'Registration successful.',
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Email is already registered.'
            });
        }

        console.error(error);
        res.status(500).json({
            message: 'Unable to register user.'
        });
    }
});


/* Authenticate an existing user */
router.post('/login', async function(req, res) {
    try {
        const { email, password } = req.body;

        // Validate the submitted credentials
        if (typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() || !password ||
            Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                message: 'Please enter valid login credentials.'
            });
        }

        // Find the account and retrieve its password hash
        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+password');

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            });
        }

        // Compare the password against the stored hash
        const validPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!validPassword) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            });
        }

        // Generate an authentication token
        const token = jwt.sign(
            { id: user._id.toString() },
            process.env.JWT_SECRET,
            {
                algorithm: 'HS256',
                expiresIn: '1h'
            }
        );

        // Return the token and public account information
        res.json({
            message: 'Login successful.',
            token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Unable to log in.'
        });
    }
});

module.exports = router;
