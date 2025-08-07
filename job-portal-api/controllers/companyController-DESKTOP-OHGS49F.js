const Company = require('../models/companyModel');

// @desc    Create a company profile
// @route   POST /api/companies
// @access  Private (Employer only)
const createCompanyProfile = async (req, res) => {
  try {
    const { name, description, website, industry, location } = req.body;

    const company = new Company({
      employer: req.user._id,
      name,
      description,
      website,
      industry,
      location,
    });

    await company.save();
    res.status(201).json(company);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = { createCompanyProfile };


const getCompanyProfile = async (req, res) => {
  try {
    const company = await Company.findOne({ employer: req.params.employerId });

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    res.status(200).json(company);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = { getCompanyProfile };


const updateCompanyProfile = async (req, res) => {
  try {
    const employerId = req.params.employerId;

    // Only the employer should update their own company profile
    if (req.user._id.toString() !== employerId) {
      return res.status(403).json({ message: 'Unauthorized access' });
    }

    const company = await Company.findOne({ employer: employerId });

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    const updatedFields = {
      name: req.body.name || company.name,
      description: req.body.description || company.description,
      website: req.body.website || company.website,
      industry: req.body.industry || company.industry,
      location: req.body.location || company.location,
    };

    const updatedCompany = await Company.findOneAndUpdate(
      { employer: employerId },
      { $set: updatedFields },
      { new: true }
    );

    res.status(200).json(updatedCompany);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};



const deleteCompanyProfile = async (req, res) => {
  try {
    const employerId = req.params.employerId;

    // Only the employer can delete their own company
    if (req.user._id.toString() !== employerId) {
      return res.status(403).json({ message: 'Unauthorized access' });
    }

    const company = await Company.findOneAndDelete({ employer: employerId });

    if (!company) {
      return res.status(404).json({ message: 'Company profile not found' });
    }

    res.status(200).json({ message: 'Company profile deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = {
  createCompanyProfile,
  getCompanyProfile,
  updateCompanyProfile,
  deleteCompanyProfile,
};
