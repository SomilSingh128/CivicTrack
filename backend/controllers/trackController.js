const Complaint = require('../models/Complaint');

// @desc    Public complaint tracking by complaint ID (no login required)
// @route   GET /api/track/:complaintId
const trackComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.findOne({ complaintId: req.params.complaintId })
      .populate('citizen', 'name')
      .populate('department', 'name')
      .populate('officer', 'name phone');

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'No complaint found with this ID. Please check and try again.' });
    }

    res.json({ success: true, complaint });
  } catch (err) {
    next(err);
  }
};

module.exports = { trackComplaint };
