const express = require('express');
const router = express.Router();
const { createCompanyProfile } = require('../controllers/companyController');
const { protect, employerOnly } = require('../middleware/authMiddleware');

router.post('/', protect, employerOnly, createCompanyProfile);
router.get('/:employerId', getCompanyProfile);
router.put('/:employerId', protect, updateCompanyProfile);
router.delete('/:employerId', protect, deleteCompanyProfile);




module.exports = router;
