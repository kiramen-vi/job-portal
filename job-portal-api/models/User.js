const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ["jobseeker", "employer", "admin"],
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    unique: true,
    required: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },

  // ✅ Editable Profile Fields
  phone: {
    type: String,
    default: ''
  },
  skills: {
    type: String,
    default: ''
  },
  resume: {
    type: String,
    default: ''
  },

  education: {
    college: { type: String, default: '' },
    subject: { type: String, default: '' },
    achievements: { type: String, default: '' },
    year: { type: String, default: '' }
  },

  experience: {
    company: { type: String, default: '' },
    position: { type: String, default: '' },
    achievements: { type: String, default: '' },
    year: { type: String, default: '' }
  },

  // ✅ OTP Reset Fields
  resetOTP: {
    type: String
  },
  resetOTPExpiry: {
    type: Date
  },

  // ✅ Subscription Details
  subscription: {
    planId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'SubscriptionPlan',
      default: null
    },
    startDate: {
      type: Date
    },
    endDate: {
      type: Date
    },
    isActive: {
      type: Boolean,
      default: false
    }
  }
});

module.exports = mongoose.model("User", userSchema);