const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = asyncHandler(async (req, res) => {
  const user = req.user;

  if (user) {
    // Basic fields
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.phone = req.body.phone || user.phone;
    user.skills = req.body.skills || user.skills;
    user.resume = req.body.resume || user.resume;

    // ✅ Nested education update
    user.education = {
      college: req.body.education?.college || user.education?.college || '',
      subject: req.body.education?.subject || user.education?.subject || '',
      achievements: req.body.education?.achievements || user.education?.achievements || '',
      year: req.body.education?.year || user.education?.year || ''
    };

    // ✅ Nested experience update
    user.experience = {
      company: req.body.experience?.company || user.experience?.company || '',
      position: req.body.experience?.position || user.experience?.position || '',
      achievements: req.body.experience?.achievements || user.experience?.achievements || '',
      year: req.body.experience?.year || user.experience?.year || ''
    };

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
      skills: updatedUser.skills,
      resume: updatedUser.resume,
      education: updatedUser.education,
      experience: updatedUser.experience
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Get own profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(200).json(user);
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Private
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(200).json(user);
  } catch (error) {
    console.error('Error fetching user by ID:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete user by admin
// @route   DELETE /api/users/:id
// @access  Private/Admin
const deleteUserByAdmin = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(200).json({ message: 'User profile deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json(users);
  } catch (error) {
    console.error('Error retrieving users:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

console.log('✅ userController loaded');

module.exports = {
  updateUserProfile,
  getUserProfile,
  getUserById,
  deleteUserByAdmin,
  getAllUsers,
};

console.log('🔍 Exported functions:', {
  updateUserProfile,
  getUserProfile,
  getUserById,
  deleteUserByAdmin,
  getAllUsers,
});