const mongoose = require('mongoose');

const officerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true },
    department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
    ward: { type: String, default: '' },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    assignedComplaints: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Complaint' }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Officer', officerSchema);
