const Media = require('../models/Media');

exports.uploadMedia = async (req, res) => {
  // multer middleware sets req.file
  if (!req.file) return res.status(400).json({ message: 'No file' });
  const media = new Media({
    ownerId: req.body.ownerId,
    ownerModel: req.body.ownerModel,
    type: req.file.mimetype,
    url: `/${req.file.path}`,
    altText: req.body.altText || ''
  });
  await media.save();
  res.status(201).json(media);
};

exports.listMedia = async (req, res) => {
  const filter = {};
  if (req.query.ownerId) filter.ownerId = req.query.ownerId;
  const list = await Media.find(filter).sort({ createdAt: -1 });
  res.json(list);
};

exports.deleteMedia = async (req, res) => {
  await Media.findByIdAndDelete(req.params.id);
  res.json({ success: true });
};
