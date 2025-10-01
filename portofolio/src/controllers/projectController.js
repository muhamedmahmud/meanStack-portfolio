const Project = require('../models/Project');

exports.listProjects = async (req, res) => {
  const filter = {};
  if (req.query.profileId) filter.profileId = req.query.profileId;
  if (req.query.tag) filter.tags = req.query.tag;
  const list = await Project.find(filter).sort({ createdAt: -1 });
  res.json(list);
};

exports.createProject = async (req, res) => {
  const project = new Project(req.body);
  await project.save();
  res.status(201).json(project);
};

exports.getProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  res.json(project);
};

exports.updateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(project);
};

exports.deleteProject = async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ success: true });
};
