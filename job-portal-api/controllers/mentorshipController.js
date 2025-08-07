const asyncHandler = require('express-async-handler');
const Mentor = require('../models/mentorModel');
const MentorshipRequest = require('../models/mentorshipRequestModel');

// Register as Mentor
exports.registerAsMentor = asyncHandler(async (req, res) => {
  const { bio, expertise } = req.body;

  const alreadyMentor = await Mentor.findOne({ user: req.user.id });
  if (alreadyMentor) {
    res.status(400);
    throw new Error('Already registered as a mentor');
  }

  const mentor = await Mentor.create({
    user: req.user.id,
    bio,
    expertise
  });

  res.status(201).json(mentor);
});

// Get All Mentors
exports.getAllMentors = asyncHandler(async (req, res) => {
  const mentors = await Mentor.find({ available: true }).populate('user', 'name email');
  res.status(200).json(mentors);
});

// Send Mentorship Request
exports.sendRequest = asyncHandler(async (req, res) => {
  const { mentorId, message } = req.body;

  const request = await MentorshipRequest.create({
    mentee: req.user.id,
    mentor: mentorId,
    message
  });

  res.status(201).json(request);
});

// Get All Requests for a Mentor
exports.getMentorshipRequests = asyncHandler(async (req, res) => {
  const mentor = await Mentor.findOne({ user: req.user.id });

  if (!mentor) {
    res.status(403);
    throw new Error('Not authorized as a mentor');
  }

  const requests = await MentorshipRequest.find({ mentor: mentor._id })
    .populate('mentee', 'name email');

  res.status(200).json(requests);
});

// Update Request Status
exports.updateRequestStatus = asyncHandler(async (req, res) => {
  const { requestId } = req.params;
  const { status } = req.body;

  const request = await MentorshipRequest.findById(requestId);
  if (!request) {
    res.status(404);
    throw new Error('Request not found');
  }

  const mentor = await Mentor.findOne({ user: req.user.id });
  if (!mentor || !request.mentor.equals(mentor._id)) {
    res.status(403);
    throw new Error('Not authorized');
  }

  request.status = status;
  await request.save();

  res.status(200).json(request);
});
