const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const ApiFeatures = require('../utils/apiFeatures');
const logAdminAction = require('../utils/auditLogger');

/**
 * @desc    Get all users (admin only)
 * @route   GET /api/users
 * @access  Private/Admin
 */
const getUsers = asyncHandler(async (req, res) => {
  const features = new ApiFeatures(User.find(), req.query)
    .search(['name', 'email'])
    .filter()
    .sort()
    .paginate();

  const users = await features.query;
  const total = await User.countDocuments();

  res.status(200).json({
    success: true,
    count: users.length,
    total,
    page: features.pagination.page,
    pages: Math.ceil(total / features.pagination.limit),
    data: users,
  });
});

/**
 * @desc    Get single user by id
 * @route   GET /api/users/:id
 * @access  Private/Admin
 */
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  res.status(200).json({ success: true, data: user });
});

/**
 * @desc    Update a user's role or active status
 * @route   PUT /api/users/:id
 * @access  Private/Admin
 */
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (req.body.role) user.role = req.body.role;
  if (req.body.isActive !== undefined) user.isActive = req.body.isActive;

  const updated = await user.save();

  await logAdminAction({
    adminId: req.user._id,
    action: 'UPDATE_USER',
    targetType: 'User',
    targetId: user._id,
    details: req.body,
  });

  res.status(200).json({ success: true, data: updated });
});

/**
 * @desc    Delete a user
 * @route   DELETE /api/users/:id
 * @access  Private/Admin
 */
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  await user.deleteOne();

  await logAdminAction({
    adminId: req.user._id,
    action: 'DELETE_USER',
    targetType: 'User',
    targetId: user._id,
    details: { email: user.email },
  });

  res.status(200).json({ success: true, message: 'User removed' });
});

module.exports = { getUsers, getUserById, updateUser, deleteUser };
