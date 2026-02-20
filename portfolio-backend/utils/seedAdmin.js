const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Admin = require('../models/adminModel');

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio-db')
  .then(() => console.log('MongoDB connected for admin seeding'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

const seedAdmin = async () => {
  try {
    // Check if admin already exists
    const adminCount = await Admin.countDocuments();
    
    if (adminCount > 0) {
      console.log('Admin user(s) already exist. Skipping...');
      process.exit(0);
    }
    
    // Create new admin user
    // const admin = new Admin({
    //   username: 'admin',
    //   password: 'admin123', // This will be hashed automatically by the pre-save hook
    //   email: 'admin@example.com',
    //   name: 'Administrator'
    // });
    
    await admin.save();
    console.log('Admin user created successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();