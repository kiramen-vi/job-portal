const express = require('express');
const router = express.Router();
const { sendMessage, getMessagesWithUser } = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/messages
// @desc    Send a message
// @access  Private
router.post('/', protect, sendMessage);

// @route   GET /api/messages/:userId
// @desc    Get all messages between authenticated user and userId
// @access  Private
router.get('/:userId', protect, getMessagesWithUser);

module.exports = router;
