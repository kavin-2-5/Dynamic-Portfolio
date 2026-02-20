const Profile = require('../models/profileModel');
const { initialProfile } = require('../utils/initialData');

// Get profile
exports.getProfile = async (req, res) => {
  try {
    // Find the profile or create it with initial data if it doesn't exist
    const profile = await Profile.findOrCreate(initialProfile);
    res.status(200).json(profile);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ message: 'Error fetching profile', error: error.message });
  }
};

// Update profile
exports.updateProfile = async (req, res) => {
  try {
    const profileData = req.body;
    // Find the profile first
    let profile = await Profile.findOne();
    
    if (!profile) {
      // Create profile if it doesn't exist
      profile = await Profile.create(profileData);
    } else {
      // Update existing profile
      profile = await Profile.findOneAndUpdate({}, profileData, { 
        new: true, 
        runValidators: true 
      });
    }
    
    res.status(200).json(profile);
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: 'Error updating profile', error: error.message });
  }
};
