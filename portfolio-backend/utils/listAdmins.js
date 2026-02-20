const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Admin = require('../models/adminModel');

dotenv.config();

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio-db';

mongoose.connect(uri)
  .then(async () => {
    const admins = await Admin.find().select('-password');
    console.log('Admins in database:');
    console.log(admins);
    process.exit(0);
  })
  .catch(err => {
    console.error('Error connecting to MongoDB:', err);
    process.exit(1);
  });
