const CandidateProfile = require('../models/CandidateProfile');

// @desc Create candidate profile
// @route POST /api/candidate/profile
// @access Private (candidate only)
const createProfile = async (req, res) => {
  try {
    const { designation, experience, technologies, perHourRate, availability, bio } = req.body;

    // Check if profile already exists for this user
    const existingProfile = await CandidateProfile.findOne({ user: req.user._id });
    if (existingProfile) {
      return res.status(400).json({ message: 'Profile already exists' });
    }

    const profile = await CandidateProfile.create({
      user: req.user._id,
      designation,
      experience,
      technologies,
      perHourRate,
      availability,
      bio,
    });

    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get my profile
// @route GET /api/candidate/profile
// @access Private (candidate only)
const getMyProfile = async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ user: req.user._id }).populate('user', 'name email');

    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update my profile
// @route PUT /api/candidate/profile
// @access Private (candidate only)
const updateProfile = async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ user: req.user._id });

    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    const { designation, experience, technologies, perHourRate, availability, bio } = req.body;

    profile.designation = designation || profile.designation;
    profile.experience = experience || profile.experience;
    profile.technologies = technologies || profile.technologies;
    profile.perHourRate = perHourRate || profile.perHourRate;
    profile.availability = availability || profile.availability;
    profile.bio = bio || profile.bio;

    const updatedProfile = await profile.save();

    res.status(200).json(updatedProfile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete my profile
// @route DELETE /api/candidate/profile
// @access Private (candidate only)
const deleteProfile = async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ user: req.user._id });

    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    await profile.deleteOne();

    res.status(200).json({ message: 'Profile deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createProfile, getMyProfile, updateProfile, deleteProfile };