const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  role: { type: String, enum: ['student', 'mentor', 'admin'], default: 'student' },
  avatar: { type: String, default: '' },
  isVerified: { type: Boolean, default: false },
  isApproved: { type: Boolean, default: false },

  // Student fields
  education: { type: String },
  skills: [{ type: String }],
  interests: [{ type: String }],
  resumeUrl: { type: String },
  githubUrl: { type: String },
  linkedinUrl: { type: String },
  bio: { type: String },
  badges: [{ name: String, earnedAt: Date }],
  points: { type: Number, default: 0 },

  // Mentor/Company fields
  company: { type: String },
  designation: { type: String },
  expertise: [{ type: String }],
  rating: { type: Number, default: 0 },
  totalRatings: { type: Number, default: 0 },
}, { timestamps: true });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.matchPassword = async function (entered) {
  return await bcrypt.compare(entered, this.password);
};

module.exports = mongoose.model('User', userSchema);
