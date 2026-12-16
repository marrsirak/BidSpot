const express = require('express');
const router = express.Router();
const { sendMessage, getAllContacts, replyToMessage, getUserMessages } = require('../controllers/contactController'); // Import getAllContacts
const { protect } = require('../middleware/authmiddleware');

// POST request to submit the contact form
router.post('/', sendMessage);

// GET request to fetch all contact messages
router.get('/messages', protect, getAllContacts);
router.put("/messages/:id", protect , replyToMessage);
router.get("/messages/user", protect, getUserMessages)

module.exports = router;