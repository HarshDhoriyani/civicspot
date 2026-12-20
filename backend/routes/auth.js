const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const {
  loginLimiter,
  registrationLimiter,
  adminRegistrationLimiter
} = require('../middleware/rateLimiters');
const User = require('../models/User');
const {
  register,
  registerAdmin,
  getAdminRegistrationStatus,
  login,
  getMe,
  updateProfile,
  changePassword
} = require('../controllers/authController');

const adminRegistrationAccess = async (req, res, next) => {
  const adminExists = await User.exists({ role: 'admin' });
  if (!adminExists) return next();

  return protect(req, res, () => admin(req, res, next));
};

// Public routes
router.post('/register', registrationLimiter, register);
router.post('/login', loginLimiter, login);
router.get('/admin/registration-status', getAdminRegistrationStatus);
router.post('/admin/register', adminRegistrationLimiter, adminRegistrationAccess, registerAdmin);

// Protected routes
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);

module.exports = router;