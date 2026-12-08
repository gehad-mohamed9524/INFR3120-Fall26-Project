
const express = require('express');
const router = express.Router();
const StudySession = require('../models/StudySession');
const requireAuth = require('../middleware/auth');

/* Retrieve all study sessions */
router.get('/', async function(req, res) {
    try {
        const sessions = await StudySession.find()
            .sort({ createdAt: -1 });

        res.json(sessions);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Unable to retrieve study sessions.'
        });
    }
});

/* Retrieve a specific study session */
router.get('/:id', async function(req, res) {
    try {
        const session = await StudySession.findById(req.params.id);

        if (!session) {
            return res.status(404).json({
                message: 'Study session not found.'
            });
        }

        res.json(session);

    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid session ID.'
            });
        }

        console.error(error);
        res.status(500).json({
            message: 'Unable to retrieve study session.'
        });
    }
});

/* Create Operation */

router.post('/', requireAuth, async function(req, res) {
    try {
        // Retrieve the information submitted through Angular
        const { course, topic, date, time, location, organizer } = req.body;

        // Ensure all required fields are completed
        if (!course || !topic || !date || !time || !location || !organizer) {
            return res.status(400).json({
                message: 'Please fill in all fields.'
            });
        }

        // Create and save the study session in MongoDB
        const newSession = await StudySession.create({
            course,
            topic,
            date,
            time,
            location,
            organizer
        });

        // Return the newly created session
        res.status(201).json(newSession);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Unable to create study session.'
        });
    }
});


/* Update Operation */

router.put('/:id', requireAuth, async function(req, res) {
    try {
        // Retrieve the updated study session information
        const { course, topic, date, time, location, organizer } = req.body;

        // Ensure all required fields are completed
        if (!course || !topic || !date || !time || !location || !organizer) {
            return res.status(400).json({
                message: 'Please fill in all fields.'
            });
        }

        // Find the session by its ID and update its information
        const updatedSession = await StudySession.findByIdAndUpdate(
            req.params.id,
            {
                course,
                topic,
                date,
                time,
                location,
                organizer
            },
            {
                new: true,
                runValidators: true
            }
        );

        // Check whether the requested session exists
        if (!updatedSession) {
            return res.status(404).json({
                message: 'Study session not found.'
            });
        }

        res.json(updatedSession);

    } catch (error) {
        if (error.name === 'CastError' || error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Invalid study session information.'
            });
        }

        console.error(error);
        res.status(500).json({
            message: 'Unable to update study session.'
        });
    }
});


/* Delete Operation */

router.delete('/:id', requireAuth, async function(req, res) {
    try {
        // Find and delete the study session using its ID
        const deletedSession = await StudySession.findByIdAndDelete(
            req.params.id
        );

        // Check whether the requested session exists
        if (!deletedSession) {
            return res.status(404).json({
                message: 'Study session not found.'
            });
        }

        // Confirm that the session was successfully deleted
        res.json({
            message: 'Study session deleted successfully.'
        });

    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid session ID.'
            });
        }

        console.error(error);
        res.status(500).json({
            message: 'Unable to delete study session.'
        });
    }
});



module.exports = router;
