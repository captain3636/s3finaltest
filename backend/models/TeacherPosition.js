const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TeacherPositionSchema = new Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  des: { type: String },
  isActive: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('TeacherPosition', TeacherPositionSchema);
