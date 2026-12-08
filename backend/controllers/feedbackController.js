const Feedback = require('../models/Feedback');
const Complaint = require('../models/Complaint');

// @desc    Submit feedback for a resolved complaint
// @route   POST /api/feedback
const submitFeedback = async (req, res, next) => {
  try {
    const { complaintId, rating, comment } = req.body;
    if (!complaintId || !rating) {
      return res.status(400).json({ success: false, message: 'Complaint and rating are required.' });
    }

    const complaint = await Complaint.findById(complaintId);
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });
    if (String(complaint.citizen) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: 'Not authorized for this complaint.' });
    }
    if (complaint.status !== 'Resolved') {
      return res.status(400).json({ success: false, message: 'Feedback can only be given after resolution.' });
    }
    if (complaint.feedbackGiven) {
      return res.status(400).json({ success: false, message: 'Feedback has already been submitted for this complaint.' });
    }

    const feedback = await Feedback.create({
      complaint: complaintId,
      citizen: req.user._id,
      rating,
      comment
    });

    complaint.feedbackGiven = true;
    await complaint.save();

    res.status(201).json({ success: true, feedback });
  } catch (err) {
    next(err);
  }
};

// @desc    Get feedback for a complaint
// @route   GET /api/feedback/:complaintId
const getFeedbackForComplaint = async (req, res, next) => {
  try {
    const feedback = await Feedback.findOne({ complaint: req.params.complaintId });
    res.json({ success: true, feedback });
  } catch (err) {
    next(err);
  }
};

module.exports = { submitFeedback, getFeedbackForComplaint };
