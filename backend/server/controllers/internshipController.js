const Internship = require('../models/Internship');
const Application = require('../models/Application');

exports.getAll = async (req, res) => {
  try {
    const { skill, search } = req.query;
    let query = { isActive: true };
    if (skill) query.requiredSkills = { $in: [skill] };
    if (search) query.title = { $regex: search, $options: 'i' };
    const internships = await Internship.find(query).populate('mentor', 'name company avatar');
    res.json(internships);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id).populate('mentor', 'name company avatar designation');
    if (!internship) return res.status(404).json({ message: 'Not found' });
    res.json(internship);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const internship = await Internship.create({ ...req.body, mentor: req.user._id });
    res.status(201).json(internship);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const internship = await Internship.findOneAndUpdate(
      { _id: req.params.id, mentor: req.user._id },
      req.body, { new: true }
    );
    if (!internship) return res.status(404).json({ message: 'Not found or unauthorized' });
    res.json(internship);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    await Internship.findOneAndDelete({ _id: req.params.id, mentor: req.user._id });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMentorInternships = async (req, res) => {
  try {
    const internships = await Internship.find({ mentor: req.user._id });
    res.json(internships);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getRecommended = async (req, res) => {
  try {
    const student = req.user;
    const all = await Internship.find({ isActive: true }).populate('mentor', 'name company');
    const scored = all.map(i => {
      const skillMatch = i.requiredSkills.filter(s => student.skills?.includes(s)).length;
      const interestMatch = i.requiredSkills.filter(s => student.interests?.includes(s)).length;
      const score = (skillMatch * 0.7) + (interestMatch * 0.3);
      return { ...i.toObject(), matchScore: score };
    }).sort((a, b) => b.matchScore - a.matchScore);
    res.json(scored.slice(0, 10));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
