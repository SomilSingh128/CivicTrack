const Officer = require('../models/Officer');
const Complaint = require('../models/Complaint');

const getOfficers = async (req, res, next) => {
  try {
    const officers = await Officer.find().populate('department', 'name').sort({ name: 1 });
    res.json({ success: true, officers });
  } catch (err) {
    next(err);
  }
};

const createOfficer = async (req, res, next) => {
  try {
    const { name, email, phone, department, ward } = req.body;
    if (!name || !email || !phone || !department) {
      return res.status(400).json({ success: false, message: 'Name, email, phone and department are required.' });
    }
    const officer = await Officer.create({ name, email, phone, department, ward });
    res.status(201).json({ success: true, officer });
  } catch (err) {
    next(err);
  }
};

const updateOfficer = async (req, res, next) => {
  try {
    const { name, email, phone, department, ward, status } = req.body;
    const officer = await Officer.findById(req.params.id);
    if (!officer) return res.status(404).json({ success: false, message: 'Officer not found.' });

    if (name) officer.name = name;
    if (email) officer.email = email;
    if (phone) officer.phone = phone;
    if (department) officer.department = department;
    if (ward !== undefined) officer.ward = ward;
    if (status) officer.status = status;

    await officer.save();
    res.json({ success: true, officer });
  } catch (err) {
    next(err);
  }
};

const deleteOfficer = async (req, res, next) => {
  try {
    const officer = await Officer.findById(req.params.id);
    if (!officer) return res.status(404).json({ success: false, message: 'Officer not found.' });
    await officer.deleteOne();
    res.json({ success: true, message: 'Officer removed.' });
  } catch (err) {
    next(err);
  }
};

const getOfficerComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.find({ officer: req.params.id })
      .populate('citizen', 'name')
      .sort({ createdAt: -1 });
    res.json({ success: true, complaints });
  } catch (err) {
    next(err);
  }
};

module.exports = { getOfficers, createOfficer, updateOfficer, deleteOfficer, getOfficerComplaints };
