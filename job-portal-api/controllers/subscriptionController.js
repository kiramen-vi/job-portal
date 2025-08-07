// controllers/subscriptionController.js
const asyncHandler = require('express-async-handler');
const SubscriptionPlan = require('../models/subscriptionModel');

// @desc    Create a new subscription plan
// @route   POST /api/subscriptions
// @access  Admin
const createSubscriptionPlan = asyncHandler(async (req, res) => {
  const { name, description, price, durationInDays, targetUser } = req.body;

  if (!name || !price || !durationInDays || !targetUser) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }

  const newPlan = await SubscriptionPlan.create({
    name,
    description,
    price,
    durationInDays,
    targetUser,
  });

  res.status(201).json({
    success: true,
    data: newPlan,
  });
});

// @desc    Get all subscription plans
// @route   GET /api/subscriptions
// @access  Public
const getAllSubscriptionPlans = asyncHandler(async (req, res) => {
  const plans = await SubscriptionPlan.find({});
  res.status(200).json(plans);
});

const subscribeToPlan = asyncHandler(async (req, res) => {
  const { planId } = req.body;

  if (!planId) {
    res.status(400);
    throw new Error('Subscription plan ID is required');
  }

  const plan = await SubscriptionPlan.findById(planId);
  if (!plan) {
    res.status(404);
    throw new Error('Subscription plan not found');
  }

  const user = await User.findById(req.user.id);

  // Validate role
  if (user.role !== 'jobseeker') {
    res.status(403);
    throw new Error('Only job seekers can subscribe to a plan');
  }

  const startDate = new Date();
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + plan.durationInDays);

  user.subscription = {
    planId: plan._id,
    startDate,
    endDate,
    isActive: true,
  };

  await user.save();

  res.status(200).json({
    success: true,
    message: 'Subscribed successfully',
    subscription: user.subscription,
  });
});

// ✅ Proper export
module.exports = {
  createSubscriptionPlan,
  getAllSubscriptionPlans,
   subscribeToPlan,
};
