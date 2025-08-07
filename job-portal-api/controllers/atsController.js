const Application = require('../models/applicationModel');
const Job = require('../models/jobModel');

const getApplicationsForJob = async (req, res) => {
  try {
    const employerId = req.user.id;
    const jobId = req.params.jobId;

    // Ensure the job belongs to the employer
    const job = await Job.findOne({ _id: jobId, employer: employerId });

    if (!job) {
      return res.status(403).json({ message: 'Not authorized to view applications for this job' });
    }

    const applications = await Application.find({ job: jobId }).populate('employee', 'name email');

    res.status(200).json({
      message: 'Applications fetched successfully',
      data: applications,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch applications', error: error.message });
  }
};


const updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;
    const employerId = req.user.id;

    const application = await Application.findById(applicationId).populate('job');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Ensure the logged-in employer owns the job
    if (application.job.employer.toString() !== employerId) {
      return res.status(403).json({ message: 'Not authorized to update this application' });
    }

    application.status = status;
    await application.save();

    res.status(200).json({
      message: 'Application status updated successfully',
      data: application,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update application status', error: error.message });
  }
};


const scheduleInterview = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { interviewDate } = req.body; // Should be an ISO date string

    const employerId = req.user.id;

    const application = await Application.findById(applicationId).populate('job');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if the job belongs to the logged-in employer
    if (application.job.employer.toString() !== employerId) {
      return res.status(403).json({ message: 'Not authorized to schedule this interview' });
    }

    application.status = 'Interview Scheduled';
    application.interviewDate = interviewDate;
    await application.save();

    res.status(200).json({
      message: 'Interview scheduled successfully',
      data: application,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to schedule interview', error: error.message });
  }
};

const getApplicationsByJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const employerId = req.user.id;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.employer.toString() !== employerId) {
      return res.status(403).json({ message: 'Not authorized to view applications for this job' });
    }

    const applications = await Application.find({ job: jobId })
      .populate('employee', 'name email skills expectedSalary');

    res.status(200).json({
      message: 'Applications fetched successfully',
      data: applications,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch applications', error: error.message });
  }
};
