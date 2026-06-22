const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Product = require('../models/Product');

/**
 * @desc    Get logged-in user's wishlist
 * @route   GET /api/wishlist
 * @access  Private
 */
const getWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('wishlist');
  res.status(200).json({ success: true, data: user.wishlist });
});

/**
 * @desc    Add a product to wishlist
 * @route   POST /api/wishlist/:productId
 * @access  Private
 */
const addToWishlist = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const user = await User.findById(req.user._id);
  if (!user.wishlist.includes(product._id)) {
    user.wishlist.push(product._id);
    await user.save();
  }

  res.status(200).json({ success: true, message: 'Added to wishlist', data: user.wishlist });
});

/**
 * @desc    Remove a product from wishlist
 * @route   DELETE /api/wishlist/:productId
 * @access  Private
 */
const removeFromWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  user.wishlist = user.wishlist.filter((id) => id.toString() !== req.params.productId);
  await user.save();

  res.status(200).json({ success: true, message: 'Removed from wishlist', data: user.wishlist });
});

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
