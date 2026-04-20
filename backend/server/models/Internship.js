const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  company: { type: String, required: true },
  mentor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  requiredSkills: [{ type: String }],
  duration: { type: String },
  stipend: { type: String },
  location: { type: String, default: 'Remote' },
  type: { type: String, enum: ['internship', 'project'], default: 'internship' },
  isActive: { type: Boolean, default: true },
  deadline: { type: Date },
  openings: { type: Number, default: 1 },
}, { timestamps: true });

module.exports = mongoose.model('Internship', internshipSchema);
