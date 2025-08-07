const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  employer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: { type: String, required: true },
  description: String,
  website: String,
  industry: String,
  location: String,
}, { timestamps: true });

module.exports = mongoose.model('Company', companySchema);
