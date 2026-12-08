const Complaint = require('../models/Complaint');
const User = require('../models/User');
const Officer = require('../models/Officer');
const Notification = require('../models/Notification');

// @desc    Get all complaints with search/filter/sort (admin)
// @route   GET /api/admin/complaints
const getAllComplaints = async (req, res, next) => {
  try {
    const { status, category, priority, department, search, sort } = req.query;
    const query = {};

    if (status && status !== 'All') query.status = status;
    if (category && category !== 'All') query.category = category;
    if (priority && priority !== 'All') query.priority = priority;
    if (department && department !== 'All') query.department = department;
    if (search) {
      query.$or = [
        { complaintId: { $regex: search, $options: 'i' } },
        { title: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } }
      ];
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };
    if (sort === 'priority') sortOption = { priority: -1, createdAt: -1 };

    const complaints = await Complaint.find(query)
      .populate('citizen', 'name email mobile')
      .populate('department', 'name')
      .populate('officer', 'name')
      .sort(sortOption);

    res.json({ success: true, count: complaints.length, complaints });
  } catch (err) {
    next(err);
  }
};

// @desc    Admin dashboard summary stats
// @route   GET /api/admin/stats
const getAdminStats = async (req, res, next) => {
  try {
    const [total, pending, inProgress, resolved, critical] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: { $in: ['Pending', 'Verified', 'Assigned'] } }),
      Complaint.countDocuments({ status: 'In Progress' }),
      Complaint.countDocuments({ status: 'Resolved' }),
      Complaint.countDocuments({ priority: 'Critical', status: { $ne: 'Resolved' } })
    ]);

    const resolvedComplaints = await Complaint.find({ status: 'Resolved' }).select('createdAt updatedAt');
    let avgResolutionHours = 0;
    if (resolvedComplaints.length > 0) {
      const totalHours = resolvedComplaints.reduce((sum, c) => {
        return sum + (new Date(c.updatedAt) - new Date(c.createdAt)) / (1000 * 60 * 60);
      }, 0);
      avgResolutionHours = Math.round(totalHours / resolvedComplaints.length);
    }

    const totalCitizens = await User.countDocuments({ role: 'citizen' });

    res.json({
      success: true,
      stats: { total, pending, inProgress, resolved, critical, avgResolutionHours, totalCitizens }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Analytics data for charts
// @route   GET /api/admin/analytics
const getAnalytics = async (req, res, next) => {
  try {
    const byCategory = await Complaint.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const byStatus = await Complaint.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const byPriority = await Complaint.aggregate([
      { $group: { _id: '$priority', count: { $sum: 1 } } }
    ]);

    const byWard = await Complaint.aggregate([
      {
        $lookup: { from: 'users', localField: 'citizen', foreignField: '_id', as: 'citizenInfo' }
      },
      { $unwind: '$citizenInfo' },
      { $group: { _id: '$citizenInfo.ward', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const monthly = await Complaint.aggregate([
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    const byDepartment = await Complaint.aggregate([
      { $match: { department: { $ne: null } } },
      {
        $lookup: { from: 'departments', localField: 'department', foreignField: '_id', as: 'deptInfo' }
      },
      { $unwind: '$deptInfo' },
      {
        $group: {
          _id: '$deptInfo.name',
          total: { $sum: 1 },
          resolved: { $sum: { $cond: [{ $eq: ['$status', 'Resolved'] }, 1, 0] } }
        }
      }
    ]);

    res.json({ success: true, analytics: { byCategory, byStatus, byPriority, byWard, monthly, byDepartment } });
  } catch (err) {
    next(err);
  }
};

// @desc    Complaint locations for map view
// @route   GET /api/admin/map-data
const getMapData = async (req, res, next) => {
  try {
    const { status, category, priority } = req.query;
    const query = { latitude: { $ne: null }, longitude: { $ne: null } };
    if (status && status !== 'All') query.status = status;
    if (category && category !== 'All') query.category = category;
    if (priority && priority !== 'All') query.priority = priority;

    const complaints = await Complaint.find(query).select(
      'complaintId title category status priority latitude longitude description'
    );

    res.json({ success: true, complaints });
  } catch (err) {
    next(err);
  }
};

const addTimelineAndNotify = async (complaint, stage, note, message) => {
  complaint.timeline.push({ stage, note });
  await complaint.save();
  await Notification.create({
    user: complaint.citizen,
    message,
    complaint: complaint._id
  });
};

// @desc    Update complaint status
// @route   PUT /api/admin/complaints/:id/status
const updateStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;
    const validStatuses = ['Pending', 'Verified', 'Assigned', 'In Progress', 'Resolved', 'Rejected'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });

    complaint.status = status;

    const stageMap = {
      Verified: 'Complaint Verified',
      Assigned: 'Assigned to Department',
      'In Progress': 'Work In Progress',
      Resolved: 'Resolved',
      Rejected: 'Rejected'
    };
    const stage = stageMap[status] || 'Complaint Submitted';

    await addTimelineAndNotify(
      complaint,
      stage,
      note || `Status updated to ${status}`,
      `Your complaint ${complaint.complaintId} status has been updated to "${status}".`
    );

    res.json({ success: true, complaint });
  } catch (err) {
    next(err);
  }
};

// @desc    Assign department and/or officer to a complaint
// @route   PUT /api/admin/complaints/:id/assign
const assignComplaint = async (req, res, next) => {
  try {
    const { departmentId, officerId } = req.body;
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });

    if (departmentId) complaint.department = departmentId;
    if (officerId) {
      complaint.officer = officerId;
      await Officer.findByIdAndUpdate(officerId, { $addToSet: { assignedComplaints: complaint._id } });
    }

    if (complaint.status === 'Pending' || complaint.status === 'Verified') {
      complaint.status = 'Assigned';
    }

    const stage = officerId ? 'Officer Assigned' : 'Assigned to Department';
    await addTimelineAndNotify(
      complaint,
      stage,
      'Complaint assigned by admin.',
      `Your complaint ${complaint.complaintId} has been assigned${officerId ? ' to an officer' : ' to a department'}.`
    );

    res.json({ success: true, complaint });
  } catch (err) {
    next(err);
  }
};

// @desc    Change complaint priority
// @route   PUT /api/admin/complaints/:id/priority
const updatePriority = async (req, res, next) => {
  try {
    const { priority } = req.body;
    if (!['Low', 'Medium', 'High', 'Critical'].includes(priority)) {
      return res.status(400).json({ success: false, message: 'Invalid priority value.' });
    }
    const complaint = await Complaint.findByIdAndUpdate(req.params.id, { priority }, { new: true });
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });
    res.json({ success: true, complaint });
  } catch (err) {
    next(err);
  }
};

// @desc    Add internal note
// @route   POST /api/admin/complaints/:id/notes
const addInternalNote = async (req, res, next) => {
  try {
    const { note } = req.body;
    if (!note) return res.status(400).json({ success: false, message: 'Note text is required.' });

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });

    complaint.internalNotes.push({ note, addedBy: req.user._id });
    await complaint.save();

    res.json({ success: true, complaint });
  } catch (err) {
    next(err);
  }
};

// @desc    Reject complaint with reason
// @route   PUT /api/admin/complaints/:id/reject
const rejectComplaint = async (req, res, next) => {
  try {
    const { reason } = req.body;
    if (!reason) return res.status(400).json({ success: false, message: 'Rejection reason is required.' });

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });

    complaint.status = 'Rejected';
    complaint.rejectionReason = reason;

    await addTimelineAndNotify(
      complaint,
      'Rejected',
      reason,
      `Your complaint ${complaint.complaintId} was rejected. Reason: ${reason}`
    );

    res.json({ success: true, complaint });
  } catch (err) {
    next(err);
  }
};

// @desc    Mark complaint resolved
// @route   PUT /api/admin/complaints/:id/resolve
const resolveComplaint = async (req, res, next) => {
  try {
    const { note } = req.body;
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });

    complaint.status = 'Resolved';
    await addTimelineAndNotify(
      complaint,
      'Resolved',
      note || 'Issue resolved by department.',
      `Great news! Your complaint ${complaint.complaintId} has been resolved.`
    );

    res.json({ success: true, complaint });
  } catch (err) {
    next(err);
  }
};

module.exports = {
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
};
