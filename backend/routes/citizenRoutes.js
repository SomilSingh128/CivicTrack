const express = require('express');
const router = express.Router();
const { getCitizens, getCitizenComplaints, toggleCitizenStatus } = require('../controllers/citizenController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/', getCitizens);
router.get('/:id/complaints', getCitizenComplaints);
router.put('/:id/toggle-status', toggleCitizenStatus);

module.exports = router;
