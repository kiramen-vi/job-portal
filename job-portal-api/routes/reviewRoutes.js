const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  createCompanyReview,
  getCompanyReviews,
  deleteCompanyReview,
} = require('../controllers/reviewController');

router.post('/:companyId', protect, createCompanyReview);
router.get('/:companyId', getCompanyReviews);
router.delete('/:id', protect, deleteReview);



module.exports = router;
