const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('../models/projectModel');
const Skill = require('../models/skillModel');
const Profile = require('../models/profileModel');
const { initialProjects, initialSkills, initialProfile } = require('./initialData');

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio-db')
  .then(() => console.log('MongoDB connected for seeding'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Seed database function
const seedDatabase = async () => {
  try {
    // Clear existing data
    await Promise.all([
      Project.deleteMany({}),
      Skill.deleteMany({}),
      Profile.deleteMany({})
    ]);
    
    console.log('Existing data cleared');
    
    // Insert initial data
    await Promise.all([
      Project.insertMany(initialProjects),
      Skill.insertMany(initialSkills),
      Profile.create(initialProfile)
    ]);
    
    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();
