
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ProjectSchema = new Schema({
  profileId: { type: Schema.Types.ObjectId, ref: 'UserProfile', required: true },
  title: { type: String, required: true },
  description: String,
  startDate: Date,
  endDate: Date,
  techStack: [String],
  liveUrl: String,
  repoUrl: String,
  coverImageUrl: String,
  tags: [String]
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
