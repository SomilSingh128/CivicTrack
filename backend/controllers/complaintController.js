const Complaint = require('../models/Complaint');
const Notification = require('../models/Notification');
const generateComplaintId = require('../utils/generateComplaintId');
const { processUploadedFile } = require('../middleware/upload');

// @desc    Create a new complaint
// @route   POST /api/complaints
const createComplaint = async (req, res, next) => {
  try {
    const { category, subCategory, title, description, address, latitude, longitude, priority } = req.body;

    if (!category || !title || !description || !address) {
      return res.status(400).json({ success: false, message: 'Category, title, description and address are required.' });
    }

    let images = [];
    if (req.files && req.files.length > 0) {
      images = await Promise.all(req.files.map((file) => processUploadedFile(file, req)));
    }

    const complaintId = await generateComplaintId();

    const complaint = await Complaint.create({
      complaintId,
      citizen: req.user._id,
      category,
      subCategory,
      title,
      description,
      address,
      latitude: latitude ? Number(latitude) : undefined,
      longitude: longitude ? Number(longitude) : undefined,
      priority: priority || 'Medium',
      images,
      status: 'Pending',
      timeline: [{ stage: 'Complaint Submitted', note: 'Complaint submitted by citizen.' }]
    });

    await Notification.create({
      user: req.user._id,
      message: `Your complaint ${complaint.complaintId} has been submitted successfully.`,
      complaint: complaint._id
    });

    res.status(201).json({ success: true, complaint });
  } catch (err) {
    next(err);
  }
};

// @desc    Get logged-in citizen's complaints (with filters)
// @route   GET /api/complaints
const getMyComplaints = async (req, res, next) => {
  try {
    const { status, category, search, sort } = req.query;
    const query = { citizen: req.user._id };

    if (status && status !== 'All') query.status = status;
    if (category && category !== 'All') query.category = category;
    if (search) {
      query.$or = [
        { complaintId: { $regex: search, $options: 'i' } },
        { title: { $regex: search, $options: 'i' } }
      ];
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };
    if (sort === 'priority') sortOption = { priority: -1, createdAt: -1 };

    const complaints = await Complaint.find(query)
      .populate('department', 'name')
      .populate('officer', 'name phone')
      .sort(sortOption);

    res.json({ success: true, count: complaints.length, complaints });
  } catch (err) {
    next(err);
  }
};

// @desc    Get a single complaint by ID (Mongo _id or complaintId)
// @route   GET /api/complaints/:id
const getComplaintById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = id.match(/^[0-9a-fA-F]{24}$/) ? { _id: id } : { complaintId: id };

    const complaint = await Complaint.findOne(query)
      .populate('citizen', 'name email mobile city ward')
      .populate('department', 'name')
      .populate('officer', 'name phone email');

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found.' });
    }

    // Citizens may only view their own complaints; admins can view all.
    if (req.user.role === 'citizen' && String(complaint.citizen._id) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: 'You do not have access to this complaint.' });
    }

    res.json({ success: true, complaint });
  } catch (err) {
    next(err);
  }
};

// @desc    Citizen withdraws/updates own pending complaint
// @route   PUT /api/complaints/:id
const updateComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });
    if (String(complaint.citizen) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this complaint.' });
    }
    if (complaint.status !== 'Pending') {
      return res.status(400).json({ success: false, message: 'Only pending complaints can be edited.' });
    }

    const { title, description, address, priority } = req.body;
    if (title) complaint.title = title;
    if (description) complaint.description = description;
    if (address) complaint.address = address;
    if (priority) complaint.priority = priority;

    await complaint.save();
    res.json({ success: true, complaint });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete/cancel a pending complaint
// @route   DELETE /api/complaints/:id
const deleteComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });
    if (String(complaint.citizen) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this complaint.' });
    }
    if (complaint.status !== 'Pending') {
      return res.status(400).json({ success: false, message: 'Only pending complaints can be cancelled.' });
    }

    await complaint.deleteOne();
    res.json({ success: true, message: 'Complaint cancelled successfully.' });
  } catch (err) {
    next(err);
  }
};

// @desc    Dashboard stats for logged-in citizen
// @route   GET /api/complaints/stats/summary
const getMyStats = async (req, res, next) => {
  try {
    const citizenId = req.user._id;
    const [total, pending, inProgress, resolved] = await Promise.all([
      Complaint.countDocuments({ citizen: citizenId }),
      Complaint.countDocuments({ citizen: citizenId, status: { $in: ['Pending', 'Verified', 'Assigned'] } }),
      Complaint.countDocuments({ citizen: citizenId, status: 'In Progress' }),
      Complaint.countDocuments({ citizen: citizenId, status: 'Resolved' })
    ]);

    const recent = await Complaint.find({ citizen: citizenId }).sort({ createdAt: -1 }).limit(5);

    res.json({ success: true, stats: { total, pending, inProgress, resolved }, recent });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createComplaint,
  getMyComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  getMyStats
};
