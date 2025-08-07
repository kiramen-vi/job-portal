const express = require('express');
const router = express.Router();
const {
  registerAsMentor,
  getAllMentors,
  sendRequest,
  getMentorshipRequests,
  updateRequestStatus
} = require('../controllers/mentorshipController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', protect, registerAsMentor);
router.get('/', protect, getAllMentors);
router.post('/request', protect, sendRequest);
router.get('/requests', protect, getMentorshipRequests);
router.put('/requests/:requestId/status', protect, updateRequestStatus);

module.exports = router;
