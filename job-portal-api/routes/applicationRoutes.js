const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getApplicationsByJob } = require('../controllers/applicationController');
const { applyToJob } = require('../controllers/applicationController');

router.get('/', protect, getAllApplications); 
router.get('/job/:jobId', protect, getApplicationsByJob);
router.post('/apply/:jobId', protect, applyToJob);
router.get('/my', protect, getMyApplications);
router.get('/job/:jobId', protect, getApplicationsForJob);
router.delete('/:applicationId', protect, deleteApplication);
router.get('/user', protect, getApplicationsByUser);



module.exports = router;
