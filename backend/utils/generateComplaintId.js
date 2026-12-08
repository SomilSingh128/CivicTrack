const Complaint = require('../models/Complaint');

// Generates IDs like SC-2026-000123
const generateComplaintId = async () => {
  const year = new Date().getFullYear();
  const count = await Complaint.countDocuments({
    complaintId: { $regex: `^SC-${year}-` }
  });
  const next = String(count + 1).padStart(6, '0');
  return `SC-${year}-${next}`;
};

module.exports = generateComplaintId;
