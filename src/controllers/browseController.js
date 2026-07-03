const CandidateProfile = require('../models/CandidateProfile');

// @desc Get all candidates with search and filter
// @route GET /api/browse/candidates
// @access Public
const browseCandidates = async (req, res) => {
  try {
    const { technology, minRate, maxRate, availability } = req.query;

    let filter = {};

    if (technology) {
      filter.technologies = { $in: [technology] };
    }

    if (minRate || maxRate) {
      filter.perHourRate = {};
      if (minRate) filter.perHourRate.$gte = Number(minRate);
      if (maxRate) filter.perHourRate.$lte = Number(maxRate);
    }

    if (availability) {
      filter.availability = { $gte: Number(availability) };
    }

    const candidates = await CandidateProfile.find(filter).populate(
      'user',
      'name email'
    );

    res.status(200).json(candidates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { browseCandidates };