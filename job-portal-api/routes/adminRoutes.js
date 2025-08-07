const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');
const {
  getAllUsers,
  getUserById,
  deleteUserByAdmin,
} = require('../controllers/adminController');

// Get all users
router.get('/users', protect, admin, getAllUsers);

// Get single user by ID
router.get('/users/:id', protect, admin, getUserById);

// Delete user by ID
router.delete('/users/:id', protect, admin, deleteUserByAdmin);

module.exports = router;
