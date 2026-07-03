const mongoose = require('mongoose');

const candidateProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    designation: {
      type: String,
      required: true,
    },
    experience: {
      type: Number,
      required: true,
    },
    technologies: [
      {
        type: String,
      },
    ],
    perHourRate: {
      type: Number,
      required: true,
    },
    availability: {
      type: Number,
      required: true,
    },
    profileImage: {
      type: String,
      default: '',
    },
    resume: {
      type: String,
      default: '',
    },
    bio: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CandidateProfile', candidateProfileSchema);