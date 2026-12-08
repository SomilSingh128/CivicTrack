/**
 * Demo data seeder.
 * Run with: npm run seed  (from the backend folder)
 * This will CLEAR existing data in the collections below and insert fresh demo data.
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const connectDB = require('../config/db');

const User = require('../models/User');
const Department = require('../models/Department');
const Officer = require('../models/Officer');
const Complaint = require('../models/Complaint');
const Notification = require('../models/Notification');
const Feedback = require('../models/Feedback');

const departmentsData = [
  { name: 'Roads Department', description: 'Handles road repairs, potholes, and street maintenance.', categories: ['Roads & Potholes', 'Traffic & Signals'] },
  { name: 'Sanitation Department', description: 'Handles garbage collection and waste management.', categories: ['Garbage & Waste', 'Pollution'] },
  { name: 'Water Department', description: 'Handles water supply and drainage issues.', categories: ['Water Supply', 'Drainage & Sewage'] },
  { name: 'Electricity Department', description: 'Handles streetlights and electricity supply.', categories: ['Streetlights', 'Electricity'] },
  { name: 'Public Works Department', description: 'Handles parks, public spaces and illegal construction.', categories: ['Parks & Public Spaces', 'Illegal Construction'] },
  { name: 'Transport Department', description: 'Handles public transport related complaints.', categories: ['Public Transport'] }
];

const categories = [
  'Roads & Potholes', 'Garbage & Waste', 'Streetlights', 'Water Supply',
  'Drainage & Sewage', 'Traffic & Signals', 'Public Transport',
  'Parks & Public Spaces', 'Electricity', 'Illegal Construction', 'Pollution', 'Other'
];

const wards = ['Ward 1', 'Ward 2', 'Ward 3', 'Ward 4', 'Ward 5'];
const priorities = ['Low', 'Medium', 'High', 'Critical'];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const run = async () => {
  try {
    await connectDB();

    console.log('Clearing existing demo collections...');
    await Promise.all([
      User.deleteMany({}),
      Department.deleteMany({}),
      Officer.deleteMany({}),
      Complaint.deleteMany({}),
      Notification.deleteMany({}),
      Feedback.deleteMany({})
    ]);

    console.log('Creating admin user...');
    const admin = await User.create({
      name: 'City Admin',
      email: 'admin@smartcity.gov.in',
      password: 'admin123',
      mobile: '9000000000',
      role: 'admin',
      city: 'Pune',
      ward: 'HQ',
      address: 'Municipal Corporation Office, Pune'
    });

    console.log('Creating demo citizens...');
    const citizenSeed = [
      { name: 'Aarav Sharma', email: 'aarav@example.com', ward: 'Ward 1' },
      { name: 'Priya Patel', email: 'priya@example.com', ward: 'Ward 2' },
      { name: 'Rohan Mehta', email: 'rohan@example.com', ward: 'Ward 3' },
      { name: 'Sneha Iyer', email: 'sneha@example.com', ward: 'Ward 4' },
      { name: 'Vikram Singh', email: 'vikram@example.com', ward: 'Ward 5' }
    ];
    const citizens = [];
    for (const c of citizenSeed) {
      const user = await User.create({
        name: c.name,
        email: c.email,
        password: 'citizen123',
        mobile: '9' + Math.floor(100000000 + Math.random() * 899999999),
        role: 'citizen',
        city: 'Pune',
        ward: c.ward,
        address: `${Math.floor(Math.random() * 200) + 1}, MG Road, ${c.ward}, Pune`
      });
      citizens.push(user);
    }

    console.log('Creating departments...');
    const departments = await Department.insertMany(departmentsData);

    console.log('Creating officers...');
    const officerSeed = [
      { name: 'Officer Rajesh Kumar', email: 'rajesh.officer@smartcity.gov.in', dept: 0 },
      { name: 'Officer Sunita Verma', email: 'sunita.officer@smartcity.gov.in', dept: 1 },
      { name: 'Officer Anil Joshi', email: 'anil.officer@smartcity.gov.in', dept: 2 },
      { name: 'Officer Kavita Rao', email: 'kavita.officer@smartcity.gov.in', dept: 3 },
      { name: 'Officer Deepak Nair', email: 'deepak.officer@smartcity.gov.in', dept: 4 },
      { name: 'Officer Meena Kulkarni', email: 'meena.officer@smartcity.gov.in', dept: 5 }
    ];
    const officers = [];
    for (const o of officerSeed) {
      const officer = await Officer.create({
        name: o.name,
        email: o.email,
        phone: '8' + Math.floor(100000000 + Math.random() * 899999999),
        department: departments[o.dept]._id,
        ward: pick(wards),
        status: 'active'
      });
      officers.push(officer);
    }

    console.log('Creating demo complaints...');
    const puneLat = 18.5204;
    const puneLng = 73.8567;
    const statuses = ['Pending', 'Verified', 'Assigned', 'In Progress', 'Resolved', 'Rejected'];
    const titles = {
      'Roads & Potholes': 'Large pothole causing traffic issues',
      'Garbage & Waste': 'Garbage not collected for a week',
      'Streetlights': 'Streetlight not working at night',
      'Water Supply': 'No water supply since 3 days',
      'Drainage & Sewage': 'Open drain overflowing near school',
      'Traffic & Signals': 'Traffic signal malfunctioning at junction',
      'Public Transport': 'Bus stop shelter damaged',
      'Parks & Public Spaces': 'Park equipment broken and unsafe',
      'Electricity': 'Frequent power cuts in the area',
      'Illegal Construction': 'Unauthorized construction blocking road',
      'Pollution': 'Heavy smoke from nearby factory',
      'Other': 'General civic issue needs attention'
    };

    let created = 0;
    for (let i = 0; i < 28; i++) {
      const category = pick(categories);
      const citizen = pick(citizens);
      const status = pick(statuses);
      const priority = pick(priorities);
      const deptIndex = Math.max(0, categories.indexOf(category) % departments.length);
      const daysAgo = Math.floor(Math.random() * 60);
      const createdAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

      const timeline = [{ stage: 'Complaint Submitted', note: 'Complaint submitted by citizen.', date: createdAt }];
      let department = null;
      let officer = null;

      if (['Verified', 'Assigned', 'In Progress', 'Resolved'].includes(status)) {
        timeline.push({ stage: 'Complaint Verified', note: 'Verified by admin.', date: createdAt });
        department = departments[deptIndex]._id;
      }
      if (['Assigned', 'In Progress', 'Resolved'].includes(status)) {
        timeline.push({ stage: 'Assigned to Department', note: 'Assigned to department.', date: createdAt });
        timeline.push({ stage: 'Officer Assigned', note: 'Officer assigned.', date: createdAt });
        officer = officers[deptIndex % officers.length]._id;
      }
      if (['In Progress', 'Resolved'].includes(status)) {
        timeline.push({ stage: 'Work In Progress', note: 'Work has started.', date: createdAt });
      }
      if (status === 'Resolved') {
        timeline.push({ stage: 'Resolved', note: 'Issue resolved.', date: new Date() });
      }
      if (status === 'Rejected') {
        timeline.push({ stage: 'Rejected', note: 'Duplicate complaint.', date: new Date() });
      }

      created += 1;
      const complaintId = `SC-${new Date().getFullYear()}-${String(created).padStart(6, '0')}`;

      await Complaint.create({
        complaintId,
        citizen: citizen._id,
        category,
        subCategory: '',
        title: titles[category] || 'Civic issue reported',
        description: `${titles[category] || 'Civic issue'}. Reported near ${citizen.address}. Please look into this at the earliest.`,
        images: [],
        address: citizen.address,
        latitude: puneLat + (Math.random() - 0.5) * 0.1,
        longitude: puneLng + (Math.random() - 0.5) * 0.1,
        priority,
        status,
        department,
        officer,
        rejectionReason: status === 'Rejected' ? 'Duplicate of an existing complaint.' : '',
        timeline,
        feedbackGiven: status === 'Resolved' && Math.random() > 0.5,
        createdAt,
        updatedAt: new Date()
      });
    }

    console.log('Creating sample notifications...');
    const sampleComplaints = await Complaint.find().limit(5);
    for (const c of sampleComplaints) {
      await Notification.create({
        user: c.citizen,
        message: `Your complaint ${c.complaintId} status is currently "${c.status}".`,
        complaint: c._id
      });
    }

    console.log('\nSeed complete!\n');
    console.log('Demo Admin Login:');
    console.log('  Email: admin@smartcity.gov.in');
    console.log('  Password: admin123\n');
    console.log('Demo Citizen Login:');
    console.log('  Email: aarav@example.com');
    console.log('  Password: citizen123\n');

    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

run();
