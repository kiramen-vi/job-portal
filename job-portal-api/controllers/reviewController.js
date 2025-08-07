// @desc    Create a review for a company
// @route   POST /api/reviews/:companyId
// @access  Private (Employee only)
const createCompanyReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const companyId = req.params.companyId;
    const employeeId = req.user._id;

    if (!rating || !comment) {
      return res.status(400).json({ message: 'Rating and comment are required' });
    }

    // Check if company exists
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    // Check if employee already reviewed this company
    const existingReview = await Review.findOne({
      company: companyId,
      employee: employeeId,
    });

    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this company' });
    }

    const review = await Review.create({
      company: companyId,
      employee: employeeId,
      rating,
      comment,
    });

    res.status(201).json({
      message: 'Review submitted successfully',
      review,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};


const getCompanyReviews = async (req, res) => {
  try {
    const companyId = req.params.companyId;

    const reviews = await Review.find({ company: companyId })
      .populate('employee', 'name email') // optional: populate reviewer info
      .sort({ createdAt: -1 });

    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};


const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Allow only the review owner or an admin to delete
    if (review.employee.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this review' });
    }

    await review.remove();
    res.status(200).json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createCompanyReview,
  getCompanyReviews,
  deleteCompanyReview,
};
