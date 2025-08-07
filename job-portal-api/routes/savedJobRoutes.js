const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  saveJob,
  getSavedJobs,
  removeSavedJob,
} = require('../controllers/savedJobController');

router.post('/', protect, saveJob);               // Save a job
router.get('/', protect, getSavedJobs);           // Get all saved jobs
router.delete('/:id', protect, removeSavedJob);   // Remove saved job by job ID

module.exports = router;
