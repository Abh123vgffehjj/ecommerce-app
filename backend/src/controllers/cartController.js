const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

/**
 * @desc    Get the logged-in user's cart
 * @route   GET /api/cart
 * @access  Private
 */
const getCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate(
    'products.product',
    'title image price stock'
  );

  if (!cart) {
    cart = await Cart.create({ user: req.user._id, products: [] });
  }

  res.status(200).json({ success: true, data: cart });
});

/**
 * @desc    Add an item to cart (or increase quantity if it already exists)
 * @route   POST /api/cart/add
 * @access  Private
 * Body: { productId, quantity }
 */
const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (product.stock < quantity) {
    res.status(400);
    throw new Error(`Only ${product.stock} units of "${product.title}" available in stock`);
  }

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    cart = await Cart.create({ user: req.user._id, products: [] });
  }

  const existingItem = cart.products.find((p) => p.product.toString() === productId);

  if (existingItem) {
    existingItem.quantity += Number(quantity);
  } else {
    cart.products.push({ product: productId, quantity, price: product.price });
  }

  await cart.save();
  const populated = await cart.populate('products.product', 'title image price stock');

  res.status(200).json({ success: true, message: 'Item added to cart', data: populated });
});

/**
 * @desc    Update quantity of an item already in the cart
 * @route   PUT /api/cart/update
 * @access  Private
 * Body: { productId, quantity }
 */
const updateCartItem = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;

  if (quantity < 1) {
    res.status(400);
    throw new Error('Quantity must be at least 1');
  }

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  const item = cart.products.find((p) => p.product.toString() === productId);
  if (!item) {
    res.status(404);
    throw new Error('Item not found in cart');
  }

  const product = await Product.findById(productId);
  if (product && product.stock < quantity) {
    res.status(400);
    throw new Error(`Only ${product.stock} units available in stock`);
  }

  item.quantity = quantity;
  await cart.save();
  const populated = await cart.populate('products.product', 'title image price stock');

  res.status(200).json({ success: true, message: 'Cart updated', data: populated });
});

/**
 * @desc    Remove an item from the cart
 * @route   DELETE /api/cart/remove
 * @access  Private
 * Body: { productId }
 */
const removeFromCart = asyncHandler(async (req, res) => {
  const { productId } = req.body;

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  cart.products = cart.products.filter((p) => p.product.toString() !== productId);
  await cart.save();
  const populated = await cart.populate('products.product', 'title image price stock');

  res.status(200).json({ success: true, message: 'Item removed from cart', data: populated });
});

/**
 * @desc    Clear the entire cart (used after successful checkout)
 * @route   DELETE /api/cart/clear
 * @access  Private
 */
const clearCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (cart) {
    cart.products = [];
    await cart.save();
  }
  res.status(200).json({ success: true, message: 'Cart cleared', data: cart });
});

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };
