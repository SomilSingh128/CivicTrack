const express = require('express');
const router = express.Router();
const { trackComplaint } = require('../controllers/trackController');

router.get('/:complaintId', trackComplaint);

module.exports = router;
