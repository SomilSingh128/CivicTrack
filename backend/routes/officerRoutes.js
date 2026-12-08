const express = require('express');
const router = express.Router();
const {
  getOfficers,
  createOfficer,
  updateOfficer,
  deleteOfficer,
  getOfficerComplaints
} = require('../controllers/officerController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/', getOfficers);
router.get('/:id/complaints', getOfficerComplaints);
router.post('/', createOfficer);
router.put('/:id', updateOfficer);
router.delete('/:id', deleteOfficer);

module.exports = router;
