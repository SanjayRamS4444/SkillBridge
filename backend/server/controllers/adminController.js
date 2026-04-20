const User = require('../models/User');
const Internship = require('../models/Internship');
const Application = require('../models/Application');

exports.getStats = async (req, res) => {
  try {
    const [students, mentors, internships, applications] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'mentor' }),
      Internship.countDocuments(),
      Application.countDocuments(),
    ]);
    const accepted = await Application.countDocuments({ status: 'accepted' });
    res.json({ students, mentors, internships, applications, accepted, placementRate: applications ? Math.round((accepted / applications) * 100) : 0 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const { role } = req.query;
    const query = role ? { role } : {};
    const users = await User.find(query).select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.approveUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isApproved: true, isVerified: true }, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllInternships = async (req, res) => {
  try {
    const internships = await Internship.find().populate('mentor', 'name company');
    res.json(internships);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.toggleInternship = async (req, res) => {
  try {
    const i = await Internship.findById(req.params.id);
    i.isActive = !i.isActive;
    await i.save();
    res.json(i);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
