const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');

const {
  postJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
  searchJobs 
} = require('../controllers/jobController');

const { applyForJob } = require('../controllers/applicationController');

// Routes
router.post('/post', protect, postJob);
router.get('/search', searchJobs); // ✅ Move this up
router.get('/', getAllJobs);
router.get('/:id', getJobById);
router.put('/:id', protect, updateJob);
router.delete('/:id', protect, deleteJob);
router.post('/:id/apply', protect, applyForJob);

module.exports = router;
