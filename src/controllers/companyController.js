const CompanyProfile = require('../models/CompanyProfile');

// @desc Create company profile
// @route POST /api/company/profile
// @access Private (company only)
const createCompanyProfile = async (req, res) => {
  try {
    const { companyName, website, industry, description, location } = req.body;

    const existingProfile = await CompanyProfile.findOne({ user: req.user._id });
    if (existingProfile) {
      return res.status(400).json({ message: 'Company profile already exists' });
    }

    const profile = await CompanyProfile.create({
      user: req.user._id,
      companyName,
      website,
      industry,
      description,
      location,
    });

    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get my company profile
// @route GET /api/company/profile
// @access Private (company only)
const getCompanyProfile = async (req, res) => {
  try {
    const profile = await CompanyProfile.findOne({ user: req.user._id }).populate('user', 'name email');

    if (!profile) {
      return res.status(404).json({ message: 'Company profile not found' });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update company profile
// @route PUT /api/company/profile
// @access Private (company only)
const updateCompanyProfile = async (req, res) => {
  try {
    const profile = await CompanyProfile.findOne({ user: req.user._id });

    if (!profile) {
      return res.status(404).json({ message: 'Company profile not found' });
    }

    const { companyName, website, industry, description, location } = req.body;

    profile.companyName = companyName || profile.companyName;
    profile.website = website || profile.website;
    profile.industry = industry || profile.industry;
    profile.description = description || profile.description;
    profile.location = location || profile.location;

    const updatedProfile = await profile.save();

    res.status(200).json(updatedProfile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete company profile
// @route DELETE /api/company/profile
// @access Private (company only)
const deleteCompanyProfile = async (req, res) => {
  try {
    const profile = await CompanyProfile.findOne({ user: req.user._id });

    if (!profile) {
      return res.status(404).json({ message: 'Company profile not found' });
    }

    await profile.deleteOne();

    res.status(200).json({ message: 'Company profile deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createCompanyProfile,
  getCompanyProfile,
  updateCompanyProfile,
  deleteCompanyProfile,
};