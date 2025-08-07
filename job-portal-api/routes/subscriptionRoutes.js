const express = require('express');
const router = express.Router();
const {
  createSubscriptionPlan,
  getAllSubscriptionPlans,
  subscribeToPlan
} = require('../controllers/subscriptionController'); // ✅ make sure subscribeToPlan is imported

const { protect, adminOnly } = require('../middleware/authMiddleware');

// POST /api/subscriptions - Admin creates subscription plan
router.post('/', protect, adminOnly, createSubscriptionPlan);

// GET /api/subscriptions - Public fetch
router.get('/', getAllSubscriptionPlans);

// POST /api/subscriptions/subscribe - Job seeker subscribes to a plan
router.post('/subscribe', protect, subscribeToPlan);

module.exports = router;
