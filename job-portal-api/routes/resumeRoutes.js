const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const { protect } = require('../middleware/authMiddleware');
const { uploadResume } = require('../controllers/resumeController');
const { parseResume } = require('../controllers/resumeParserController');

// Multer config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/resumes/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Resume Upload Route
router.post('/upload', protect, upload.single('resume'), uploadResume);

// Resume Parse Route
router.post('/parse', protect, upload.single('resume'), parseResume);
router.get('/:userId', protect, getResumeByUserId);
router.delete('/:userId', protect, deleteResume);
router.get('/parse/:userId', protect, parseResume);
module.exports = router;
