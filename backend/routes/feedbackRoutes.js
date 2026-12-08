const express = require('express');
const router = express.Router();
const { submitFeedback, getFeedbackForComplaint } = require('../controllers/feedbackController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.post('/', submitFeedback);
router.get('/:complaintId', getFeedbackForComplaint);

module.exports = router;
