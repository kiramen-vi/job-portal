const express = require('express');
const router = express.Router();
const { getApplicationsForJob } = require('../controllers/atsController');
const { protect, employerOnly } = require('../middleware/authMiddleware');
const { updateApplicationStatus } = require('../controllers/atsController');
const { scheduleInterview } = require('../controllers/atsController');
const { getApplicationsByJob } = require('../controllers/atsController');


router.get('/applications/:jobId', protect, employerOnly, getApplicationsForJob);
router.put('/applications/:applicationId/status', protect, employerOnly, updateApplicationStatus);

router.put('/applications/:applicationId/interview', protect, employerOnly, scheduleInterview);
router.get('/jobs/:jobId/applications', protect, employerOnly, getApplicationsByJob);

module.exports = router;
