const express = require('express');
const router = express.Router();
const { customAlphabet } = require('nanoid');
const nanoid = customAlphabet('0123456789', 10);
const Teacher = require('../models/Teacher');
const User = require('../models/User');
const TeacherPosition = require('../models/TeacherPosition');

// GET / - list teachers with pagination and populated user & positions
// Query: page, limit
router.get('/', async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page || '1'));
    const limit = Math.max(1, parseInt(req.query.limit || '10'));
    const skip = (page - 1) * limit;

    const total = await Teacher.countDocuments({ isDeleted: false });
    const teachers = await Teacher.find({ isDeleted: false })
      .skip(skip).limit(limit)
      .populate('userId', '-__v -createdAt -updatedAt')
      .populate('teacherPositions')
      .lean();

    // format response to include requested fields
    const result = teachers.map(t => ({
      _id: t._id,
      code: t.code,
      isActive: t.isActive,
      startDate: t.startDate,
      endDate: t.endDate,
      degrees: t.degrees,
      user: t.userId ? {
        _id: t.userId._id,
        name: t.userId.name,
        email: t.userId.email,
        phoneNumber: t.userId.phoneNumber,
        address: t.userId.address
      } : null,
      positions: t.teacherPositions || []
    }));

    res.json({ data: result, pagination: { page, limit, total } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create teacher
// Payload: user (name,email,phoneNumber,address,identity,dob), startDate,endDate,teacherPositions (array of position ids), degrees
router.post('/', async (req, res) => {
  try {
    const payload = req.body;
    const userData = payload.user;
    if (!userData || !userData.email || !userData.name) {
      return res.status(400).json({ message: 'user name and email required' });
    }
    // check unique email
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) return res.status(400).json({ message: 'email already exists' });

    const user = new User(userData);
    await user.save();

    // generate unique 10-digit code
    let code;
    for (let i=0;i<5;i++) {
      const c = nanoid();
      const exists = await Teacher.findOne({ code: c });
      if (!exists) { code = c; break; }
    }
    if (!code) return res.status(500).json({ message: 'failed generate unique code' });

    const teacher = new Teacher({
      userId: user._id,
      code,
      isActive: payload.isActive !== undefined ? payload.isActive : true,
      startDate: payload.startDate,
      endDate: payload.endDate,
      teacherPositions: payload.teacherPositions || [],
      degrees: payload.degrees || []
    });
    await teacher.save();

    const populated = await Teacher.findById(teacher._id).populate('userId').populate('teacherPositions').lean();
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
