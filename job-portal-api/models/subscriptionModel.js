const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: String,
  price: {
    type: Number,
    required: true,
  },
  durationInDays: {
    type: Number,
    required: true,
  },
  targetUser: {
    type: String,
    enum: ['employee', 'employer'],
    required: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('SubscriptionPlan', subscriptionSchema);
