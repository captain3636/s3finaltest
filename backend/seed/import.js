/**
 * Script to import seed data into MongoDB for Teacher Management Project
 * Usage: node seed/import.js
 */
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const User = require('../models/User');
const Teacher = require('../models/Teacher');
const TeacherPosition = require('../models/TeacherPosition');

const users = JSON.parse(fs.readFileSync(path.join(__dirname, 'users.json')));
const positions = JSON.parse(fs.readFileSync(path.join(__dirname, 'positions.json')));
const teachers = JSON.parse(fs.readFileSync(path.join(__dirname, 'teachers.json')));

async function run(){
  try {
    await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log("Connected to MongoDB");

    // Insert Users
    await User.deleteMany({});
    const insertedUsers = await User.insertMany(users);
    console.log("Inserted Users:", insertedUsers.length);

    // Insert Positions
    await TeacherPosition.deleteMany({});
    const insertedPositions = await TeacherPosition.insertMany(positions);
    console.log("Inserted Positions:", insertedPositions.length);

    // Map by email and code
    const userMap = {};
    insertedUsers.forEach(u => { userMap[u.email] = u._id; });
    const posMap = {};
    insertedPositions.forEach(p => { posMap[p.code] = p._id; });

    // Insert Teachers
    await Teacher.deleteMany({});
    const teacherDocs = teachers.map(t => ({
      userId: userMap[t.userEmail],
      code: t.code,
      isActive: t.isActive,
      startDate: t.startDate,
      teacherPositions: (t.teacherPositionsCodes || []).map(c => posMap[c]).filter(Boolean),
      degrees: t.degrees || []
    }));
    const insertedTeachers = await Teacher.insertMany(teacherDocs);
    console.log("Inserted Teachers:", insertedTeachers.length);

    process.exit(0);
  } catch (err) {
    console.error("Error:", err);
    process.exit(1);
  }
}

run();
