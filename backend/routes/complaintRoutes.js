const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getMyComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  getMyStats
} = require('../controllers/complaintController');
const { protect } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

router.use(protect);

router.post('/', upload.array('images', 5), createComplaint);
router.get('/', getMyComplaints);
router.get('/stats/summary', getMyStats);
router.get('/:id', getComplaintById);
router.put('/:id', updateComplaint);
router.delete('/:id', deleteComplaint);

module.exports = router;
