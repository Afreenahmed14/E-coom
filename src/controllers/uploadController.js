const cloudinary = require('cloudinary').v2;
const CandidateProfile = require('../models/CandidateProfile');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadProfileImage = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const file = req.files[0];
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: 'hourlyrecruit/profiles' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      ).end(file.buffer);
    });

    const profile = await CandidateProfile.findOne({ user: req.user._id });
    if (!profile) {
      return res.status(404).json({ message: 'Candidate profile not found' });
    }

    profile.profileImage = result.secure_url;
    await profile.save();

    res.status(200).json({
      message: 'Profile image uploaded successfully',
      profileImage: profile.profileImage,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const uploadResume = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const file = req.files[0];
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: 'hourlyrecruit/resumes', resource_type: 'raw' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      ).end(file.buffer);
    });

    const profile = await CandidateProfile.findOne({ user: req.user._id });
    if (!profile) {
      return res.status(404).json({ message: 'Candidate profile not found' });
    }

    profile.resume = result.secure_url;
    await profile.save();

    res.status(200).json({
      message: 'Resume uploaded successfully',
      resume: profile.resume,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { uploadProfileImage, uploadResume };