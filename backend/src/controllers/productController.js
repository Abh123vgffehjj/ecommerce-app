const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');
const ApiFeatures = require('../utils/apiFeatures');
const logAdminAction = require('../utils/auditLogger');
const cloudinary = require('../config/cloudinary');

/**
 * @desc    Get all products with search, category filter, price range & pagination
 * @route   GET /api/products
 * @access  Public
 * Query params: search, category, minPrice/maxPrice (via price[gte]/price[lte]), sort, page, limit
 */
const getProducts = asyncHandler(async (req, res) => {
  const total = await new ApiFeatures(Product.find(), req.query)
    .search(['title', 'description', 'category'])
    .filter()
    .query.clone()
    .countDocuments();

  const features = new ApiFeatures(Product.find(), req.query)
    .search(['title', 'description', 'category'])
    .filter()
    .sort()
    .paginate();

  const products = await features.query;

  res.status(200).json({
    success: true,
    count: products.length,
    total,
    page: features.pagination.page,
    pages: Math.ceil(total / features.pagination.limit),
    data: products,
  });
});

/**
 * @desc    Get distinct product categories (for filter dropdown)
 * @route   GET /api/products/categories
 * @access  Public
 */
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Product.distinct('category');
  res.status(200).json({ success: true, data: categories });
});

/**
 * @desc    Get single product by id
 * @route   GET /api/products/:id
 * @access  Public
 */
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('reviews.user', 'name');

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.status(200).json({ success: true, data: product });
});

/**
 * @desc    Create a new product
 * @route   POST /api/products
 * @access  Private/Admin
 */
const createProduct = asyncHandler(async (req, res) => {
  const { title, description, category, price, stock, brand, image } = req.body;

  let imageUrl = image;

  // If a file was uploaded via multipart form, push it to Cloudinary
  if (req.file) {
    const b64 = Buffer.from(req.file.buffer).toString('base64');
    const dataURI = `data:${req.file.mimetype};base64,${b64}`;
    const uploadResult = await cloudinary.uploader.upload(dataURI, {
      folder: 'ecommerce/products',
    });
    imageUrl = uploadResult.secure_url;
  }

  const product = await Product.create({
    title,
    description,
    category,
    price,
    stock,
    brand,
    image: imageUrl || undefined,
    createdBy: req.user._id,
  });

  await logAdminAction({
    adminId: req.user._id,
    action: 'CREATE_PRODUCT',
    targetType: 'Product',
    targetId: product._id,
    details: { title: product.title },
  });

  res.status(201).json({ success: true, data: product });
});

/**
 * @desc    Update an existing product
 * @route   PUT /api/products/:id
 * @access  Private/Admin
 */
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const fields = ['title', 'description', 'category', 'price', 'stock', 'brand', 'image'];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) product[field] = req.body[field];
  });

  if (req.file) {
    const b64 = Buffer.from(req.file.buffer).toString('base64');
    const dataURI = `data:${req.file.mimetype};base64,${b64}`;
    const uploadResult = await cloudinary.uploader.upload(dataURI, {
      folder: 'ecommerce/products',
    });
    product.image = uploadResult.secure_url;
  }

  const updated = await product.save();

  await logAdminAction({
    adminId: req.user._id,
    action: 'UPDATE_PRODUCT',
    targetType: 'Product',
    targetId: updated._id,
    details: req.body,
  });

  res.status(200).json({ success: true, data: updated });
});

/**
 * @desc    Delete a product
 * @route   DELETE /api/products/:id
 * @access  Private/Admin
 */
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await product.deleteOne();

  await logAdminAction({
    adminId: req.user._id,
    action: 'DELETE_PRODUCT',
    targetType: 'Product',
    targetId: product._id,
    details: { title: product.title },
  });

  res.status(200).json({ success: true, message: 'Product removed', data: { _id: product._id } });
});

/**
 * @desc    Add a review & rating to a product
 * @route   POST /api/products/:id/reviews
 * @access  Private
 */
const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const alreadyReviewed = product.reviews.find(
    (r) => r.user.toString() === req.user._id.toString()
  );

  if (alreadyReviewed) {
    res.status(400);
    throw new Error('You have already reviewed this product');
  }

  const review = {
    user: req.user._id,
    name: req.user.name,
    rating: Number(rating),
    comment,
  };

  product.reviews.push(review);
  product.numReviews = product.reviews.length;
  product.rating =
    product.reviews.reduce((acc, item) => acc + item.rating, 0) / product.reviews.length;

  await product.save();

  res.status(201).json({ success: true, message: 'Review added', data: product });
});

module.exports = {
  getProducts,
  getCategories,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
};
