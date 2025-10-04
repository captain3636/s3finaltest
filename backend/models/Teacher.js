const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const DegreeSchema = new Schema({
  type: String,
  school: String,
  major: String,
  year: Number,
  isGraduated: Boolean
}, { _id: false });

const TeacherSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  isActive: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false },
  code: { type: String, required: true, unique: true },
  startDate: Date,
  endDate: Date,
  teacherPositions: [{ type: Schema.Types.ObjectId, ref: 'TeacherPosition' }],
  degrees: [DegreeSchema]
}, { timestamps: true });

module.exports = mongoose.model('Teacher', TeacherSchema);
