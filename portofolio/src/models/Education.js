const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const EducationSchema = new Schema({
  profileId: { type: Schema.Types.ObjectId, ref: 'UserProfile', required: true },
  institution: String,
  degree: String,
  field: String,
  startDate: Date,
  endDate: Date,
  notes: String,
}, { timestamps: true });

module.exports = mongoose.model('Education', EducationSchema);