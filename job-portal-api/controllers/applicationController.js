const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');

// ✅ Apply for a job
exports.applyForJob = async (req, res) => {
  try {
    const { id: jobId } = req.params;
    const userId = req.user._id;

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const alreadyApplied = await Application.findOne({ job: jobId, user: userId });
    if (alreadyApplied) {
      return res.status(400).json({ message: 'You have already applied to this job' });
    }

    const application = new Application({ job: jobId, user: userId });
    await application.save();

    res.status(201).json({ message: 'Applied to job successfully', application });
  } catch (error) {
    console.error('Error applying for job:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ Get all applications
exports.getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find().populate('user').populate('job');
    res.status(200).json(applications);
  } catch (error) {
    console.error('Error getting applications:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ Get applications for a specific job
exports.getApplicationsForJob = async (req, res) => {
  try {
    const jobId = req.params.jobId;
    const applications = await Application.find({ job: jobId }).populate('user');
    res.status(200).json(applications);
  } catch (error) {
    console.error('Error getting applications for job:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ Delete application by ID
exports.deleteApplication = async (req, res) => {
  try {
    const applicationId = req.params.id;
    const application = await Application.findByIdAndDelete(applicationId);
    if (!application) return res.status(404).json({ message: 'Application not found' });

    res.status(200).json({ message: 'Application deleted successfully' });
  } catch (error) {
    console.error('Error deleting application:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
