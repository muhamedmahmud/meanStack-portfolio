const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const MediaSchema = new Schema({
  ownerId: { type: Schema.Types.ObjectId, refPath: 'ownerModel' },
  ownerModel: { type: String, enum: ['UserProfile','Project'] },
  type: String,
  url: String,
  altText: String,
}, { timestamps: true });

module.exports = mongoose.model('Media', MediaSchema);
