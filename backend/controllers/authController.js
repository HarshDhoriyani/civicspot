const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // Create user (citizens only — admin accounts use /admin/register)
    const user = await User.create({
      name,
      email,
      password,
      phone,
      role: 'citizen'
    });

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          avatar: user.avatar
        },
        token
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error registering user',
      error: error.message
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Check if user exists (include password for comparison)
    const user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Your account has been deactivated. Contact support.'
      });
    }

    // Check password
    const isPasswordMatch = await user.comparePassword(password);
    
    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate token
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          avatar: user.avatar
        },
        token
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error logging in',
      error: error.message
    });
  }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user data',
      error: error.message
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, avatar } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Update fields
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (avatar) user.avatar = avatar;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: error.message
    });
  }
};

let bootstrapAdminIndexPromise;

const ensureBootstrapAdminIndex = async () => {
  if (!bootstrapAdminIndexPromise) {
    bootstrapAdminIndexPromise = User.collection.createIndex(
      { isBootstrapAdmin: 1 },
      { unique: true, partialFilterExpression: { isBootstrapAdmin: true } }
    );
  }

  try {
    await bootstrapAdminIndexPromise;
  } catch (error) {
    bootstrapAdminIndexPromise = null;
    throw error;
  }
};

// @desc    Get whether the initial admin account can be bootstrapped
// @route   GET /api/auth/admin/registration-status
// @access  Public
exports.getAdminRegistrationStatus = async (req, res) => {
  try {
    await ensureBootstrapAdminIndex();
    const adminExists = await User.exists({ role: 'admin' });
    res.status(200).json({
      success: true,
      data: { bootstrapAllowed: !adminExists }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error checking admin registration status',
      error: error.message
    });
  }
};

// @desc    Register government official (admin)
// @route   POST /api/auth/admin/register
// @access  Initial setup code or authenticated admin
exports.registerAdmin = async (req, res) => {
  try {
    const { name, email, password, phone, department, officialId, adminAccessCode } = req.body;
    await ensureBootstrapAdminIndex();
    const bootstrapAllowed = !(await User.exists({ role: 'admin' }));

    if (bootstrapAllowed && (!adminAccessCode || adminAccessCode !== process.env.ADMIN_ACCESS_CODE)) {
      return res.status(403).json({
        success: false,
        message: 'Invalid initial admin setup code'
      });
    }

    if (!bootstrapAllowed && req.user?.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'An existing admin account is required to register another official'
      });
    }

    if (!department || !officialId) {
      return res.status(400).json({
        success: false,
        message: 'Department and official ID are required'
      });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'An account already exists with this email'
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      phone,
      department,
      officialId,
      role: 'admin',
      isBootstrapAdmin: bootstrapAllowed
    });

    const userData = {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      department: user.department,
      officialId: user.officialId,
      avatar: user.avatar
    };
    res.status(201).json({
      success: true,
      message: bootstrapAllowed
        ? 'Initial official account registered successfully'
        : 'Official account registered successfully',
      data: {
        user: userData,
        ...(bootstrapAllowed && { token: generateToken(user._id) })
      }
    });
  } catch (error) {
    if (error.code === 11000 && error.keyPattern?.isBootstrapAdmin) {
      return res.status(409).json({
        success: false,
        message: 'The initial admin account has already been created'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error registering official account',
      error: error.message
    });
  }
};

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide current and new password'
      });
    }

    const user = await User.findById(req.user.id).select('+password');

    // Check current password
    const isMatch = await user.comparePassword(currentPassword);
    
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error changing password',
      error: error.message
    });
  }
};