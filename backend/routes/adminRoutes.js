const express = require('express');
const router = express.Router();
const {
  getAllComplaints,
  getAdminStats,
  getAnalytics,
  getMapData,
  updateStatus,
  assignComplaint,
  updatePriority,
  addInternalNote,
  rejectComplaint,
  resolveComplaint
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/complaints', getAllComplaints);
router.get('/stats', getAdminStats);
router.get('/analytics', getAnalytics);
router.get('/map-data', getMapData);

router.put('/complaints/:id/status', updateStatus);
router.put('/complaints/:id/assign', assignComplaint);
router.put('/complaints/:id/priority', updatePriority);
router.post('/complaints/:id/notes', addInternalNote);
router.put('/complaints/:id/reject', rejectComplaint);
router.put('/complaints/:id/resolve', resolveComplaint);

module.exports = router;
