const Department = require('../models/Department');
const Complaint = require('../models/Complaint');

const getDepartments = async (req, res, next) => {
  try {
    const departments = await Department.find().sort({ name: 1 });
    res.json({ success: true, departments });
  } catch (err) {
    next(err);
  }
};

const createDepartment = async (req, res, next) => {
  try {
    const { name, description, categories } = req.body;
    if (!name) return res.status(400).json({ success: false, message: 'Department name is required.' });

    const department = await Department.create({ name, description, categories: categories || [] });
    res.status(201).json({ success: true, department });
  } catch (err) {
    next(err);
  }
};

const updateDepartment = async (req, res, next) => {
  try {
    const { name, description, categories, isActive } = req.body;
    const department = await Department.findById(req.params.id);
    if (!department) return res.status(404).json({ success: false, message: 'Department not found.' });

    if (name) department.name = name;
    if (description !== undefined) department.description = description;
    if (categories) department.categories = categories;
    if (isActive !== undefined) department.isActive = isActive;

    await department.save();
    res.json({ success: true, department });
  } catch (err) {
    next(err);
  }
};

const deleteDepartment = async (req, res, next) => {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) return res.status(404).json({ success: false, message: 'Department not found.' });
    await department.deleteOne();
    res.json({ success: true, message: 'Department deleted.' });
  } catch (err) {
    next(err);
  }
};

const getDepartmentComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.find({ department: req.params.id })
      .populate('citizen', 'name')
      .sort({ createdAt: -1 });
    res.json({ success: true, complaints });
  } catch (err) {
    next(err);
  }
};

module.exports = { getDepartments, createDepartment, updateDepartment, deleteDepartment, getDepartmentComplaints };
