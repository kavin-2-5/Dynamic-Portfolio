const mongoose = require('mongoose');

const socialLinksSchema = new mongoose.Schema({
  github: { type: String },
  linkedin: { type: String },
  twitter: { type: String },
  website: { type: String }
}, { _id: false });

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String, required: true },
  bio: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  location: { type: String },
  socialLinks: { type: socialLinksSchema, default: {} },
  resume: { type: String }
}, { timestamps: true });

// Only allow one profile document in the collection
profileSchema.statics.findOrCreate = async function(profileData) {
  const profile = await this.findOne();
  if (profile) {
    return profile;
  }
  return this.create(profileData);
};

const Profile = mongoose.model('Profile', profileSchema);

module.exports = Profile;

