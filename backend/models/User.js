const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phoneNumber: { type: String },
  address: { type: String },
  identity: { type: String },
  dob: { type: Date },
  isDeleted: { type: Boolean, default: false },
  role: { type: String, enum: ['STUDENT','TEACHER','ADMIN'], default: 'TEACHER' }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
