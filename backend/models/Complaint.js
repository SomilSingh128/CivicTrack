const mongoose = require('mongoose');

const timelineEventSchema = new mongoose.Schema(
  {
    stage: {
      type: String,
      enum: [
        'Complaint Submitted',
        'Complaint Verified',
        'Assigned to Department',
        'Officer Assigned',
        'Work In Progress',
        'Resolved',
        'Citizen Verification',
        'Rejected'
      ],
      required: true
    },
    note: { type: String, default: '' },
    date: { type: Date, default: Date.now }
  },
  { _id: false }
);

const complaintSchema = new mongoose.Schema(
  {
    complaintId: { type: String, required: true, unique: true },
    citizen: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    category: { type: String, required: true },
    subCategory: { type: String, default: '' },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },

    images: [{ url: String, publicId: String }],

    address: { type: String, required: true },
    latitude: { type: Number },
    longitude: { type: Number },

    priority: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
    status: {
      type: String,
      enum: ['Pending', 'Verified', 'Assigned', 'In Progress', 'Resolved', 'Rejected'],
      default: 'Pending'
    },

    department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', default: null },
    officer: { type: mongoose.Schema.Types.ObjectId, ref: 'Officer', default: null },

    internalNotes: [
      {
        note: String,
        addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        date: { type: Date, default: Date.now }
      }
    ],

    rejectionReason: { type: String, default: '' },

    timeline: { type: [timelineEventSchema], default: [] },

    feedbackGiven: { type: Boolean, default: false }
  },
  { timestamps: true }
);

complaintSchema.index({ category: 1, status: 1, priority: 1 });
complaintSchema.index({ citizen: 1 });

module.exports = mongoose.model('Complaint', complaintSchema);
