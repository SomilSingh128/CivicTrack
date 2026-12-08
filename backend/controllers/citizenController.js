const User = require('../models/User');
const Complaint = require('../models/Complaint');

const getCitizens = async (req, res, next) => {
  try {
    const { search } = req.query;
    const query = { role: 'citizen' };
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { mobile: { $regex: search, $options: 'i' } }
      ];
    }
    const citizens = await User.find(query).select('-password').sort({ createdAt: -1 });
    res.json({ success: true, count: citizens.length, citizens });
  } catch (err) {
    next(err);
  }
};

const getCitizenComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.find({ citizen: req.params.id }).sort({ createdAt: -1 });
    res.json({ success: true, complaints });
  } catch (err) {
    next(err);
  }
};

const toggleCitizenStatus = async (req, res, next) => {
  try {
    const citizen = await User.findById(req.params.id);
    if (!citizen || citizen.role !== 'citizen') {
      return res.status(404).json({ success: false, message: 'Citizen not found.' });
    }
    citizen.isActive = !citizen.isActive;
    await citizen.save();
    res.json({ success: true, citizen: citizen.toSafeObject() });
  } catch (err) {
    next(err);
  }
};

module.exports = { getCitizens, getCitizenComplaints, toggleCitizenStatus };
