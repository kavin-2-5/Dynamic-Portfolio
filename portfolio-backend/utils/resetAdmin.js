const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const Admin = require('../models/adminModel');

dotenv.config();

const resetAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio-db');
    console.log('MongoDB connected');
    // Use environment variables when provided, otherwise fallback to defaults
    const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'Kavin';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Kavin@123';
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'kavin0133@gmail.com';
    const ADMIN_NAME = process.env.ADMIN_NAME || 'Kavinkumar S';

    // Find existing admin by username
    let admin = await Admin.findOne({ username: ADMIN_USERNAME });

    if (!admin) {
      console.log('Admin not found, creating new one...');
      admin = new Admin({
        username: ADMIN_USERNAME,
        password: ADMIN_PASSWORD,  // Will be hashed by pre-save hook
        email: ADMIN_EMAIL,
        name: ADMIN_NAME
      });
    } else {
      console.log('Admin found, resetting password...');
      // Directly set the password (the pre-save hook will hash it)
      admin.password = ADMIN_PASSWORD;
      admin.email = ADMIN_EMAIL;
      admin.name = ADMIN_NAME;
    }

    await admin.save();
    console.log('✅ Admin saved successfully');
    console.log('Username:', admin.username);
    console.log('Email:', admin.email);
    console.log('Password: Kavin@123 (change this after first login)');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

resetAdmin();
