const SavedJob = require('../models/savedJobModel');
const Job = require('../models/Job');

// @desc    Save a job
// @route   POST /api/saved-jobs
// @access  Private
exports.saveJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    const alreadySaved = await SavedJob.findOne({
      user: req.user.id,
      job: jobId,
    });

    if (alreadySaved) {
      return res.status(400).json({ message: 'Job already saved' });
    }

    const savedJob = await SavedJob.create({
      user: req.user.id,
      job: jobId,
    });

    res.status(201).json({
      message: 'Job saved successfully',
      savedJob,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Get all saved jobs for a user
// @route   GET /api/saved-jobs
// @access  Private
exports.getSavedJobs = async (req, res) => {
  try {
    const savedJobs = await SavedJob.find({ user: req.user.id }).populate('job');
    res.status(200).json({
      count: savedJobs.length,
      savedJobs,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Remove a saved job
// @route   DELETE /api/saved-jobs/:id
// @access  Private
exports.removeSavedJob = async (req, res) => {
  try {
    const savedJob = await SavedJob.findOne({
      user: req.user.id,
      job: req.params.id,
    });

    if (!savedJob) {
      return res.status(404).json({ message: 'Saved job not found' });
    }

    await savedJob.deleteOne();

    res.status(200).json({ message: 'Job removed from saved jobs' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
