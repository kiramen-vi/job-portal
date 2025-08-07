const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const {
  updateUserProfile,
  getUserProfile,
  getUserById,
  deleteUserByAdmin,
  getAllUsers,
} = require('../controllers/userController');

router.put('/profile', protect, updateUserProfile); // ✅ Uncommented
router.get('/profile', protect, getUserProfile);
router.get('/:id', protect, getUserById);
router.delete('/:id', protect, adminOnly, deleteUserByAdmin);
router.get('/', protect, adminOnly, getAllUsers);

module.exports = router;