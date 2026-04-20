const { Assessment, AssessmentResult } = require('../models/Assessment');
const User = require('../models/User');

exports.getAll = async (req, res) => {
  try {
    const assessments = await Assessment.find().select('-questions.correct');
    res.json(assessments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const a = await Assessment.findById(req.params.id).select('-questions.correct');
    res.json(a);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const a = await Assessment.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(a);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.submit = async (req, res) => {
  try {
    const assessment = await Assessment.findById(req.params.id);
    if (!assessment) return res.status(404).json({ message: 'Not found' });
    const { answers } = req.body;
    let score = 0;
    assessment.questions.forEach((q, i) => {
      if (answers[i] === q.correct) score++;
    });
    const total = assessment.questions.length;
    const percentage = Math.round((score / total) * 100);
    const result = await AssessmentResult.create({
      student: req.user._id,
      assessment: assessment._id,
      score, total, percentage,
    });
    if (percentage >= 80) {
      await User.findByIdAndUpdate(req.user._id, {
        $push: { badges: { name: `${assessment.skillCategory} Expert`, earnedAt: new Date() } },
        $inc: { points: 30 },
      });
    } else if (percentage >= 50) {
      await User.findByIdAndUpdate(req.user._id, { $inc: { points: 10 } });
    }
    res.json({ score, total, percentage });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyResults = async (req, res) => {
  try {
    const results = await AssessmentResult.find({ student: req.user._id })
      .populate('assessment', 'title skillCategory');
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
