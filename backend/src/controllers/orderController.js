const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const sendEmail = require('../utils/sendEmail');
const logAdminAction = require('../utils/auditLogger');
const ApiFeatures = require('../utils/apiFeatures');

/**
 * @desc    Place a new order from the user's cart
 * @route   POST /api/orders
 * @access  Private
 * Body: { shippingAddress, paymentMethod }
 */
const placeOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, paymentMethod } = req.body;

  const cart = await Cart.findOne({ user: req.user._id }).populate('products.product');

  if (!cart || cart.products.length === 0) {
    res.status(400);
    throw new Error('Your cart is empty');
  }

  // Validate stock availability for every item before committing the order
  for (const item of cart.products) {
    if (!item.product || item.product.stock < item.quantity) {
      res.status(400);
      throw new Error(`Insufficient stock for "${item.product?.title || 'a product'}"`);
    }
  }

  const orderItems = cart.products.map((item) => ({
    product: item.product._id,
    title: item.product.title,
    image: item.product.image,
    quantity: item.quantity,
    price: item.price,
  }));

  const totalAmount = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalQuantity = orderItems.reduce((sum, item) => sum + item.quantity, 0);

  const order = await Order.create({
    user: req.user._id,
    products: orderItems,
    quantity: totalQuantity,
    totalAmount,
    shippingAddress,
    paymentMethod,
    orderStatus: 'Pending',
    paymentStatus: paymentMethod === 'COD' ? 'Pending' : 'Paid',
    statusHistory: [{ status: 'Pending', note: 'Order placed' }],
  });

  // Decrement stock for purchased items
  for (const item of cart.products) {
    await Product.findByIdAndUpdate(item.product._id, { $inc: { stock: -item.quantity } });
  }

  // Clear the cart after a successful order
  cart.products = [];
  await cart.save();

  // Fire-and-forget order confirmation email
  sendEmail({
    to: req.user.email,
    subject: `Order Confirmation - #${order._id}`,
    html: `<h2>Thank you for your order, ${req.user.name}!</h2>
           <p>Your order total is <strong>$${totalAmount.toFixed(2)}</strong>.</p>
           <p>We will notify you as your order status updates.</p>`,
  });

  res.status(201).json({ success: true, message: 'Order placed successfully', data: order });
});

/**
 * @desc    Get the logged-in user's order history
 * @route   GET /api/orders/my-orders
 * @access  Private
 */
const getMyOrders = asyncHandler(async (req, res) => {
  const features = new ApiFeatures(Order.find({ user: req.user._id }), req.query)
    .sort()
    .paginate();

  const orders = await features.query;
  const total = await Order.countDocuments({ user: req.user._id });

  res.status(200).json({
    success: true,
    count: orders.length,
    total,
    page: features.pagination.page,
    pages: Math.ceil(total / features.pagination.limit),
    data: orders,
  });
});

/**
 * @desc    Get a single order by id (owner or admin only)
 * @route   GET /api/orders/:id
 * @access  Private
 */
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  const isOwner = order.user._id.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.status(200).json({ success: true, data: order });
});

/**
 * @desc    Get all orders (with optional status filter & pagination)
 * @route   GET /api/orders
 * @access  Private/Admin
 */
const getAllOrders = asyncHandler(async (req, res) => {
  const features = new ApiFeatures(Order.find().populate('user', 'name email'), req.query)
    .filter()
    .sort()
    .paginate();

  const orders = await features.query;
  const total = await Order.countDocuments();

  res.status(200).json({
    success: true,
    count: orders.length,
    total,
    page: features.pagination.page,
    pages: Math.ceil(total / features.pagination.limit),
    data: orders,
  });
});

/**
 * @desc    Update an order's status (and payment status if provided)
 * @route   PUT /api/orders/:id/status
 * @access  Private/Admin
 * Body: { orderStatus, paymentStatus, note }
 */
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { orderStatus, paymentStatus, note } = req.body;

  const order = await Order.findById(req.params.id).populate('user', 'name email');
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (orderStatus) {
    order.orderStatus = orderStatus;
    order.statusHistory.push({ status: orderStatus, note });
    if (orderStatus === 'Delivered') order.deliveredAt = new Date();
  }

  if (paymentStatus) {
    order.paymentStatus = paymentStatus;
  }

  const updated = await order.save();

  await logAdminAction({
    adminId: req.user._id,
    action: 'UPDATE_ORDER_STATUS',
    targetType: 'Order',
    targetId: order._id,
    details: { orderStatus, paymentStatus },
  });

  sendEmail({
    to: order.user.email,
    subject: `Order Update - #${order._id}`,
    html: `<p>Your order status has been updated to: <strong>${order.orderStatus}</strong></p>`,
  });

  res.status(200).json({ success: true, message: 'Order status updated', data: updated });
});

module.exports = {
  placeOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
};
