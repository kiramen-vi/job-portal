const Job = require("../models/Job");

// @desc    Post a new job
// @route   POST /api/jobs/post
// @access  Private
exports.postJob = async (req, res) => {
  try {
    const newJob = new Job({
      title: req.body.title,
      description: req.body.description,
      location: req.body.location,
      salaryRange: req.body.salaryRange,
      company: req.body.company,
      skillsRequired: req.body.skillsRequired,
      experienceLevel: req.body.experienceLevel,
      jobType: req.body.jobType,
      postedBy: req.user.id,
    });

    const savedJob = await newJob.save();

    res.status(201).json({
      message: "Job posted successfully",
      job: savedJob,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to post job",
      error: err.message,
    });
  }
};

// @desc    Get all job listings
// @route   GET /api/jobs
// @access  Public
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch jobs",
      error: err.message,
    });
  }
};

exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('postedBy', 'name email');
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.status(200).json(job);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ message: 'Job updated successfully', job: updatedJob });
  } catch (err) {
    res.status(500).json({ message: 'Update failed', error: err.message });
  }
};


exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    await Job.findByIdAndDelete(req.params.id); // ✅ Better than job.remove()
    res.status(200).json({ message: 'Job deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Delete failed', error: err.message });
  }
};



exports.searchJobs = async (req, res) => {
  try {
    const {
      keyword,
      location,
      jobType,
      experienceLevel,
      company,
      minSalary,
      maxSalary,
    } = req.query;

    const query = {};

    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
      ];
    }

    if (location) query.location = { $regex: location, $options: 'i' };
    if (jobType) query.jobType = jobType;
    if (experienceLevel) query.experienceLevel = experienceLevel;
    if (company) query.company = { $regex: company, $options: 'i' };
    if (minSalary || maxSalary) {
      query.salaryRange = {};
      if (minSalary) query.salaryRange.$gte = Number(minSalary);
      if (maxSalary) query.salaryRange.$lte = Number(maxSalary);
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    console.error('Error searching jobs:', error);
    res.status(500).json({ error: 'Server error' });
  }
};