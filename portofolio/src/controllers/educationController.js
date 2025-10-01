const Education = require('../models/Education');

exports.listEducation = async (req, res) => {
  const list = await Education.find({ profileId: req.query.profileId }).sort({ startDate: -1 });
  res.json(list);
};

exports.createEducation = async (req, res) => {
  const edu = new Education(req.body);
  await edu.save();
  res.status(201).json(edu);
};

exports.getEducation = async (req, res) => {
  const edu = await Education.findById(req.params.id);
  res.json(edu);
};

exports.updateEducation = async (req, res) => {
  const edu = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(edu);
};

exports.deleteEducation = async (req, res) => {
  await Education.findByIdAndDelete(req.params.id);
  res.json({ success: true });
};
