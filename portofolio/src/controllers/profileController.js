const UserProfile = require("../models/Userprofile");

exports.getProfile = async (req, res) => {
  const profile = await UserProfile.findOne();
  res.json(profile);
};

exports.createOrUpdateProfile = async (req, res) => {
  const data = req.body;
  let profile = await UserProfile.findOne();
  if (!profile) profile = new UserProfile(data);
  else Object.assign(profile, data);
  await profile.save();
  res.json(profile);
};

exports.deleteProfile = async (req, res) => {
  const profile = await UserProfile.findByIdAndDelete(req.params.id);
  res.json({ success: !!profile });
};
