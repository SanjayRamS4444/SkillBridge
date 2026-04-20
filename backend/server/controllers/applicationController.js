const Application = require('../models/Application');
const Internship = require('../models/Internship');
const User = require('../models/User');

exports.apply = async (req, res) => {
  try {
    const exists = await Application.findOne({ student: req.user._id, internship: req.params.id });
    if (exists) return res.status(400).json({ message: 'Already applied' });
    const app = await Application.create({
      student: req.user._id,
      internship: req.params.id,
      coverLetter: req.body.coverLetter,
    });
    res.status(201).json(app);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ student: req.user._id })
      .populate('internship', 'title company location stipend duration');
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getInternshipApplications = async (req, res) => {
  try {
    const internship = await Internship.findOne({ _id: req.params.id, mentor: req.user._id });
    if (!internship) return res.status(403).json({ message: 'Unauthorized' });
    const apps = await Application.find({ internship: req.params.id })
      .populate('student', 'name email skills education bio avatar githubUrl');
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status, feedback, rating, interviewDate } = req.body;
    const app = await Application.findById(req.params.id).populate('internship');
    if (!app) return res.status(404).json({ message: 'Not found' });
    if (app.internship.mentor.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Unauthorized' });
    Object.assign(app, { status, feedback, rating, interviewDate });
    await app.save();

    if (rating) {
      const mentor = await User.findById(req.user._id);
      const student = await User.findById(app.student);
      mentor.totalRatings += 1;
      mentor.rating = ((mentor.rating * (mentor.totalRatings - 1)) + rating) / mentor.totalRatings;
      if (status === 'accepted') {
        student.points = (student.points || 0) + 50;
        student.badges.push({ name: 'Internship Accepted', earnedAt: new Date() });
      }
      await Promise.all([mentor.save(), student.save()]);
    }
    res.json(app);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
