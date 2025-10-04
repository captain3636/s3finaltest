const express = require('express');
const router = express.Router();
const TeacherPosition = require('../models/TeacherPosition');

// GET all positions
router.get('/', async (req, res) => {
  try {
    const positions = await TeacherPosition.find({ isDeleted: false });
    res.json(positions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create position (code unique)
router.post('/', async (req, res) => {
  try {
    const { name, code, des, isActive } = req.body;
    if (!name || !code) return res.status(400).json({ message: 'name and code required' });
    const existing = await TeacherPosition.findOne({ code });
    if (existing) return res.status(400).json({ message: 'code must be unique' });
    const pos = new TeacherPosition({ name, code, des, isActive: isActive !== undefined ? isActive : true });
    await pos.save();
    res.status(201).json(pos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
