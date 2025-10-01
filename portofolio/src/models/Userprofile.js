const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserProfileSchema = new Schema({
  name: { type: String, required: true },
  headline: String,
  bio: String,
  avatarUrl: String,
  contactEmail: String,
  location: String,
  socialLinks: { type: Map, of: String },
}, { timestamps: true });

module.exports = mongoose.model('UserProfile', UserProfileSchema);
