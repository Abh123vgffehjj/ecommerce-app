/**
 * Database seeder script.
 * Usage:
 *   npm run seed            -> populate database with sample users & products
 *   npm run seed:destroy    -> wipe all data
 */
require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const products = require('./products');

const users = [
  { name: 'Admin User', email: 'admin@shopease.com', password: 'admin123', role: 'admin' },
  { name: 'John Doe', email: 'john@example.com', password: 'user1234', role: 'user' },
  { name: 'Jane Smith', email: 'jane@example.com', password: 'user1234', role: 'user' },
];

const importData = async () => {
  try {
    await connectDB();

    await Order.deleteMany();
    await Cart.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const createdUsers = await User.create(users);
    const adminUser = createdUsers.find((u) => u.role === 'admin')._id;

    const sampleProducts = products.map((p) => ({ ...p, createdBy: adminUser }));
    await Product.insertMany(sampleProducts);

    console.log('Data imported successfully!');
    console.log('-----------------------------------');
    console.log('Admin login: admin@shopease.com / admin123');
    console.log('User login:  john@example.com / user1234');
    console.log('-----------------------------------');
    process.exit();
  } catch (error) {
    console.error(`Error seeding data: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();

    await Order.deleteMany();
    await Cart.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log('Data destroyed successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error destroying data: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
