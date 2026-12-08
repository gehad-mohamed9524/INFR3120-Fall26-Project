var express = require('express');
var router = express.Router();

/* Import the StudySession model to save and retrieve sessions from MongoDB */
const StudySession = require('../models/StudySession');


/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'StudyCircle' });
});

/* Display the create session page */
router.get('/create', function(req, res) {
  res.render('create', { title: 'Create a Study Session' });
});



/* Retrieve saved sessions and display the study groups page */
router.get('/groups', async function(req, res, next) {
  try {
    // Get all study sessions, showing the newest first
    const sessions = await StudySession.find().sort({ createdAt: -1 });

    // Pass the sessions to the EJS page
    res.render('groups', {
      title: 'View Study Groups',
      sessions: sessions
    });
  } catch (error) {
    // Pass database errors to the application's error handler
    next(error);
  }
});
module.exports = router;
